import React from 'react';
import Nav from './components/Nav';
import Hero from './components/Hero';
import Profil from './components/Profil';
import Expertise from './components/Expertise';
import Realisations from './components/Realisations';
import Playground from './components/Playground';
import Stack from './components/Stack';
import Terminal from './components/Terminal';
import Code from './components/Code';
import Services from './components/Services';
import Contact from './components/Contact';
import CommandPalette from './components/CommandPalette';
import { useLang } from './lib/i18n';
import { CursorDot, ScrollProgress } from './components/fx';

export default function App() {
    const { t } = useLang();
    return (
        <>
            <a href="#profil" className="skip-link">{t('Aller au contenu', 'Skip to content')}</a>
            <ScrollProgress />
            <CursorDot />
            <CommandPalette />
            <Nav />
            <main id="main">
                <Hero />
                <Profil />
                <Expertise />
                <Realisations />
                <Playground />
                <Stack />
                <Terminal />
                <Code />
                <Services />
                <Contact />
            </main>
        </>
    );
}
