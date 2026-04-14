import React, { useRef } from 'react';
import { useTheme } from '../context/ThemeContext';
import { PROJECTS } from '../constants';
import ChevronLeftIcon from './icons/ChevronLeftIcon';
import ChevronRightIcon from './icons/ChevronRightIcon';

const Workshop: React.FC = () => {
    const { themeClasses } = useTheme();
    const scrollContainerRef = useRef<HTMLDivElement>(null);

    const scroll = (direction: 'left' | 'right') => {
        if (scrollContainerRef.current) {
            const scrollAmount = scrollContainerRef.current.clientWidth * 0.8;
            scrollContainerRef.current.scrollBy({ left: direction === 'left' ? -scrollAmount : scrollAmount, behavior: 'smooth' });
        }
    };

    return (
        <section id="workshop" className={`py-24 ${themeClasses.bgSubtle} overflow-hidden`}>
            <div className="container mx-auto">
                <h2 className={`text-4xl font-bold text-center mb-4 px-4 ${themeClasses.text}`}>Project Showcase</h2>
                <p className={`text-center text-lg max-w-2xl mx-auto mb-12 px-4 ${themeClasses.textSubtle}`}>
                    A chronological slider of key projects and collaborations. Scroll horizontally to explore.
                </p>

                <div className="relative group">
                     <button
                        onClick={() => scroll('left')}
                        aria-label="Scroll left"
                        className={`absolute top-1/2 -translate-y-1/2 left-0 md:-left-4 z-20 w-12 h-12 rounded-full flex items-center justify-center hover:scale-110 transition-transform opacity-0 group-hover:opacity-100 ${themeClasses.glass} ${themeClasses.text}`}
                    >
                        <ChevronLeftIcon className="w-6 h-6" />
                    </button>
                    <div
                        ref={scrollContainerRef}
                        className="flex overflow-x-auto snap-x snap-mandatory py-10 gap-8 pl-4 pr-4 md:pl-8 md:pr-8" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
                        {PROJECTS.map(slide => (
                            <div
                                key={slide.id}
                                className={`flex-shrink-0 w-[85vw] md:w-[60vw] lg:w-[45vw] h-80 snap-center rounded-2xl p-8 flex flex-col justify-between transition-all duration-300 group hover:bg-white/10 border hover:border-accent-cyan-400/50 relative ${themeClasses.glass} ${themeClasses.border}`}
                            >
                                <div>
                                    <p className={`font-mono text-sm ${themeClasses.textSubtle}`}>{slide.period}</p>
                                    <h3 className={`text-2xl font-bold mt-2 ${themeClasses.text}`}>{slide.company}</h3>
                                </div>
                                <div>
                                    <p className={`font-semibold ${themeClasses.textSubtle} mb-2`}>Key Projects:</p>
                                    <ul className="flex flex-wrap gap-2">
                                        {slide.projects.map(project => (
                                            <li key={project} className={`text-sm font-medium px-3 py-1 rounded-full ${themeClasses.bg} border ${themeClasses.border}`}>
                                                {project}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                                 <div className="absolute inset-0 rounded-2xl shadow-2xl shadow-accent-cyan-400/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                            </div>
                        ))}
                    </div>
                    <button
                        onClick={() => scroll('right')}
                        aria-label="Scroll right"
                        className={`absolute top-1/2 -translate-y-1/2 right-0 md:-right-4 z-20 w-12 h-12 rounded-full flex items-center justify-center hover:scale-110 transition-transform opacity-0 group-hover:opacity-100 ${themeClasses.glass} ${themeClasses.text}`}
                    >
                        <ChevronRightIcon className="w-6 h-6" />
                    </button>
                </div>
            </div>
        </section>
    );
};

export default Workshop;