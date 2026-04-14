import React, { useState, useRef } from 'react';
import type { TimelineEvent } from '../types';
import { TIMELINE_EVENTS } from '../constants';
import { useTheme } from '../context/ThemeContext';
import ChevronLeftIcon from './icons/ChevronLeftIcon';
import ChevronRightIcon from './icons/ChevronRightIcon';

const industryColors = (isHighContrast: boolean): Record<TimelineEvent['industry'], { bg: string, text: string, border: string }> => {
    if (isHighContrast) {
        return {
            automotive: { bg: 'bg-accent-purple-500/20', text: 'text-accent-purple-500', border: 'border-accent-purple-500' },
            commerce: { bg: 'bg-accent-green-400/20', text: 'text-accent-green-400', border: 'border-accent-green-400' },
            fintech: { bg: 'bg-accent-rose-500/20', text: 'text-accent-rose-500', border: 'border-accent-rose-500' },
        }
    }
    return {
        automotive: { bg: 'bg-accent-purple-500/10', text: 'text-accent-purple-500', border: 'border-accent-purple-500/50' },
        commerce: { bg: 'bg-accent-green-400/10', text: 'text-accent-green-400', border: 'border-accent-green-400/50' },
        fintech: { bg: 'bg-accent-rose-500/10', text: 'text-accent-rose-500', border: 'border-accent-rose-500/50' },
    };
};

const TimelineCard: React.FC<{ event: TimelineEvent; onClick: () => void; isSelected: boolean, ref: React.Ref<HTMLDivElement> }> = React.forwardRef(({ event, onClick, isSelected }, ref) => {
    const { themeClasses, isHighContrast } = useTheme();
    const colors = industryColors(isHighContrast)[event.industry];

    const selectedClasses = isSelected 
      ? 'scale-105 border-accent-cyan-400/80 bg-white/10 animate-cardGlow' 
      : `${themeClasses.border} hover:border-white/20 hover:bg-white/10`;

    return (
        <div
            ref={ref}
            className={`flex-shrink-0 w-80 h-96 snap-center transition-all duration-300 rounded-2xl cursor-pointer relative overflow-hidden p-6 flex flex-col justify-between ${themeClasses.glass} ${selectedClasses}`}
            onClick={onClick}
        >
            <div className="z-10 relative">
                <p className={`font-mono text-lg ${colors.text}`}>{event.year}</p>
                <h3 className={`text-2xl font-bold mt-2 ${themeClasses.text}`}>{event.company}</h3>
                <p className={`mt-1 ${themeClasses.textSubtle}`}>{event.title}</p>
            </div>
            <div className="z-10 relative">
                 <p className={`text-4xl font-bold ${colors.text}`}>{event.achievement}</p>
            </div>
            <div className={`absolute inset-0 ${colors.bg} opacity-80 mix-blend-color-dodge`}></div>
        </div>
    );
});

const ExpandedCard: React.FC<{ event: TimelineEvent | null; onClose: () => void }> = ({ event, onClose }) => {
    const { themeClasses, isHighContrast } = useTheme();
    if (!event) return null;
    
    const colors = industryColors(isHighContrast)[event.industry];
    
    return (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={onClose}>
            <div className={`relative w-full max-w-3xl rounded-2xl p-8 ${themeClasses.glass} border ${colors.border}`} onClick={e => e.stopPropagation()}>
                <button onClick={onClose} className={`absolute top-4 right-4 ${themeClasses.textSubtle} hover:text-white`}>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                </button>
                <p className={`font-mono text-lg ${colors.text}`}>{event.year}</p>
                <h2 className={`text-4xl font-bold mt-2 ${themeClasses.text}`}>{event.company} - {event.title}</h2>
                <p className={`mt-4 text-2xl font-semibold ${colors.text}`}>{event.achievement}</p>
                <p className={`mt-6 ${themeClasses.textSubtle} text-lg`}>{event.description}</p>
            </div>
        </div>
    );
};

const Timeline: React.FC = () => {
    const { themeClasses } = useTheme();
    const [selectedEvent, setSelectedEvent] = useState<TimelineEvent | null>(TIMELINE_EVENTS[2]);
    const [expandedEvent, setExpandedEvent] = useState<TimelineEvent | null>(null);
    const scrollContainerRef = useRef<HTMLDivElement>(null);
    const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

    const handleSelect = (event: TimelineEvent, index: number) => {
        if (selectedEvent?.year === event.year) {
            setExpandedEvent(event);
        } else {
            setSelectedEvent(event);
            const container = scrollContainerRef.current;
            const card = cardRefs.current[index];
            if (container && card) {
                const containerRect = container.getBoundingClientRect();
                const scrollLeft = card.offsetLeft - container.offsetLeft - (containerRect.width / 2) + (card.offsetWidth / 2);
                container.scrollTo({ left: scrollLeft, behavior: 'smooth' });
            }
        }
    };

    const scroll = (direction: 'left' | 'right') => {
        if (scrollContainerRef.current) {
            const cardWidth = 320; // w-80
            const gap = 32; // gap-8
            const scrollAmount = cardWidth + gap;
            scrollContainerRef.current.scrollBy({ left: direction === 'left' ? -scrollAmount : scrollAmount, behavior: 'smooth' });
        }
    };

    return (
        <section id="timeline" className={`py-24 overflow-hidden ${themeClasses.bgSubtle}`}>
            <div className="container mx-auto px-4">
                <h2 className={`text-4xl font-bold text-center mb-4 ${themeClasses.text}`}>12-Year Journey</h2>
                <p className={`text-center text-lg max-w-2xl mx-auto mb-12 ${themeClasses.textSubtle}`}>A metro map of my career, where each station marks a pivotal project and a key achievement.</p>

                <div className="relative">
                     <div className="absolute top-1/2 left-0 w-full h-px bg-white/10 -translate-y-1/2"></div>
                    <div className="relative group">
                         <button
                            onClick={() => scroll('left')}
                            aria-label="Scroll left"
                            className={`absolute top-1/2 -translate-y-1/2 left-0 md:-left-6 z-20 w-12 h-12 rounded-full flex items-center justify-center hover:scale-110 transition-transform opacity-0 group-hover:opacity-100 ${themeClasses.glass} ${themeClasses.text}`}
                        >
                            <ChevronLeftIcon className="w-6 h-6" />
                        </button>
                        <div
                            ref={scrollContainerRef}
                            className="flex overflow-x-auto snap-x snap-mandatory py-10 gap-8" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
                            {TIMELINE_EVENTS.map((event, index) => (
                                <TimelineCard 
                                    key={event.year}
                                    ref={el => { cardRefs.current[index] = el; }}
                                    event={event} 
                                    isSelected={selectedEvent?.year === event.year}
                                    onClick={() => handleSelect(event, index)} 
                                />
                            ))}
                        </div>
                        <button
                            onClick={() => scroll('right')}
                            aria-label="Scroll right"
                            className={`absolute top-1/2 -translate-y-1/2 right-0 md:-right-6 z-20 w-12 h-12 rounded-full flex items-center justify-center hover:scale-110 transition-transform opacity-0 group-hover:opacity-100 ${themeClasses.glass} ${themeClasses.text}`}
                        >
                            <ChevronRightIcon className="w-6 h-6" />
                        </button>
                    </div>
                </div>
            </div>
            <ExpandedCard event={expandedEvent} onClose={() => setExpandedEvent(null)} />
        </section>
    );
};

export default Timeline;