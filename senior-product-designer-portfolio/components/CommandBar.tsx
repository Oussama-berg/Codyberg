
import React, { useState, useEffect, useRef } from 'react';
import { useTheme } from '../context/ThemeContext';
import SearchIcon from './icons/SearchIcon';

interface CommandBarProps {
    sections: { href: string; label: string }[];
}

const CommandBar: React.FC<CommandBarProps> = ({ sections }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [query, setQuery] = useState('');
    const { themeClasses } = useTheme();
    const inputRef = useRef<HTMLInputElement>(null);

    const filteredResults = query
        ? sections.filter(s => s.label.toLowerCase().includes(query.toLowerCase()))
        : sections;

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
                e.preventDefault();
                setIsOpen(prev => !prev);
            }
            if (e.key === 'Escape' && isOpen) {
                setIsOpen(false);
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isOpen]);

    useEffect(() => {
        if (isOpen) {
            inputRef.current?.focus();
        } else {
            setQuery('');
        }
    }, [isOpen]);

    const handleSelect = (href: string) => {
        setIsOpen(false);
        const el = document.querySelector(href);
        el?.scrollIntoView({ behavior: 'smooth' });
    };

    if (!isOpen) return null;

    return (
        <div 
            className="fixed inset-0 bg-black/70 z-50 flex items-start justify-center pt-24 p-4 backdrop-blur-sm" 
            onClick={() => setIsOpen(false)}
            role="dialog"
            aria-modal="true"
        >
            <div 
                className={`relative w-full max-w-xl rounded-2xl ${themeClasses.glass} border ${themeClasses.border} overflow-hidden`} 
                onClick={e => e.stopPropagation()}
            >
                <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <SearchIcon className={`w-5 h-5 ${themeClasses.textSubtle}`} />
                    </div>
                    <input
                        ref={inputRef}
                        type="text"
                        placeholder="Jump to a section..."
                        value={query}
                        onChange={e => setQuery(e.target.value)}
                        className={`w-full p-4 pl-12 bg-transparent focus:outline-none ${themeClasses.text}`}
                    />
                </div>
                <ul className="max-h-96 overflow-y-auto">
                    {filteredResults.length > 0 ? (
                        filteredResults.map((result, index) => (
                            <li key={result.href} className={`border-t ${themeClasses.border}`}>
                                <button 
                                    onClick={() => handleSelect(result.href)}
                                    className="w-full text-left px-4 py-3 hover:bg-white/10 transition-colors"
                                >
                                    {result.label}
                                </button>
                            </li>
                        ))
                    ) : (
                         <li className={`border-t ${themeClasses.border} px-4 py-3 text-sm ${themeClasses.textSubtle}`}>
                            No results found.
                        </li>
                    )}
                </ul>
            </div>
        </div>
    );
}

export default CommandBar;
