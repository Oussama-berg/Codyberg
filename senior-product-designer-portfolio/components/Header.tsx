
import React, { useState, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';
import { useScrollDirection } from '../hooks/useScrollDirection';

interface NavLink {
    href: string;
    label: string;
}

interface HeaderProps {
    activeSection: string | null;
    navLinks: NavLink[];
}

const HamburgerIcon: React.FC = () => (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" /></svg>
);

const CloseIcon: React.FC = () => (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
);

const Header: React.FC<HeaderProps> = ({ activeSection, navLinks }) => {
    const { isHighContrast, toggleHighContrast, themeClasses } = useTheme();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const { scrollDirection, isFast } = useScrollDirection();
    const [isNavCollapsed, setIsNavCollapsed] = useState(false);

    useEffect(() => {
        if (scrollDirection === 'down' && isFast && window.scrollY > 200) {
            setIsNavCollapsed(true);
            setIsMenuOpen(false); // Close mobile menu on collapse
        }
        if (scrollDirection === 'up' || window.scrollY < 100) {
            setIsNavCollapsed(false);
        }
    }, [scrollDirection, isFast]);

    const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
        e.preventDefault();
        const targetId = href.substring(1);
        const targetElement = document.getElementById(targetId);
        if (targetElement) {
            const headerOffset = 60; // Approximate height of header + extra padding
            const elementPosition = targetElement.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
        setIsMenuOpen(false);
    };

    return (
        <header className={`fixed top-6 inset-x-0 z-50 transition-transform duration-300 ${isNavCollapsed && !isMenuOpen ? '-translate-y-full' : 'translate-y-0'}`}>
            <div className={`relative flex justify-between items-center w-full max-w-5xl mx-auto ${themeClasses.glass} rounded-xl p-1`}>
                {/* Desktop Branding */}
                <div className="hidden md:block ml-4">
                    <a href="#" onClick={(e) => handleNavClick(e, '#')} className={`font-bold text-lg ${themeClasses.text}`}>O. Bergaoui</a>
                </div>

                {/* Centered Desktop Nav */}
                <nav className="hidden md:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                    <ul className="flex items-center gap-6">
                        {navLinks.map(link => {
                            const isActive = activeSection === link.href.substring(1);
                            return (
                                <li key={link.href}>
                                    <a href={link.href} onClick={(e) => handleNavClick(e, link.href)} className={`relative text-sm font-medium transition-colors py-1 whitespace-nowrap ${themeClasses.textSubtle} hover:${themeClasses.text}`}>
                                        {link.label}
                                        {isActive && (
                                            <span className={`absolute -bottom-0.5 left-0 w-full h-0.5 bg-accent-cyan-400 rounded-full shadow-[0_0_8px_theme('colors.accent-cyan.400')] transition-all duration-300`}></span>
                                        )}
                                    </a>
                                </li>
                            );
                        })}
                    </ul>
                </nav>

                {/* Mobile Branding */}
                 <div className="md:hidden ml-4">
                    <a href="#" onClick={(e) => handleNavClick(e, '#')} className={`font-bold text-lg ${themeClasses.text}`}>O. Bergaoui</a>
                </div>


                {/* Right side controls */}
                <div className="flex items-center gap-2">
                    <button
                        role="switch"
                        aria-checked={isHighContrast}
                        onClick={toggleHighContrast}
                        className={`px-3 py-2 rounded-md text-sm font-semibold transition-colors ${isHighContrast ? 'bg-accent-cyan-400 text-black' : `bg-white/10 ${themeClasses.text} hover:bg-white/20`}`}
                        aria-label={isHighContrast ? "Disable high contrast mode" : "Enable high contrast mode"}
                    >
                        WCAG 2.2 AA
                    </button>
                    {/* Mobile Menu Toggle */}
                    <button
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        className={`md:hidden p-2 rounded-md ${themeClasses.text} hover:${themeClasses.bgSubtle}`}
                        aria-label="Toggle navigation menu"
                        aria-expanded={isMenuOpen}
                        aria-controls="mobile-menu"
                    >
                        {isMenuOpen ? <CloseIcon /> : <HamburgerIcon />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            {isMenuOpen && (
                <div id="mobile-menu" className={`md:hidden absolute top-full left-0 w-full h-screen ${themeClasses.bg} bg-opacity-90 backdrop-blur-lg`}>
                    <nav className="flex flex-col items-center justify-center h-full -mt-16">
                        <ul className="flex flex-col items-center gap-8">
                            {navLinks.map(link => (
                                <li key={link.href}>
                                    <a href={link.href} onClick={(e) => handleNavClick(e, link.href)} className={`text-2xl font-bold transition-colors ${themeClasses.textSubtle} hover:${themeClasses.text}`}>
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </nav>
                </div>
            )}
        </header>
    );
};

export default Header;
