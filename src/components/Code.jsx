import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { profile } from '../data/profile';
import { Rise, SectionHead } from './ui';
import { useLang } from '../lib/i18n';

function Row({ r, i }) {
    const { t } = useLang();
    return (
        <motion.a
            href={r.html_url}
            target="_blank"
            rel="noreferrer"
            data-cursor={t('ouvrir', 'open')}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.6, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
            className="group relative grid items-center gap-x-6 gap-y-1 overflow-hidden border-t border-ink/20 px-2 py-6 first:border-t-0 md:grid-cols-[60px_1.2fr_1.6fr_auto_auto] md:px-4"
        >
            {/* accent fill sweeping in from the left */}
            <span className="absolute inset-0 -z-0 origin-left scale-x-0 bg-accent transition-transform duration-500 ease-out group-hover:scale-x-100" />
            <span className="relative font-mono text-[11px] text-muted transition-colors group-hover:text-[#111110]">{String(i + 1).padStart(2, '0')}</span>
            <h3 className="relative break-all font-display text-4xl tracking-tight transition-all duration-300 group-hover:translate-x-3 group-hover:italic group-hover:text-[#111110] md:text-5xl">{r.name}</h3>
            <p className="relative line-clamp-2 text-sm text-muted transition-colors group-hover:text-[#111110] md:text-base">{r.description || t('Aucune description.', 'No description.')}</p>
            <span className="relative font-mono text-[11px] uppercase tracking-wider text-muted transition-colors group-hover:text-[#111110]">{r.language || '—'}</span>
            <span className="relative font-mono text-[11px] text-muted transition-colors group-hover:text-[#111110]">
                {r.stargazers_count} ★ <span className="ml-3 inline-block transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">↗</span>
            </span>
        </motion.a>
    );
}

export default function Code() {
    const { t } = useLang();
    const [repos, setRepos] = useState(null);
    const [failed, setFailed] = useState(false);

    useEffect(() => {
        const ctrl = new AbortController();
        fetch(`https://api.github.com/users/${profile.githubUser}/repos?sort=pushed&per_page=30`, { signal: ctrl.signal })
            .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
            .then((list) =>
                setRepos(
                    list
                        .filter((r) => !r.fork && r.name.toLowerCase() !== profile.githubUser.toLowerCase())
                        .sort((a, b) => b.stargazers_count - a.stargazers_count || new Date(b.pushed_at) - new Date(a.pushed_at))
                        .slice(0, 6),
                ),
            )
            .catch((e) => e?.name !== 'AbortError' && setFailed(true));
        return () => ctrl.abort();
    }, []);

    return (
        <section id="code" className="px-5 py-24 md:px-8 md:py-32 lg:pl-28">
            <SectionHead n="07" label="Code">
                <Rise>{t('Ce que je publie,', 'What I publish,')}</Rise>
                <Rise delay={0.1}>
                    <span className="italic text-accent">{t('en direct', 'live')}</span> {t('de GitHub.', 'from GitHub.')}
                </Rise>
            </SectionHead>

            <div className="border-y border-ink">
                {failed || (repos && repos.length === 0) ? (
                    <a href={profile.github} target="_blank" rel="noreferrer" className="sweep block py-10 font-display text-4xl">
                        {t('Mes dépôts publics sont sur GitHub,', 'My public repositories are on GitHub,')} @{profile.githubUser} ↗
                    </a>
                ) : repos ? (
                    repos.map((r, i) => <Row key={r.id} r={r} i={i} />)
                ) : (
                    Array.from({ length: 5 }).map((_, i) => <div key={i} className="h-[92px] animate-pulse border-t border-ink/10 first:border-t-0" />)
                )}
            </div>
        </section>
    );
}
