import React, { useEffect, useState } from 'react';
import { getTheme, toggleTheme } from '../lib/theme';
import { useLang } from '../lib/i18n';

export const SECTIONS = [
    ['top', '00', ['Accueil', 'Home']],
    ['profil', '01', ['Profil', 'Profile']],
    ['expertise', '02', ['Expertise', 'Expertise']],
    ['realisations', '03', ['Réalisations', 'Work']],
    ['demo', '04', ['Démo', 'Demo']],
    ['stack', '05', ['Stack', 'Stack']],
    ['terminal', '06', ['Terminal', 'Terminal']],
    ['code', '07', ['Code', 'Code']],
    ['services', '08', ['Services', 'Services']],
    ['contact', '09', ['Contact', 'Contact']],
];

export default function Nav() {
    const { lang, setLang, t } = useLang();
    const [active, setActive] = useState('top');
    const [theme, setTheme] = useState(getTheme);

    useEffect(() => {
        const obs = new IntersectionObserver((entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-45% 0px -50% 0px' });
        SECTIONS.forEach(([id]) => {
            const el = document.getElementById(id);
            if (el) obs.observe(el);
        });
        const onTheme = (e) => setTheme(e.detail);
        window.addEventListener('themechange', onTheme);
        return () => {
            obs.disconnect();
            window.removeEventListener('themechange', onTheme);
        };
    }, []);

    return (
        <>
            {/* mix-blend-difference keeps the bar readable over paper, ink and accent panels */}
            <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex items-center justify-between px-5 py-5 font-mono text-[11px] uppercase tracking-[0.18em] text-white mix-blend-difference md:px-8">
                <a href="#top" className="pointer-events-auto">
                    A. Angelo
                </a>
                <div className="pointer-events-auto flex items-center gap-6">
                    <button onClick={() => window.dispatchEvent(new Event('palette:open'))} className="flex items-center gap-2" aria-label={t('Ouvrir le menu', 'Open menu')}>
                        Menu <kbd className="hidden border border-white/60 px-1.5 py-0.5 text-[10px] sm:inline">Ctrl K</kbd>
                    </button>
                    <button onClick={toggleTheme} aria-label={t('Changer de thème', 'Switch theme')}>
                        {theme === 'dark' ? t('Clair', 'Light') : t('Sombre', 'Dark')}
                    </button>
                    <button onClick={() => setLang(lang === 'fr' ? 'en' : 'fr')} aria-label={t('Switch to English', 'Passer en français')}>
                        {lang === 'fr' ? 'EN' : 'FR'}
                    </button>
                </div>
            </header>

            {/* section rail */}
            <nav aria-label="Sections" className="pointer-events-none fixed left-5 top-1/2 z-50 hidden -translate-y-1/2 text-white mix-blend-difference lg:block">
                <ul className="pointer-events-auto flex flex-col gap-3 font-mono text-[10px] tracking-[0.18em]">
                    {SECTIONS.map(([id, n, label]) => (
                        <li key={id}>
                            <a href={`#${id}`} className="group flex items-center gap-2" aria-label={t(label)}>
                                <span className={`h-px bg-white transition-all duration-300 ${active === id ? 'w-8' : 'w-3 opacity-50 group-hover:w-5 group-hover:opacity-100'}`} />
                                <span className={`transition-opacity ${active === id ? 'opacity-100' : 'opacity-0'} group-hover:opacity-100`}>
                                    {n}<span className="hidden group-hover:inline"> {t(label)}</span>
                                </span>
                            </a>
                        </li>
                    ))}
                </ul>
            </nav>
        </>
    );
}
