import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { acquis, availability, interests, languages, profile } from '../data/profile';
import { Fade, GithubIcon, LinkedinIcon, Rise } from './ui';
import { ScrollMarquee } from './fx';
import { useLang } from '../lib/i18n';

// Optional: a form service endpoint (Formspree, Getform…). Without it, the form opens the visitor's mail client.
const ENDPOINT = import.meta.env.VITE_CONTACT_ENDPOINT;

function ContactForm() {
    const { t } = useLang();
    const [form, setForm] = useState({ name: '', email: '', message: '', website: '' });
    const [state, setState] = useState('idle'); // idle | sending | sent | error
    const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

    // the services picker pre-fills the message
    useEffect(() => {
        const onBrief = (e) => setForm((f) => ({ ...f, message: e.detail || f.message }));
        window.addEventListener('brief:set', onBrief);
        return () => window.removeEventListener('brief:set', onBrief);
    }, []);

    const submit = async (e) => {
        e.preventDefault();
        if (form.website) return; // honeypot
        if (!ENDPOINT) {
            const subject = encodeURIComponent(`${t('Contact portfolio', 'Portfolio contact')} — ${form.name}`);
            const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
            window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
            setState('sent');
            return;
        }
        setState('sending');
        try {
            const res = await fetch(ENDPOINT, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
                body: JSON.stringify({ name: form.name, email: form.email, message: form.message }),
            });
            if (!res.ok) throw new Error(String(res.status));
            setState('sent');
            setForm({ name: '', email: '', message: '', website: '' });
        } catch {
            setState('error');
        }
    };

    const field = 'w-full border-0 border-b border-paper/40 bg-transparent px-0 py-3 font-display text-2xl text-paper outline-none transition-colors placeholder:text-paper/30 focus:border-accent focus:ring-0';
    const label = 'font-mono text-[11px] uppercase tracking-[0.2em] text-paper/60';

    if (state === 'sent') {
        return (
            <div className="border border-paper/30 p-8">
                <p className="font-display text-4xl italic">{ENDPOINT ? t('Message envoyé.', 'Message sent.') : t('Votre messagerie s’ouvre.', 'Your mail client is opening.')}</p>
                <p className="mt-3 text-paper/70">{ENDPOINT ? t('Merci, je vous réponds très vite.', 'Thank you, I will reply very soon.') : t('Il ne reste qu’à envoyer le message pré-rempli.', 'Just send the pre-filled message.')}</p>
                <button onClick={() => setState('idle')} className="sweep mt-6 font-mono text-[11px] uppercase tracking-[0.18em]">
                    {t('Écrire un autre message', 'Write another message')}
                </button>
            </div>
        );
    }

    return (
        <form onSubmit={submit} className="space-y-7">
            <div className="grid gap-7 sm:grid-cols-2">
                <label className="block">
                    <span className={label}>{t('Nom', 'Name')}</span>
                    <input required value={form.name} onChange={set('name')} autoComplete="name" className={field} placeholder={t('Votre nom', 'Your name')} />
                </label>
                <label className="block">
                    <span className={label}>{t('E-mail', 'Email')}</span>
                    <input required type="email" value={form.email} onChange={set('email')} autoComplete="email" className={field} placeholder={t('vous@exemple.com', 'you@example.com')} />
                </label>
            </div>
            <label className="block">
                <span className={label}>{t('Votre projet', 'Your project')}</span>
                <textarea required rows={3} value={form.message} onChange={set('message')} className={`${field} resize-none`} placeholder={t('Un ERP, une boutique en ligne, une application, une mission…', 'An ERP, an online shop, an application, an assignment…')} />
            </label>
            {/* honeypot, hidden from humans */}
            <input tabIndex={-1} autoComplete="off" value={form.website} onChange={set('website')} className="absolute -left-[9999px] h-0 w-0 opacity-0" aria-hidden="true" />
            <div className="flex flex-wrap items-center gap-4">
                <button type="submit" disabled={state === 'sending'} data-cursor={t('envoyer', 'send')} className="bg-accent px-8 py-4 font-mono text-xs font-medium uppercase tracking-[0.18em] text-[#111110] transition-opacity disabled:opacity-60">
                    {state === 'sending' ? t('Envoi…', 'Sending…') : t('Envoyer', 'Send')}
                </button>
                {state === 'error' && <p className="text-sm text-[#ff8a7a]">{t('L’envoi a échoué. Écrivez-moi directement à', 'Sending failed. Write to me directly at')} {profile.email}.</p>}
            </div>
        </form>
    );
}

export default function Contact() {
    const { t } = useLang();
    const [copied, setCopied] = useState(false);
    const copy = async () => {
        try {
            await navigator.clipboard.writeText(profile.email);
            setCopied(true);
            setTimeout(() => setCopied(false), 1800);
        } catch {
            /* clipboard unavailable */
        }
    };

    return (
        <>
            <section className="px-5 py-24 md:px-8 md:py-32 lg:pl-28">
                <div className="grid gap-16 md:grid-cols-2">
                    <Fade>
                        <p className="mb-6 font-mono text-[11px] uppercase tracking-[0.22em] text-muted">{t('Disponible pour', 'Available for')}</p>
                        <ul className="border-t border-ink">
                            {availability.map((a, i) => (
                                <li key={i} className="flex items-baseline gap-5 border-b border-ink/20 py-4">
                                    <span className="font-mono text-[11px] text-accent">{String(i + 1).padStart(2, '0')}</span>
                                    <span className="font-display text-3xl tracking-tight md:text-4xl">{t(a)}</span>
                                </li>
                            ))}
                        </ul>
                    </Fade>
                    <Fade delay={0.1}>
                        <p className="mb-6 font-mono text-[11px] uppercase tracking-[0.22em] text-muted">{t("Centres d'intérêt", 'Interests')}</p>
                        <p className="font-display text-3xl leading-[1.25] tracking-tight md:text-4xl">
                            {interests.map((it, i) => (
                                <React.Fragment key={i}>
                                    <motion.span data-cursor whileHover={{ color: 'rgb(var(--accent))' }} className="italic">
                                        {t(it)}
                                    </motion.span>
                                    {i < interests.length - 1 && <span className="mx-3 text-muted/60">/</span>}
                                </React.Fragment>
                            ))}
                        </p>
                    </Fade>
                </div>

                <div className="mt-24 grid gap-16 md:grid-cols-2">
                    <Fade>
                        <p className="mb-6 font-mono text-[11px] uppercase tracking-[0.22em] text-muted">{t('Acquis', 'Credentials & skills')}</p>
                        <ul className="border-t border-ink">
                            {acquis.map((e, i) => (
                                <li key={i} className="grid gap-1 border-b border-ink/20 py-4 sm:grid-cols-[110px_1fr] sm:gap-5">
                                    <span className="font-mono text-[11px] uppercase tracking-wider text-accent">{t(e.kind)}</span>
                                    <span>
                                        <span className="font-display text-2xl tracking-tight md:text-3xl">{t(e.title)}</span>
                                        {t(e.text) && <span className="block text-sm text-muted">{t(e.text)}</span>}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </Fade>
                    <Fade delay={0.1}>
                        <p className="mb-6 font-mono text-[11px] uppercase tracking-[0.22em] text-muted">{t('Langues', 'Languages')}</p>
                        <ul className="border-t border-ink">
                            {languages.map((l, i) => (
                                <li key={i} className="flex items-baseline justify-between border-b border-ink/20 py-4">
                                    <span className="font-display text-3xl tracking-tight md:text-4xl">{t(l.name)}</span>
                                    <span className="font-mono text-[11px] uppercase tracking-wider text-muted">{t(l.level)}</span>
                                </li>
                            ))}
                        </ul>
                    </Fade>
                </div>
            </section>

            <section id="contact" className="relative bg-ink px-5 pb-10 pt-24 text-paper md:px-8 md:pt-32 lg:pl-28">
                <p className="mb-8 flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.22em] opacity-60">
                    <span className="text-accent">(09)</span>
                    <span className="h-px flex-1 bg-paper/30" />
                    {t('Contact', 'Contact')}
                </p>
                <h2 className="font-display text-[clamp(4rem,15vw,15rem)] leading-[0.86] tracking-[-0.04em]">
                    <Rise>{t('Un projet', 'A project')}</Rise>
                    <Rise delay={0.1}>
                        {t('à', 'to')} <span className="italic text-accent">{t('lancer', 'launch')}</span>
                        {t(' ?', '?')}
                    </Rise>
                </h2>

                <div className="mt-14 grid gap-14 border-t border-paper/25 pt-10 lg:grid-cols-2 lg:gap-20">
                    <Fade>
                        <ContactForm />
                    </Fade>
                    <Fade delay={0.1} className="flex flex-col justify-between gap-10">
                        <div>
                            <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-paper/60">{t('Ou directement', 'Or directly')}</p>
                            <a href={`mailto:${profile.email}`} data-cursor={t('écrire', 'write')} className="sweep break-words font-display text-3xl tracking-tight md:text-4xl xl:text-5xl">
                                {profile.email}
                            </a>
                        </div>
                        <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em]">
                            <button onClick={copy} className="border border-paper/40 px-4 py-2.5 transition-colors hover:bg-paper hover:text-ink">
                                {copied ? t('Copié', 'Copied') : t("Copier l'adresse", 'Copy address')}
                            </button>
                            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-2 border border-paper/40 px-4 py-2.5 transition-colors hover:bg-paper hover:text-ink">
                                <LinkedinIcon size={14} /> LinkedIn
                            </a>
                            <a href={profile.github} target="_blank" rel="noreferrer" className="flex items-center gap-2 border border-paper/40 px-4 py-2.5 transition-colors hover:bg-paper hover:text-ink">
                                <GithubIcon size={14} /> GitHub
                            </a>
                        </div>
                    </Fade>
                </div>

                <div className="-mx-5 mt-20 border-t border-paper/25 pt-6 md:-mx-8 lg:-ml-28">
                    <ScrollMarquee base={-1.2} className="opacity-30">
                        <span className="pr-12 font-display text-5xl italic md:text-7xl">Adelphe Angelo — Yaoundé — {new Date().getFullYear()} —</span>
                    </ScrollMarquee>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-[0.18em] opacity-60">
                    <span>
                        © {new Date().getFullYear()} {profile.name}
                    </span>
                    <a href="#top" className="sweep">
                        {t('Retour en haut ↑', 'Back to top ↑')}
                    </a>
                    <span>{t(profile.location)}</span>
                </div>
            </section>
        </>
    );
}
