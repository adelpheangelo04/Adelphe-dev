import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { projects } from '../data/profile';
import { Rise, SectionHead } from './ui';
import { useLang } from '../lib/i18n';

function Row({ p, i, open, onToggle }) {
    const { t } = useLang();
    return (
        <motion.li
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.6, delay: i * 0.04, ease: [0.22, 1, 0.36, 1] }}
            className="group relative overflow-hidden border-t border-ink/20 first:border-t-0"
        >
            {/* accent fill sweeping in from the left */}
            <span className="absolute inset-0 origin-left scale-x-0 bg-accent transition-transform duration-500 ease-out group-hover:scale-x-100" />
            <button
                onClick={onToggle}
                aria-expanded={open}
                data-cursor={open ? t('fermer', 'close') : t('détails', 'details')}
                className="relative grid w-full items-baseline gap-x-6 gap-y-2 px-2 py-7 text-left transition-colors group-hover:text-[#111110] md:grid-cols-[60px_1.5fr_1fr_auto] md:px-4"
            >
                <span className="font-mono text-[11px] text-muted transition-colors group-hover:text-[#111110]">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="font-display text-4xl leading-[1.02] tracking-tight transition-transform duration-300 group-hover:translate-x-3 md:text-6xl">{t(p.title)}</h3>
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted transition-colors group-hover:text-[#111110]">
                    {t(p.kind)}
                    {t(p.metric) && <span className="ml-3 text-accent transition-colors group-hover:text-[#111110]">· {t(p.metric)}</span>}
                </p>
                <span className="hidden font-display text-4xl leading-none md:block">{open ? '−' : '+'}</span>
            </button>

            <AnimatePresence initial={false}>
                {open && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }} className="relative overflow-hidden text-[#111110]">
                        <div className="grid gap-6 px-2 pb-8 md:grid-cols-[60px_1.5fr_1fr] md:px-4">
                            <span />
                            <p className="max-w-2xl text-lg leading-relaxed">{t(p.text)}</p>
                            <ul className="flex flex-wrap content-start gap-2 font-mono text-[11px] uppercase tracking-[0.15em]">
                                {t(p.tags).map((tag) => (
                                    <li key={tag} className="border border-[#111110]/50 px-2.5 py-1">
                                        {tag}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.li>
    );
}

export default function Realisations() {
    const { t } = useLang();
    const [open, setOpen] = useState(0);

    return (
        <section id="realisations" className="px-5 py-24 md:px-8 md:py-32 lg:pl-28">
            <SectionHead n="03" label={t('Réalisations', 'Work')}>
                <Rise>{t("Ce que j'ai", 'What I have')}</Rise>
                <Rise delay={0.1}>
                    <span className="italic text-accent">{t('livré', 'shipped')}</span> {t('en production.', 'to production.')}
                </Rise>
            </SectionHead>

            <ul className="border-y border-ink">
                {projects.map((p, i) => (
                    <Row key={i} p={p} i={i} open={open === i} onToggle={() => setOpen(open === i ? -1 : i)} />
                ))}
            </ul>
        </section>
    );
}
