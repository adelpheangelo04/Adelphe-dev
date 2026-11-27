import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { services } from '../data/profile';
import { Rise, SectionHead } from './ui';
import { useLang } from '../lib/i18n';

const TONES = ['bg-paper text-ink', 'bg-ink text-paper', 'bg-accent text-[#111110]', 'bg-card text-ink'];

function PanelBody({ s, i }) {
    const { t } = useLang();
    return (
        <div className="relative flex h-full w-full flex-col justify-between px-5 py-16 md:px-8 md:py-24 lg:pl-28">
            <span aria-hidden className="pointer-events-none absolute -right-4 top-1/2 -translate-y-1/2 select-none font-display text-[40vw] italic leading-none opacity-[0.08] md:text-[30vw]">
                {String(i + 1).padStart(2, '0')}
            </span>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] opacity-60">
                {String(i + 1).padStart(2, '0')} / {String(services.length).padStart(2, '0')}
            </p>
            <div className="max-w-4xl">
                <h3 className="font-display text-[clamp(3rem,8vw,8rem)] leading-[0.92] tracking-tight">{t(s.title)}</h3>
                <p className="mt-8 max-w-xl text-lg leading-relaxed opacity-80 md:text-xl">{t(s.text)}</p>
            </div>
            <ul className="flex flex-wrap gap-x-6 gap-y-2 font-mono text-[12px] uppercase tracking-[0.18em]">
                {t(s.tags).map((tag) => (
                    <li key={tag} className="flex items-center gap-6">
                        {tag}
                        <span className="opacity-40">/</span>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default function Expertise() {
    const { t } = useLang();
    const ref = useRef(null);
    const reduce = useReducedMotion();
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
    const smooth = useSpring(scrollYProgress, { stiffness: 110, damping: 30, mass: 0.4 });
    const x = useTransform(smooth, [0, 1], ['0vw', `-${(services.length - 1) * 100}vw`]);
    const bar = useTransform(smooth, [0, 1], ['0%', '100%']);

    return (
        <section id="expertise">
            <div className="px-5 pt-24 md:px-8 md:pt-32 lg:pl-28">
                <SectionHead n="02" label="Expertise">
                    <Rise>{t("Des flux d'argent", 'Money flows')}</Rise>
                    <Rise delay={0.1}>
                        <span className="italic text-accent">{t('fiables', 'you can trust')}</span>{t(", de l'API", ', from the API')}
                    </Rise>
                    <Rise delay={0.2}>{t("à l'interface.", 'to the interface.')}</Rise>
                </SectionHead>
            </div>

            {/* desktop: vertical scroll drives a horizontal track */}
            <div ref={ref} style={{ height: `${services.length * 100}vh` }} className={`relative hidden ${reduce ? '' : 'md:block'}`}>
                <div className="sticky top-0 h-screen overflow-hidden">
                    <motion.div style={{ x, width: `${services.length * 100}vw` }} className="flex h-full">
                        {services.map((s, i) => (
                            <div key={s.title} className={`h-full w-screen shrink-0 ${TONES[i % TONES.length]}`}>
                                <PanelBody s={s} i={i} />
                            </div>
                        ))}
                    </motion.div>
                    <div className="absolute inset-x-0 bottom-0 h-[3px] bg-current/20 mix-blend-difference">
                        <motion.div style={{ width: bar }} className="h-full bg-white" />
                    </div>
                </div>
            </div>

            {/* mobile: plain stack */}
            <div className={reduce ? '' : 'md:hidden'}>
                {services.map((s, i) => (
                    <div key={s.title} className={`relative min-h-[80vh] overflow-hidden ${TONES[i % TONES.length]}`}>
                        <PanelBody s={s} i={i} />
                    </div>
                ))}
            </div>
        </section>
    );
}
