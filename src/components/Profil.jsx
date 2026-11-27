import React, { useRef, useState } from 'react';
import { motion, useMotionValueEvent, useScroll, useTransform } from 'framer-motion';
import { profile } from '../data/profile';
import { useLang } from '../lib/i18n';

const MANIFESTO = [
    "Applications web sécurisées et performantes pour la fintech et l'industrie, du cadrage au déploiement : initiation du paiement, webhooks, suivi des transactions.",
    'Secure, high-performing web applications for fintech and industry, from scoping to deployment: payment initiation, webhooks, transaction tracking.',
];

const LINE_COUNT = 8;

function Word({ word, i, total, progress }) {
    const start = (i / total) * 0.85;
    const end = start + 0.85 / total + 0.04;
    const opacity = useTransform(progress, [start, end], [0.14, 1]);
    return (
        <motion.span style={{ opacity }} className="mr-[0.28em] inline-block">
            {word}
        </motion.span>
    );
}

export default function Profil() {
    const { lang, t } = useLang();
    const WORDS = `${t(profile.tagline)} ${t(MANIFESTO)}`.split(' ');
    const LINES = [
        [t('Nom', 'Name'), profile.name],
        [t('Titre', 'Title'), t(profile.role)],
        [t('Rôle', 'Role'), 'Full Stack & DevOps'],
        [t('Focus', 'Focus'), t('Paiement mobile & bancaire', 'Mobile & bank payments')],
        [t('Base', 'Base'), t(profile.location)],
        [t('Formation', 'Education'), t(profile.degree)],
        [t('Expérience', 'Experience'), t(profile.experienceLabel)],
        [t('Statut', 'Status'), t('Disponible', 'Available')],
    ];
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.9', 'end 0.75'] });
    const [shown, setShown] = useState(0);
    useMotionValueEvent(scrollYProgress, 'change', (v) => setShown(Math.max(0, Math.min(LINE_COUNT + 1, Math.floor(v * (LINE_COUNT + 2) * 1.05)))));

    return (
        <section id="profil" ref={ref} className="relative overflow-x-clip px-5 md:px-8 lg:pl-28">
            <div className="grid grid-cols-1 gap-12 py-24 md:py-32 lg:grid-cols-[320px_minmax(0,1fr)] lg:gap-20">
                {/* the receipt, sticky while the manifesto is read */}
                <div className="lg:sticky lg:top-24 lg:h-fit lg:self-start">
                    <div className="receipt-edge relative max-w-[320px] bg-card px-6 pb-10 pt-6 font-mono text-[12px] shadow-[0_1px_0_rgb(var(--line))]">
                        <p className="text-center text-[11px] uppercase tracking-[0.25em]">{t('Reçu — Profil', 'Receipt — Profile')}</p>
                        <p className="mt-1 text-center text-[10px] text-muted">{new Date().toLocaleDateString(lang === 'en' ? 'en-GB' : 'fr-FR', { dateStyle: 'long' })}</p>
                        <div className="my-4 border-t border-dashed border-muted/60" />
                        <ul className="min-h-[236px] space-y-2.5">
                            {LINES.map(([k, v], i) => (
                                <motion.li key={i} initial={false} animate={{ opacity: shown > i ? 1 : 0, x: shown > i ? 0 : -10 }} transition={{ duration: 0.35 }} className="flex justify-between gap-4">
                                    <span className="uppercase tracking-wider text-muted">{k}</span>
                                    <span className="text-right">{v}</span>
                                </motion.li>
                            ))}
                        </ul>
                        <div className="my-4 border-t border-dashed border-muted/60" />
                        <div className="flex items-end justify-between">
                            <span className="uppercase tracking-wider text-muted">{t('Total', 'Total')}</span>
                            <motion.span initial={false} animate={{ opacity: shown > LINE_COUNT ? 1 : 0 }} className="font-display text-2xl italic">
                                {t('Prêt à démarrer', 'Ready to start')}
                            </motion.span>
                        </div>
                        <motion.div
                            initial={false}
                            animate={{ opacity: shown > LINE_COUNT ? 1 : 0, scale: shown > LINE_COUNT ? 1 : 2.4, rotate: shown > LINE_COUNT ? -12 : 0 }}
                            transition={{ type: 'spring', stiffness: 260, damping: 16 }}
                            className="pointer-events-none absolute bottom-16 right-5 border-[3px] border-accent px-3 py-1 font-display text-3xl uppercase tracking-widest text-accent"
                        >
                            {t('Validé', 'Approved')}
                        </motion.div>
                    </div>
                </div>

                <div>
                    <p className="mb-8 flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
                        <span className="text-accent">(01)</span>
                        <span className="h-px flex-1 bg-line" />
                        {t('Profil', 'Profile')}
                    </p>
                    <p className="font-display text-[clamp(2.2rem,5.2vw,4.8rem)] leading-[1.04] tracking-tight">
                        {WORDS.map((w, i) => (
                            <Word key={i} word={w} i={i} total={WORDS.length} progress={scrollYProgress} />
                        ))}
                    </p>
                </div>
            </div>
        </section>
    );
}
