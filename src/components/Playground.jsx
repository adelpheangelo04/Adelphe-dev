import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Fade, Rise, SectionHead } from './ui';
import { useLang } from '../lib/i18n';

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const rid = (p) => `${p}_${Math.random().toString(36).slice(2, 8)}`;
const LOCALES = { fr: 'fr-FR', en: 'en-US' };
const fmtIn = (n, lang) => n.toLocaleString(LOCALES[lang]);

const METHODS = {
    mobile_money: {
        label: ['Mobile money', 'Mobile money'],
        prompt: ['Demande USSD envoyée, en attente du code PIN du client…', 'USSD request sent, waiting for the customer’s PIN…'],
    },
    card: {
        label: ['Carte bancaire', 'Bank card'],
        prompt: ['Redirection 3-D Secure, en attente de l’authentification…', 'Redirecting to 3-D Secure, waiting for authentication…'],
    },
};
const SCENARIOS = {
    success: ['Paiement réussi', 'Payment successful'],
    declined: ['Refus · solde insuffisant', 'Declined · insufficient funds'],
    timeout: ['Client injoignable', 'Customer unreachable'],
};
const HMAC_OK = ['signature HMAC-SHA256 vérifiée', 'HMAC-SHA256 signature verified'];
const TONE = { cmd: 'text-ink', ok: 'text-accent', info: 'text-ink/70', warn: 'text-amber-600', err: 'text-red-600', dim: 'text-muted' };
const STATUS = {
    initiated: 'border-muted text-muted',
    pending: 'border-ink text-ink',
    succeeded: 'border-accent bg-accent text-[#111110]',
    failed: 'border-red-600 text-red-600',
    expired: 'border-amber-600 text-amber-600',
};

const SNIPPET_FR = `@app.post("/webhooks/payments")
async def payment_webhook(request: Request):
    raw = await request.body()
    sig = request.headers.get("X-Signature", "")

    # 1. l'appel vient bien de l'opérateur
    expected = hmac.new(SECRET, raw, hashlib.sha256).hexdigest()
    if not hmac.compare_digest(sig, expected):
        raise HTTPException(401, "signature invalide")

    event = json.loads(raw)

    # 2. idempotence : un événement n'est traité qu'une seule fois
    if await db.event_exists(event["id"]):
        return {"status": "duplicate_ignored"}

    # 3. enregistrer l'événement et créditer, ensemble ou pas du tout
    async with db.transaction():
        await db.save_event(event["id"])
        if event["type"] == "payment.succeeded":
            await ledger.credit(event["payment_id"], event["amount"])

    return {"status": "ok"}`;

const SNIPPET_EN = SNIPPET_FR.replace("# 1. l'appel vient bien de l'opérateur", '# 1. the call really comes from the operator')
    .replace('"signature invalide"', '"invalid signature"')
    .replace("# 2. idempotence : un événement n'est traité qu'une seule fois", '# 2. idempotency: an event is processed only once')
    .replace("# 3. enregistrer l'événement et créditer, ensemble ou pas du tout", '# 3. record the event and credit, together or not at all');

const KEYWORDS = /\b(async|await|def|if|not|raise|return|with|import|from|as)\b/g;
function highlight(code) {
    return code.split('\n').map((line, i) => {
        const hash = line.indexOf('#');
        const body = hash >= 0 ? line.slice(0, hash) : line;
        const comment = hash >= 0 ? line.slice(hash) : '';
        const parts = body.split(/("[^"]*")/g).map((chunk, k) =>
            chunk.startsWith('"') ? (
                <span key={k} className="text-accent">
                    {chunk}
                </span>
            ) : (
                chunk.split(KEYWORDS).map((w, j) =>
                    j % 2 ? (
                        <span key={j} className="italic text-ink/60">
                            {w}
                        </span>
                    ) : (
                        w
                    ),
                )
            ),
        );
        return (
            <div key={i}>
                {parts}
                {comment && <span className="text-muted">{comment}</span>}
                {'\n'}
            </div>
        );
    });
}

export default function Playground() {
    const { lang, t } = useLang();
    const fmt = (n) => fmtIn(n, lang);
    const [amount, setAmount] = useState(15000);
    const [method, setMethod] = useState('mobile_money');
    const [scenario, setScenario] = useState('success');
    const [duplicate, setDuplicate] = useState(true);
    const [running, setRunning] = useState(false);
    const [events, setEvents] = useState([]);
    const [tx, setTx] = useState(null);
    const [balance, setBalance] = useState(0);
    const [showCode, setShowCode] = useState(false);
    const runId = useRef(0);
    const logRef = useRef(null);

    useEffect(() => {
        const el = logRef.current;
        if (el) el.scrollTop = el.scrollHeight;
    }, [events]);
    useEffect(() => () => void (runId.current = -1), []);

    const reset = () => {
        runId.current += 1;
        setEvents([]);
        setTx(null);
        setRunning(false);
        setBalance(0);
    };

    const run = async () => {
        const id = ++runId.current;
        const alive = () => runId.current === id;
        const t0 = performance.now();
        const log = (tone, text) => alive() && setEvents((e) => [...e, { k: rid('e'), t: Math.round(performance.now() - t0), tone, text }]);
        const patch = (p) => alive() && setTx((t) => ({ ...t, ...p }));
        const safe = Math.max(100, Math.min(10_000_000, Number(amount) || 0));

        setRunning(true);
        setEvents([]);
        setTx({ id: rid('pay'), amount: safe, currency: 'XAF', method, status: 'initiated', idempotency_key: rid('idem'), webhooks_received: 0 });

        log('cmd', `POST /v1/payments  { amount: ${safe}, method: "${method}" }`);
        await sleep(650);
        log('ok', ['201 Created · transaction enregistrée', '201 Created · transaction recorded']);
        await sleep(500);
        patch({ status: 'pending' });
        log('info', METHODS[method].prompt);
        await sleep(1500);
        if (!alive()) return;

        if (scenario === 'timeout') {
            await sleep(1200);
            log('warn', ['Aucune réponse du client après 60 s', 'No response from the customer after 60 s']);
            await sleep(500);
            log('cmd', '← webhook  payment.expired');
            log('ok', HMAC_OK);
            patch({ status: 'expired', webhooks_received: 1 });
            log('err', ['Transaction expirée : aucun débit, aucun crédit.', 'Transaction expired: no debit, no credit.']);
        } else if (scenario === 'declined') {
            log('cmd', '← webhook  payment.failed  { reason: "insufficient_funds" }');
            log('ok', HMAC_OK);
            patch({ status: 'failed', webhooks_received: 1 });
            await sleep(400);
            log('err', ['Paiement refusé : solde insuffisant. Proposer un autre moyen de paiement.', 'Payment declined: insufficient funds. Suggest another payment method.']);
        } else {
            log('cmd', '← webhook  payment.succeeded');
            await sleep(350);
            log('ok', HMAC_OK);
            patch({ status: 'succeeded', webhooks_received: 1 });
            if (alive()) setBalance((b) => b + safe);
            log('ok', [`Grand livre crédité : +${fmtIn(safe, 'fr')} XAF`, `Ledger credited: +${fmtIn(safe, 'en')} XAF`]);
            if (duplicate) {
                await sleep(1100);
                log('cmd', ['← webhook  payment.succeeded  (livraison n°2, opérateur)', '← webhook  payment.succeeded  (delivery #2, operator)']);
                await sleep(300);
                log('info', ['Doublon ignoré : idempotency_key déjà traitée, pas de double crédit.', 'Duplicate ignored: idempotency_key already processed, no double credit.']);
                patch({ webhooks_received: 2 });
            }
        }
        await sleep(300);
        log('dim', ['Réconciliation terminée.', 'Reconciliation complete.']);
        if (alive()) setRunning(false);
    };

    const opt = (active) =>
        `border px-3.5 py-2 text-left text-sm transition-colors ${active ? 'border-ink bg-ink text-paper' : 'border-line hover:border-ink'}`;
    const label = 'font-mono text-[11px] uppercase tracking-[0.2em] text-muted';

    return (
        <section id="demo" className="px-5 py-24 md:px-8 md:py-32 lg:pl-28">
            <SectionHead n="04" label={t('Démo', 'Demo')}>
                <Rise>{t('Une intégration', 'An integration')}</Rise>
                <Rise delay={0.1}>
                    {t('en', 'for')} <span className="italic text-accent">{t('vrai', 'real')}</span>.
                </Rise>
            </SectionHead>
            <Fade className="-mt-8 mb-12 max-w-xl text-lg text-muted">{t("Exemple d'API tierce : lancez un paiement fictif, choisissez ce qui doit mal tourner, et regardez comment une intégration solide le gère.", 'Third-party API example: run a fictional payment, choose what should go wrong, and watch how a solid integration handles it.')}</Fade>

            <Fade className="grid grid-cols-1 gap-px border border-ink bg-ink lg:grid-cols-[380px_minmax(0,1fr)]">
                <div className="bg-paper p-6 md:p-8">
                    <label className={label}>{t('Montant (XAF)', 'Amount (XAF)')}</label>
                    <input
                        type="number"
                        min={100}
                        step={500}
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        disabled={running}
                        className="mt-2 w-full border-0 border-b-2 border-ink bg-transparent px-0 py-2 font-display text-5xl outline-none focus:border-accent disabled:opacity-60"
                    />
                    <div className="mt-3 flex flex-wrap gap-2">
                        {[5000, 15000, 50000].map((v) => (
                            <button key={v} disabled={running} onClick={() => setAmount(v)} className="border border-line px-2.5 py-1 font-mono text-[11px] text-muted hover:border-ink hover:text-ink">
                                {fmt(v)}
                            </button>
                        ))}
                    </div>

                    <p className={`${label} mb-2 mt-7`}>{t('Moyen de paiement', 'Payment method')}</p>
                    <div className="grid grid-cols-2 gap-2">
                        {Object.entries(METHODS).map(([k, m]) => (
                            <button key={k} disabled={running} onClick={() => setMethod(k)} className={opt(method === k)}>
                                {t(m.label)}
                            </button>
                        ))}
                    </div>

                    <p className={`${label} mb-2 mt-7`}>{t('Scénario', 'Scenario')}</p>
                    <div className="grid gap-2">
                        {Object.entries(SCENARIOS).map(([k, l]) => (
                            <button key={k} disabled={running} onClick={() => setScenario(k)} className={opt(scenario === k)}>
                                {t(l)}
                            </button>
                        ))}
                    </div>

                    <label className={`mt-7 flex cursor-pointer items-start gap-3 text-sm ${scenario !== 'success' ? 'opacity-40' : ''}`}>
                        <input type="checkbox" checked={duplicate} disabled={running || scenario !== 'success'} onChange={(e) => setDuplicate(e.target.checked)} className="mt-1 h-4 w-4 accent-[rgb(var(--accent))]" />
                        <span>
                            {t('Webhook livré en double', 'Webhook delivered twice')}
                            <span className="block text-xs text-muted">{t("Teste l'idempotence : le client ne doit être crédité qu'une fois.", 'Tests idempotency: the customer must be credited only once.')}</span>
                        </span>
                    </label>

                    <div className="mt-8 flex gap-2">
                        <button onClick={run} disabled={running} data-cursor="go" className="flex-1 bg-accent px-6 py-4 font-mono text-xs font-medium uppercase tracking-[0.18em] text-[#111110] transition-opacity disabled:opacity-60">
                            {running ? t('En cours…', 'Running…') : t('Lancer le paiement', 'Run payment')}
                        </button>
                        <button onClick={reset} className="border border-ink px-4 font-mono text-xs uppercase tracking-[0.18em] transition-colors hover:bg-ink hover:text-paper">
                            Reset
                        </button>
                    </div>
                </div>

                <div className="grid min-w-0 grid-cols-1 bg-paper">
                    <div className="grid grid-cols-1 border-b border-ink sm:grid-cols-[minmax(0,1fr)_auto]">
                        <div className="border-b border-ink p-6 sm:border-b-0 sm:border-r md:p-8">
                            <div className="mb-3 flex items-center justify-between">
                                <span className={label}>{t('Transaction', 'Transaction')}</span>
                                {tx && <span className={`border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider transition-colors ${STATUS[tx.status]}`}>{tx.status}</span>}
                            </div>
                            <pre className="min-h-[110px] overflow-x-auto font-mono text-[12px] leading-relaxed text-muted">
                                {tx ? JSON.stringify(tx, null, 2) : t('// Aucune transaction.\n// Choisissez un scénario puis lancez le paiement.', '// No transaction.\n// Pick a scenario, then run the payment.')}
                            </pre>
                        </div>
                        <div className="flex flex-col sm:min-w-[240px] justify-between p-6 md:p-8">
                            <span className={label}>{t('Solde marchand', 'Merchant balance')}</span>
                            <motion.p key={balance} initial={{ y: -8, color: 'rgb(var(--accent))' }} animate={{ y: 0, color: 'rgb(var(--ink))' }} transition={{ duration: 0.5 }} className="mt-4 font-display text-5xl tabular-nums">
                                {fmt(balance)}
                                <span className="ml-2 font-mono text-xs text-muted">XAF</span>
                            </motion.p>
                        </div>
                    </div>

                    <div className="flex min-h-[320px] flex-col">
                        <div className={`${label} border-b border-line px-6 py-3 md:px-8`}>{t("Journal d'événements", 'Event log')}</div>
                        <div ref={logRef} className="max-h-[320px] flex-1 space-y-1.5 overflow-y-auto px-6 py-4 font-mono text-[12px] leading-relaxed md:px-8">
                            {events.length === 0 && <p className="text-muted">{t('En attente…', 'Waiting…')}</p>}
                            <AnimatePresence initial={false}>
                                {events.map((e) => (
                                    <motion.p key={e.k} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} className={TONE[e.tone]}>
                                        <span className="mr-3 text-muted/70">{String(e.t).padStart(5, '0')}ms</span>
                                        {t(e.text)}
                                    </motion.p>
                                ))}
                            </AnimatePresence>
                        </div>
                    </div>
                </div>
            </Fade>

            <Fade className="mt-6">
                <button
                    onClick={() => setShowCode((v) => !v)}
                    aria-expanded={showCode}
                    className="flex w-full items-center justify-between border border-ink px-6 py-4 text-left font-mono text-xs uppercase tracking-[0.18em] transition-colors hover:bg-ink hover:text-paper"
                >
                    <span>{t('Voir le code du webhook (Python / FastAPI)', 'View the webhook code (Python / FastAPI)')}</span>
                    <span className="text-lg leading-none">{showCode ? '−' : '+'}</span>
                </button>
                <AnimatePresence initial={false}>
                    {showCode && (
                        <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }} className="overflow-hidden border-x border-b border-ink">
                            <pre className="overflow-x-auto bg-card p-6 font-mono text-[12.5px] leading-relaxed text-ink md:p-8">
                                <code>{highlight(t(SNIPPET_FR, SNIPPET_EN))}</code>
                            </pre>
                        </motion.div>
                    )}
                </AnimatePresence>
            </Fade>
        </section>
    );
}
