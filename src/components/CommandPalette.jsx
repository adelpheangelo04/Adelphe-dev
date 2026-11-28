import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { profile } from '../data/profile';
import { toggleTheme } from '../lib/theme';
import { useLang } from '../lib/i18n';

const go = (id) => () => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

const makeItems = (t, lang, setLang) => [
    { group: t('Aller à', 'Go to'), label: t('Profil', 'Profile'), run: go('profil') },
    { group: t('Aller à', 'Go to'), label: 'Expertise', run: go('expertise') },
    { group: t('Aller à', 'Go to'), label: t('Réalisations', 'Work'), run: go('realisations') },
    { group: t('Aller à', 'Go to'), label: t('Démo API', 'API demo'), run: go('demo') },
    { group: t('Aller à', 'Go to'), label: t('Mes services', 'Services'), run: go('services') },
    { group: t('Aller à', 'Go to'), label: 'Stack', run: go('stack') },
    { group: t('Aller à', 'Go to'), label: 'Terminal', run: go('terminal') },
    { group: t('Aller à', 'Go to'), label: 'Code (GitHub)', run: go('code') },
    { group: t('Aller à', 'Go to'), label: 'Contact', run: go('contact') },
    { group: 'Actions', label: t('Changer de thème', 'Switch theme'), run: toggleTheme },
    { group: 'Actions', label: 'Switch language / Changer de langue', run: () => setLang(lang === 'fr' ? 'en' : 'fr') },
    { group: 'Actions', label: `${t('Écrire à', 'Write to')} ${profile.firstName}`, run: () => (window.location.href = `mailto:${profile.email}`) },
    { group: 'Actions', label: t("Copier l'adresse e-mail", 'Copy email address'), run: () => navigator.clipboard?.writeText(profile.email) },
    { group: t('Liens', 'Links'), label: 'GitHub', run: () => window.open(profile.github, '_blank', 'noopener') },
    { group: t('Liens', 'Links'), label: 'LinkedIn', run: () => window.open(profile.linkedin, '_blank', 'noopener') },
];

export default function CommandPalette() {
    const { lang, setLang, t } = useLang();
    const [open, setOpen] = useState(false);
    const [q, setQ] = useState('');
    const [idx, setIdx] = useState(0);
    const input = useRef(null);

    const items = useMemo(() => makeItems(t, lang, setLang), [t, lang, setLang]);
    const list = useMemo(() => items.filter((i) => `${i.group} ${i.label}`.toLowerCase().includes(q.toLowerCase())), [items, q]);

    useEffect(() => {
        const onKey = (e) => {
            if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
                e.preventDefault();
                setOpen((o) => !o);
            } else if (e.key === 'Escape') setOpen(false);
        };
        const onOpen = () => setOpen(true);
        window.addEventListener('keydown', onKey);
        window.addEventListener('palette:open', onOpen);
        return () => {
            window.removeEventListener('keydown', onKey);
            window.removeEventListener('palette:open', onOpen);
        };
    }, []);

    useEffect(() => {
        if (open) {
            setQ('');
            setIdx(0);
            setTimeout(() => input.current?.focus(), 30);
        }
    }, [open]);
    useEffect(() => setIdx(0), [q]);

    const choose = (item) => {
        setOpen(false);
        setTimeout(() => item?.run(), 120);
    };

    const onKey = (e) => {
        if (e.key === 'ArrowDown') {
            e.preventDefault();
            setIdx((i) => Math.min(list.length - 1, i + 1));
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            setIdx((i) => Math.max(0, i - 1));
        } else if (e.key === 'Enter') choose(list[idx]);
    };

    return (
        <AnimatePresence>
            {open && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[120] flex items-start justify-center bg-ink/60 px-4 pt-[14vh]" onClick={() => setOpen(false)}>
                    <motion.div
                        initial={{ y: -20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: -12, opacity: 0 }}
                        onClick={(e) => e.stopPropagation()}
                        className="w-full max-w-xl border border-ink bg-paper shadow-[8px_8px_0_rgb(var(--accent))]"
                    >
                        <div className="flex items-center gap-3 border-b border-ink px-5 py-4">
                            <span className="font-mono text-xs text-accent">→</span>
                            <input
                                ref={input}
                                value={q}
                                onChange={(e) => setQ(e.target.value)}
                                onKeyDown={onKey}
                                placeholder={t('Aller à, ou faire…', 'Go to, or do…')}
                                className="flex-1 border-0 bg-transparent p-0 font-display text-2xl text-ink outline-none placeholder:text-muted focus:ring-0"
                            />
                            <kbd className="border border-line px-1.5 py-0.5 font-mono text-[10px] text-muted">ESC</kbd>
                        </div>
                        <ul className="max-h-[340px] overflow-y-auto">
                            {list.length === 0 && <li className="px-5 py-8 text-center text-sm text-muted">{t('Aucun résultat.', 'No results.')}</li>}
                            {list.map((item, i) => (
                                <li key={item.label}>
                                    <button
                                        onMouseEnter={() => setIdx(i)}
                                        onClick={() => choose(item)}
                                        className={`flex w-full items-baseline justify-between px-5 py-3 text-left transition-colors ${i === idx ? 'bg-ink text-paper' : ''}`}
                                    >
                                        <span className="font-display text-xl">{item.label}</span>
                                        <span className="font-mono text-[10px] uppercase tracking-[0.18em] opacity-60">{item.group}</span>
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
