import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

const META = {
    fr: {
        title: 'Adelphe Angelo — Développeur Full Stack & DevOps · Logiciels sur mesure',
        description:
            "Adelphe Angelo, ingénieur des travaux informatiques à Yaoundé. Développeur Full Stack & DevOps : ERP sur mesure, e-commerce, applications web et mobile, intégrations d'API.",
    },
    en: {
        title: 'Adelphe Angelo — Full Stack & DevOps Developer · Custom Software',
        description:
            'Adelphe Angelo, IT engineer in Yaoundé. Full Stack & DevOps developer: custom ERP, e-commerce, web and mobile applications, API integrations.',
    },
};

function initialLang() {
    try {
        const saved = localStorage.getItem('lang');
        if (saved === 'fr' || saved === 'en') return saved;
    } catch {
        /* storage unavailable */
    }
    const nav = typeof navigator !== 'undefined' ? navigator.language || '' : '';
    return nav.toLowerCase().startsWith('en') ? 'en' : 'fr';
}

// pick(lang, fr, en) or pick(lang, [fr, en])
export function pick(lang, fr, en) {
    if (en === undefined && Array.isArray(fr)) return lang === 'en' ? fr[1] : fr[0];
    return lang === 'en' && en !== undefined ? en : fr;
}

const LangContext = createContext({ lang: 'fr', setLang: () => {}, t: (fr, en) => pick('fr', fr, en) });

export function LangProvider({ children }) {
    const [lang, setLangState] = useState(initialLang);

    const setLang = useCallback((next) => {
        if (next !== 'fr' && next !== 'en') return;
        try {
            localStorage.setItem('lang', next);
        } catch {
            /* storage unavailable */
        }
        setLangState(next);
    }, []);

    useEffect(() => {
        document.documentElement.lang = lang;
        document.title = META[lang].title;
        const meta = document.querySelector('meta[name="description"]');
        if (meta) meta.setAttribute('content', META[lang].description);
        window.dispatchEvent(new CustomEvent('langchange', { detail: lang }));
    }, [lang]);

    const t = useCallback((fr, en) => pick(lang, fr, en), [lang]);
    const value = useMemo(() => ({ lang, setLang, t }), [lang, setLang, t]);
    return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export const useLang = () => useContext(LangContext);
