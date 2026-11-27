import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { profile, stack } from '../data/profile';
import { CountUp, Rise, SectionHead } from './ui';
import { useLang } from '../lib/i18n';

function Row({ group, items, i, progress }) {
    const { t } = useLang();
    // rows drift sideways in alternating directions as the section scrolls
    const x = useTransform(progress, [0, 1], i % 2 ? ['8vw', '-8vw'] : ['-8vw', '8vw']);
    return (
        <li className="group border-t border-ink/20 py-5 first:border-t-0 md:py-7">
            <div className="grid gap-3 md:grid-cols-[200px_1fr] md:items-baseline">
                <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
                    <span className="mr-3 text-accent">{String(i + 1).padStart(2, '0')}</span>
                    {t(group)}
                </span>
                <motion.p style={{ x }} className="font-display text-[clamp(2.4rem,6.4vw,6.2rem)] leading-[1] tracking-tight">
                    {items.map((t, k) => (
                        <React.Fragment key={t}>
                            <span data-cursor className="inline-block transition-all duration-300 hover:-translate-y-1 hover:italic hover:text-accent">
                                {t}
                            </span>
                            {k < items.length - 1 && <span className="mx-[0.25em] text-muted/50">/</span>}
                        </React.Fragment>
                    ))}
                </motion.p>
            </div>
        </li>
    );
}

export default function Stack() {
    const { t } = useLang();
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });

    return (
        <section id="stack" ref={ref} className="overflow-hidden px-5 py-24 md:px-8 md:py-32 lg:pl-28">
            <SectionHead n="05" label="Stack">
                <Rise>{t('Les outils,', 'The tools,')}</Rise>
                <Rise delay={0.1}>
                    {t('du', 'from')} <span className="italic text-accent">code</span> {t('au serveur.', 'to server.')}
                </Rise>
            </SectionHead>
            <div className="mb-10 flex flex-wrap gap-x-14 gap-y-6">
                <p>
                    <CountUp to={stack.reduce((n, g) => n + g.items.length, 0)} className="font-display text-7xl leading-none" />
                    <span className="mt-2 block font-mono text-[11px] uppercase tracking-[0.2em] text-muted">{t('technologies', 'technologies')}</span>
                </p>
                <p>
                    <CountUp to={stack.length} className="font-display text-7xl leading-none" />
                    <span className="mt-2 block font-mono text-[11px] uppercase tracking-[0.2em] text-muted">{t('familles', 'families')}</span>
                </p>
                <p>
                    <span className="font-display text-7xl leading-none">
                        <CountUp to={profile.experienceYears} />
                    </span>
                    <span className="mt-2 block font-mono text-[11px] uppercase tracking-[0.2em] text-muted">{t('ans de pratique', 'years of practice')}</span>
                </p>
            </div>
            <ul className="border-y border-ink">
                {stack.map((g, i) => (
                    <Row key={i} group={g.group} items={g.items} i={i} progress={scrollYProgress} />
                ))}
            </ul>
        </section>
    );
}
