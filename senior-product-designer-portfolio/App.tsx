
import React from 'react';
import Hero from './components/Hero';
import Timeline from './components/Timeline';
import GalleryWall from './components/GalleryWall';
import ProcessPrism from './components/ProcessPrism';
import DesignSystem from './components/DesignSystem';
import MicroInteractions from './components/MicroInteractions';
import ToolbeltLab from './components/ToolbeltLab';
import UsabilityClinic from './components/UsabilityClinic';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import Header from './components/Header';
import StickyCTA from './components/StickyCTA';
import CommandBar from './components/CommandBar';
import ScrollToTop from './components/ScrollToTop';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import { useScrollSpy } from './hooks/useScrollSpy';

export const navLinks = [
    { href: '#timeline', label: 'Journey' },
    { href: '#projects', label: 'Projects' },
    { href: '#process', label: 'Process' },
    { href: '#micro-interactions', label: 'Playground' },
    { href: '#toolbelt', label: 'Toolbelt' },
    { href: '#clinic', label: 'Clinic' },
    { href: '#design-system', label: 'System' },
    { href: '#testimonials', label: 'Kudos' },
    { href: '#contact', label: 'Contact' },
];

const AppContent: React.FC = () => {
    const { themeClasses } = useTheme();
    const sectionIds = navLinks.map(l => l.href.substring(1));
    const activeSection = useScrollSpy(sectionIds);

    return (
        <div className={`relative ${themeClasses.bg}`}>
            <Header activeSection={activeSection} navLinks={navLinks} />
            <main>
                <Hero />
                <div className={`relative z-10 ${themeClasses.bg}`}>
                    <Timeline />
                    <GalleryWall />
                    <ProcessPrism />
                    <MicroInteractions />
                    <ToolbeltLab />
                    <UsabilityClinic />
                    <DesignSystem />
                    <Testimonials />
                    <Footer />
                </div>
            </main>
            <StickyCTA />
            <CommandBar sections={navLinks} />
            <ScrollToTop sections={navLinks} />
        </div>
    );
};

const App: React.FC = () => {
    return (
        <ThemeProvider>
            <AppContent />
        </ThemeProvider>
    );
};

export default App;