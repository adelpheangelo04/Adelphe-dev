import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { offers } from '../data/profile';
import { Fade, Rise, SectionHead } from './ui';
import { useLang } from '../lib/i18n';

const ALL = offers.flatMap((g) => g.items.map((it) => it[0]));

export default function Services() {
    const { t, lang } = useLang();
    const [picked, setPicked] = useState([]);

    // selection is stored by the French label (stable key), displayed in the current language
    const toggle = (key) => setPicked((p) => (p.includes(key) ? p.filter((k) => k !== key) : [...p, key]));
    const allOn = picked.length === ALL.length;

    const label = (key) => {
        for (const g of offers) {
            const hit = g.items.find((it) => it[0] === key);
            if (hit) return lang === 'en' ? hit[1] : hit[0];
        }
        return key;
    };

    const send = () => {
        const list = picked.map(label).join(', ');
        const text = picked.length
            ? t(`Bonjour, je suis intéressé par : ${list}.\n\nVoici mon contexte : `, `Hello, I am interested in: ${list}.\n\nHere is my context: `)
            : '';
        window.dispatchEvent(new CustomEvent('brief:set', { detail: text }));
        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section id="services" className="px-5 py-24 md:px-8 md:py-32 lg:pl-28">
            <SectionHead n="08" label="Services">
                <Rise>{t('Tout ce que je', 'Everything I')}</Rise>
                <Rise delay={0.1}>
                    <span className="italic text-accent">{t('peux faire', 'can do')}</span> {t('pour vous.', 'for you.')}
                </Rise>
            </SectionHead>
            <Fade className="-mt-8 mb-12 max-w-xl text-lg text-muted">
                {t('Cochez ce qui vous intéresse : votre sélection est reprise dans le formulaire de contact. Un besoin qui n’est pas listé ? Décrivez-le, on en parle.', 'Tick what interests you: your selection carries over to the contact form. Something not listed? Describe it and we will talk.')}
            </Fade>

            <div className="grid gap-x-12 gap-y-10 border-t border-ink pt-8 md:grid-cols-2">
                {offers.map((g, gi) => (
                    <Fade key={gi} delay={gi * 0.05}>
                        <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.22em] text-muted">{t(g.group)}</p>
                        <ul className="flex flex-wrap gap-2">
                            {g.items.map((it) => {
                                const on = picked.includes(it[0]);
                                return (
                                    <li key={it[0]}>
                                        <motion.button
                                            type="button"
                                            onClick={() => toggle(it[0])}
                                            aria-pressed={on}
                                            whileTap={{ scale: 0.96 }}
                                            className={`border px-4 py-2.5 text-left text-sm transition-colors md:text-base ${on ? 'border-accent bg-accent text-[#111110]' : 'border-line hover:border-ink'}`}
                                        >
                                            <span className="mr-2 font-mono text-[11px]">{on ? '✓' : '+'}</span>
                                            {t(it)}
                                        </motion.button>
                                    </li>
                                );
                            })}
                        </ul>
                    </Fade>
                ))}
            </div>

            <div className="mt-12 flex flex-wrap items-center gap-4 border-t border-ink pt-6 font-mono text-[11px] uppercase tracking-[0.18em]">
                <span className="text-muted" aria-live="polite">
                    {picked.length} / {ALL.length} {t('sélectionnés', 'selected')}
                </span>
                <button type="button" onClick={() => setPicked(allOn ? [] : ALL)} className="border border-ink px-4 py-2.5 transition-colors hover:bg-ink hover:text-paper">
                    {allOn ? t('Tout désélectionner', 'Clear all') : t('Tout sélectionner', 'Select all')}
                </button>
                <button type="button" onClick={send} data-cursor={t('devis', 'quote')} className="bg-accent px-6 py-3 font-medium text-[#111110] transition-opacity hover:opacity-90">
                    {picked.length ? t('Demander un devis →', 'Request a quote →') : t('Me contacter →', 'Get in touch →')}
                </button>
            </div>
        </section>
    );
}
