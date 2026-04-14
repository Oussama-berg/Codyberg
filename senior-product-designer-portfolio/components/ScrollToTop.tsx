
import React, { useState, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';
import CompassIcon from './icons/CompassIcon';

interface ScrollToTopProps {
    sections: { href: string; label: string }[];
}

const ScrollToTop: React.FC<ScrollToTopProps> = ({ sections }) => {
    const [isVisible, setIsVisible] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const { themeClasses } = useTheme();
    
    useEffect(() => {
        const toggleVisibility = () => {
            setIsVisible(window.scrollY > 600);
            if (window.scrollY <= 600) {
                setIsMenuOpen(false);
            }
        };
        const closeMenu = () => setIsMenuOpen(false);

        window.addEventListener('scroll', toggleVisibility);
        window.addEventListener('click', closeMenu);
        return () => {
            window.removeEventListener('scroll', toggleVisibility);
            window.removeEventListener('click', closeMenu);
        };
    }, []);

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleContextMenu = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setIsMenuOpen(prev => !prev);
    };
    
    const handleJump = (href: string) => {
        setIsMenuOpen(false);
        const el = document.querySelector(href);
        el?.scrollIntoView({ behavior: 'smooth' });
    }

    return (
        <div className={`fixed bottom-20 right-4 z-40 transition-opacity duration-300 ${isVisible ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
            <div 
                className={`absolute bottom-full right-0 mb-3 w-56 origin-bottom-right transition-all duration-300 ${isMenuOpen ? 'opacity-100 scale-100' : 'opacity-0 scale-95 pointer-events-none'}`}
            >
                <div className={`rounded-xl ${themeClasses.glass} border ${themeClasses.border} p-2 shadow-2xl`}>
                    <p className={`px-2 py-1 text-xs font-semibold ${themeClasses.textSubtle}`}>Quick Jump</p>
                    <ul>
                        {sections.map(section => (
                            <li key={section.href}>
                                <button onClick={() => handleJump(section.href)} className={`w-full text-left p-2 rounded-md hover:bg-white/10 transition-colors text-sm ${themeClasses.text}`}>
                                    {section.label}
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
            <button
                onClick={scrollToTop}
                onContextMenu={handleContextMenu}
                className={`w-14 h-14 rounded-full flex items-center justify-center transition-transform hover:scale-110 shadow-lg ${themeClasses.glass} border ${themeClasses.border}`}
                aria-label="Scroll to top. Right-click for more options."
            >
                <CompassIcon className={`w-8 h-8 ${themeClasses.primary}`} />
            </button>
        </div>
    );
};

export default ScrollToTop;
