import React, { useEffect, useRef, useState } from 'react';
import { profile, services, stack, interests, availability } from '../data/profile';
import { Fade, Rise, SectionHead } from './ui';
import { getTheme, setTheme } from '../lib/theme';
import { useLang } from '../lib/i18n';

const FILES = {
    'about.txt': (t) =>
        `${profile.name} — ${t(profile.role)}\n${t(profile.headline)}\n${t(profile.speciality)}\n\n${t(profile.tagline)}\n\n${t('Base : ', 'Base: ')}${t(profile.location)} · ${t(profile.experienceLabel)} ${t("d'expérience", 'of experience')}`,
    'stack.txt': (t) => stack.map((g) => `${t(g.group).padEnd(20)}${g.items.join(', ')}`).join('\n'),
    'contact.txt': () => `email     ${profile.email}\nlinkedin  ${profile.linkedin}\ngithub    ${profile.github}`,
    'interests.txt': (t) => interests.map((i) => `• ${t(i)}`).join('\n'),
    'available.txt': (t) => availability.map((a) => `+ ${t(a)}`).join('\n'),
};

const HELP = [
    `Commandes disponibles :
  help               cette aide
  whoami             qui suis-je
  ls                 lister les fichiers
  cat <fichier>      lire un fichier (ex: cat about.txt)
  stack              ma boîte à outils
  services           ce que je fais
  contact            comment me joindre
  open <cible>       github | linkedin | mail
  theme [dark|light] changer de thème
  lang en|fr         changer de langue
  coffee             un petit café
  sudo hire-me       essayez
  clear              vider le terminal`,
    `Available commands:
  help               this help
  whoami             who am I
  ls                 list files
  cat <file>         read a file (e.g. cat about.txt)
  stack              my toolbox
  services           what I do
  contact            how to reach me
  open <target>      github | linkedin | mail
  theme [dark|light] switch theme
  lang en|fr         switch language
  coffee             a little coffee
  sudo hire-me       give it a try
  clear              clear the terminal`,
];

const COFFEE = [
    `    ( (
     ) )
  .______.
  |      |]
  \\      /
   \`----'
Un café et on en parle ?`,
    `    ( (
     ) )
  .______.
  |      |]
  \\      /
   \`----'
Coffee and a chat?`,
];

const COMMANDS = ['help', 'whoami', 'ls', 'cat', 'stack', 'services', 'contact', 'open', 'theme', 'lang', 'coffee', 'sudo hire-me', 'clear'];

export default function Terminal() {
    const { setLang, t } = useLang();
    const [lines, setLines] = useState([{ t: 'out', welcome: true }]);
    const [value, setValue] = useState('');
    const [history, setHistory] = useState([]);
    const [cursor, setCursor] = useState(-1);
    const box = useRef(null);
    const input = useRef(null);

    useEffect(() => {
        const el = box.current;
        if (el) el.scrollTop = el.scrollHeight;
    }, [lines]);

    const push = (...l) => setLines((p) => [...p, ...l]);

    const exec = (raw) => {
        const cmd = raw.trim();
        push({ t: 'in', text: cmd });
        if (!cmd) return;
        setHistory((h) => [...h, cmd]);
        setCursor(-1);
        const [name, ...args] = cmd.split(/\s+/);
        const arg = args.join(' ');

        switch (name.toLowerCase()) {
            case 'help':
                return push({ t: 'out', text: t(HELP) });
            case 'whoami':
                return push({ t: 'out', text: `${profile.name} · ${t(profile.headline)}\n${t(profile.location)}` });
            case 'ls':
                return push({ t: 'out', text: Object.keys(FILES).join('   ') });
            case 'cat':
                return FILES[arg] ? push({ t: 'out', text: FILES[arg](t) }) : push({ t: 'err', text: `cat: ${arg || '?'}: ${t('fichier introuvable (essayez "ls")', 'file not found (try "ls")')}` });
            case 'stack':
                return push({ t: 'out', text: FILES['stack.txt'](t) });
            case 'services':
                return push({ t: 'out', text: services.map((s) => `> ${t(s.title)}\n  ${t(s.text)}`).join('\n') });
            case 'contact':
                return push({ t: 'out', text: FILES['contact.txt']() });
            case 'open': {
                const urls = { github: profile.github, linkedin: profile.linkedin, mail: `mailto:${profile.email}` };
                if (!urls[arg]) return push({ t: 'err', text: t('open: cible inconnue (github | linkedin | mail)', 'open: unknown target (github | linkedin | mail)') });
                window.open(urls[arg], arg === 'mail' ? '_self' : '_blank', 'noopener');
                return push({ t: 'ok', text: `${t('Ouverture de', 'Opening')} ${arg}…` });
            }
            case 'theme': {
                const next = ['dark', 'light'].includes(arg) ? arg : getTheme() === 'dark' ? 'light' : 'dark';
                setTheme(next);
                return push({ t: 'ok', text: `${t('Thème : ', 'Theme: ')}${next}` });
            }
            case 'lang': {
                const next = arg.toLowerCase();
                if (next !== 'en' && next !== 'fr') return push({ t: 'err', text: t('lang: usage : lang en|fr', 'lang: usage: lang en|fr') });
                setLang(next);
                return push({ t: 'ok', text: next === 'en' ? 'Language: English' : 'Langue : français' });
            }
            case 'coffee':
                return push({ t: 'out', text: t(COFFEE) });
            case 'sudo':
                if (arg === 'hire-me') {
                    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(t('Proposition de mission', 'Project proposal'))}`;
                    return push({ t: 'ok', text: t('Permission accordée. Ouverture de votre messagerie…', 'Permission granted. Opening your mail client…') });
                }
                return push({ t: 'err', text: t('sudo: commande inconnue', 'sudo: unknown command') });
            case 'clear':
                return setLines([]);
            case 'rm':
                return push({ t: 'err', text: t('Bien essayé.', 'Nice try.') });
            default:
                return push({ t: 'err', text: `${name}: ${t('commande introuvable. Tapez "help".', 'command not found. Type "help".')}` });
        }
    };

    const onKey = (e) => {
        if (e.key === 'Enter') {
            exec(value);
            setValue('');
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            if (!history.length) return;
            const i = cursor === -1 ? history.length - 1 : Math.max(0, cursor - 1);
            setCursor(i);
            setValue(history[i]);
        } else if (e.key === 'ArrowDown') {
            e.preventDefault();
            if (cursor === -1) return;
            const i = cursor + 1;
            if (i >= history.length) {
                setCursor(-1);
                setValue('');
            } else {
                setCursor(i);
                setValue(history[i]);
            }
        } else if (e.key === 'Tab') {
            e.preventDefault();
            const m = COMMANDS.filter((c) => c.startsWith(value.toLowerCase()));
            if (m.length === 1) setValue(m[0]);
        } else if (e.key === 'l' && e.ctrlKey) {
            e.preventDefault();
            setLines([]);
        }
    };

    // fixed colours: the terminal stays a dark block in both themes
    const TONE = { in: 'text-[#ece8df]', out: 'text-[#9a958a]', ok: 'text-[#ff6037]', err: 'text-[#ff8a7a]' };

    return (
        <section id="terminal" className="px-5 py-24 md:px-8 md:py-32 lg:pl-28">
            <SectionHead n="06" label="Terminal">
                <Rise>{t('Pas envie de scroller ?', "Don't feel like scrolling?")}</Rise>
                <Rise delay={0.1}>
                    <span className="italic text-accent">{t('Demandez', 'Ask')}</span> {t('au terminal.', 'the terminal.')}
                </Rise>
            </SectionHead>

            <Fade>
                <div className="max-w-4xl border border-ink bg-[#111110] shadow-[8px_8px_0_rgb(var(--accent))]" onClick={() => input.current?.focus({ preventScroll: true })}>
                    <div className="flex items-center gap-2 border-b border-white/15 px-4 py-3">
                        <span className="h-2.5 w-2.5 rounded-full bg-[#ff6037]" />
                        <span className="h-2.5 w-2.5 rounded-full bg-[#9a958a]/60" />
                        <span className="h-2.5 w-2.5 rounded-full bg-[#9a958a]/30" />
                        <span className="ml-3 font-mono text-[11px] text-[#9a958a]">adelphe@portfolio: ~</span>
                    </div>
                    <div ref={box} className="h-[360px] overflow-y-auto px-5 py-4 font-mono text-[13px] leading-relaxed">
                        {lines.map((l, i) => (
                            <pre key={i} className={`whitespace-pre-wrap break-words font-mono ${TONE[l.t]}`}>
                                {l.t === 'in' && <span className="mr-2 text-[#ff6037]">$</span>}
                                {l.welcome ? t('Bienvenue. Tapez "help" pour commencer.', 'Welcome. Type "help" to get started.') : l.text}
                            </pre>
                        ))}
                        <div className="flex items-center">
                            <span className="mr-2 text-[#ff6037]">$</span>
                            <input
                                ref={input}
                                value={value}
                                onChange={(e) => setValue(e.target.value)}
                                onKeyDown={onKey}
                                spellCheck={false}
                                autoCapitalize="off"
                                autoComplete="off"
                                aria-label="Terminal"
                                className="flex-1 border-0 bg-transparent p-0 font-mono text-[13px] text-[#ece8df] caret-[#ff6037] outline-none focus:ring-0"
                            />
                        </div>
                    </div>
                    <div className="flex flex-wrap gap-2 border-t border-white/15 px-4 py-3">
                        {['help', 'whoami', 'stack', 'contact', 'coffee', 'sudo hire-me'].map((c) => (
                            <button key={c} onClick={() => exec(c)} className="border border-white/20 px-2.5 py-1 font-mono text-[11px] text-[#9a958a] transition-colors hover:border-[#ff6037] hover:text-[#ff6037]">
                                {c}
                            </button>
                        ))}
                    </div>
                </div>
            </Fade>
        </section>
    );
}
