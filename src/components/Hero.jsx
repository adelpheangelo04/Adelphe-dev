import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { profile } from '../data/profile';
import { ScrollMarquee } from './fx';
import { useLang } from '../lib/i18n';

const ease = [0.22, 1, 0.36, 1];

function Chars({ text, delay = 0, className = '' }) {
    return (
        <span className={`inline-flex overflow-hidden pb-[0.08em] pr-[0.08em] -mr-[0.08em] ${className}`} aria-label={text}>
            {text.split('').map((c, i) => (
                <motion.span key={i} aria-hidden initial={{ y: '105%' }} animate={{ y: 0 }} transition={{ duration: 1, delay: delay + i * 0.045, ease }} className="inline-block">
                    {c}
                </motion.span>
            ))}
        </span>
    );
}

function Clock() {
    const { lang } = useLang();
    const [now, setNow] = useState(() => new Date());
    useEffect(() => {
        const t = setInterval(() => setNow(new Date()), 1000);
        return () => clearInterval(t);
    }, []);
    const time = now.toLocaleTimeString(lang === 'en' ? 'en-GB' : 'fr-FR', { timeZone: 'Africa/Douala', hour: '2-digit', minute: '2-digit', second: '2-digit' });
    return <span className="tabular-nums">{time}</span>;
}

function Portrait({ progress, className = '', parallax = true }) {
    const { t, lang } = useLang();
    const y = useTransform(progress, [0, 1], ['0px', parallax ? '90px' : '0px']);
    const alt = lang === 'en' ? 'Portrait of Adelphe Angelo' : "Portrait d'Adelphe Angelo";
    return (
        <motion.figure style={{ y }} className={className}>
            <motion.div
                initial={{ clipPath: 'inset(100% 0 0 0)' }}
                animate={{ clipPath: 'inset(0% 0 0 0)' }}
                transition={{ delay: 0.9, duration: 1.1, ease }}
                data-cursor={t('moi', 'me')}
                className="group relative aspect-[4/5] w-full overflow-hidden bg-card"
            >
                <motion.img
                    src="/images/adelphe.jpg"
                    alt={alt}
                    width={880}
                    height={1100}
                    initial={{ scale: 1.25 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.9, duration: 1.6, ease }}
                    className="h-full w-full object-cover object-top grayscale contrast-[1.05] transition-[filter] duration-700 group-hover:grayscale-0"
                />
                <span className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/35 to-transparent" />
                <span className="absolute bottom-3 left-3 font-mono text-[10px] uppercase tracking-[0.2em] text-white">Adelphe Angelo</span>
                <span className="absolute right-3 top-3 h-2.5 w-2.5 rounded-full bg-accent" />
            </motion.div>
            <figcaption className="mt-2 flex justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                <span>Yaoundé, CM</span>
                <span>{new Date().getFullYear()}</span>
            </figcaption>
        </motion.figure>
    );
}

export default function Hero() {
    const { t } = useLang();
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
    const y = useTransform(scrollYProgress, [0, 1], ['0%', '-18%']);
    const scale = useTransform(scrollYProgress, [0, 1], [1, 0.92]);
    const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

    return (
        <section id="top" ref={ref} className="relative flex min-h-screen flex-col justify-between overflow-hidden px-5 pb-0 pt-24 md:px-8 lg:pl-28">
            <div className="flex items-start justify-between font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                <span>Portfolio — {new Date().getFullYear()}</span>
                <span className="text-right">
                    Yaoundé · <Clock />
                </span>
            </div>

            {/* desktop: portrait sits to the right of the giant name */}
            <Portrait progress={scrollYProgress} className="pointer-events-auto absolute right-8 top-24 z-10 hidden w-[22vw] max-w-[360px] lg:block" />

            <motion.div style={{ y, scale, opacity: fade }} className="origin-left py-10">
                <h1 className="font-display text-[clamp(4.2rem,20vw,19rem)] leading-[0.82] tracking-[-0.04em]">
                    <Chars text="Adelphe" delay={0.1} />
                    <br />
                    <span className="italic">
                        <Chars text="Angelo" delay={0.45} />
                    </span>
                    <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 1.1, type: 'spring', stiffness: 300, damping: 14 }} className="inline-block text-accent">
                        .
                    </motion.span>
                </h1>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2, duration: 0.8, ease }} className="grid gap-8 border-t border-ink/15 pt-6 pb-10 md:grid-cols-12">
                {/* mobile / tablet: smaller portrait above the role */}
                <Portrait progress={scrollYProgress} parallax={false} className="w-40 md:col-span-12 lg:hidden" />
                <p className="font-display text-3xl italic leading-tight md:col-span-5 md:text-3xl">
                    {t(profile.role)},<br />
                    {t(profile.headline)}.
                </p>
                <p className="max-w-sm text-sm leading-relaxed text-muted md:col-span-4">{t(profile.speciality)}</p>
                <div className="flex flex-col items-start gap-3 font-mono text-[11px] uppercase tracking-[0.18em] md:col-span-3 md:items-end">
                    <a href={`mailto:${profile.email}`} data-cursor={t('écrire', 'write')} className="sweep border-b border-transparent pb-0.5">
                        {profile.email}
                    </a>
                    <a href="#profil" className="flex items-center gap-3 text-muted">
                        {t('Défiler', 'Scroll')}
                        <motion.span animate={{ y: [0, 6, 0] }} transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}>
                            ↓
                        </motion.span>
                    </a>
                </div>
            </motion.div>

            <div className="-mx-5 border-y border-ink bg-ink py-4 text-paper md:-mx-8 lg:-ml-28 lg:-mr-8">
                <ScrollMarquee>
                    {t(
                        ['ERP sur mesure', 'E-commerce', 'Applications web', 'Mobile', 'API & paiements', 'Automatisation', 'DevOps'],
                        ['Custom ERP', 'E-commerce', 'Web applications', 'Mobile', 'APIs & payments', 'Automation', 'DevOps'],
                    ).map((t) => (
                        <span key={t} className="flex items-center font-display text-3xl italic md:text-5xl">
                            {t}
                            <span className="mx-6 inline-block h-2 w-2 rounded-full bg-accent md:mx-10" />
                        </span>
                    ))}
                </ScrollMarquee>
            </div>
        </section>
    );
}
