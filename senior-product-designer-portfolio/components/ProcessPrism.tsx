import React, { useState, useEffect, useRef } from 'react';
import { PROCESS_STEPS } from '../constants';
import { useTheme } from '../context/ThemeContext';
import type { ProcessStep } from '../types';

const ProcessModal: React.FC<{ step: ProcessStep | null; onClose: () => void }> = ({ step, onClose }) => {
    const { themeClasses } = useTheme();
    if (!step) return null;

    return (
        <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4" onClick={onClose}>
            <div className={`relative w-full max-w-3xl rounded-2xl p-8 border ${themeClasses.border} ${themeClasses.bgSubtle}`} onClick={e => e.stopPropagation()}>
                <button onClick={onClose} className={`absolute top-4 right-4 ${themeClasses.textSubtle} hover:text-white`}>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                </button>
                <h3 className={`text-3xl font-bold mb-4 ${themeClasses.primary}`}>{step.name}</h3>
                <p className={`text-lg mb-6 ${themeClasses.textSubtle}`}>{step.description}</p>
                <div className={`aspect-video ${themeClasses.bg} rounded-lg flex items-center justify-center`}>
                    <p className={themeClasses.textSubtle}>[Mini case-study video placeholder]</p>
                </div>
            </div>
        </div>
    );
};


const ProcessPrism: React.FC = () => {
    const { themeClasses, isHighContrast } = useTheme();
    const [selectedStep, setSelectedStep] = useState<ProcessStep | null>(null);
    const [activeIndex, setActiveIndex] = useState(0); // For auto-cycling and keyboard nav
    const [isInteracting, setIsInteracting] = useState(false); // To pause auto-cycle on user interaction
    const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);
    const sectionRef = useRef<HTMLElement>(null);

    // Pause auto-cycling when the modal is open
    useEffect(() => {
        if (selectedStep) {
            setIsInteracting(true);
        }
    }, [selectedStep]);

    // Auto-cycling effect
    useEffect(() => {
        if (isInteracting) {
            // If user interacts, set a timer to resume auto-cycling after 5 seconds of inactivity
            const timeoutId = setTimeout(() => setIsInteracting(false), 5000); 
            return () => clearTimeout(timeoutId);
        }

        const intervalId = setInterval(() => {
            setActiveIndex(prevIndex => (prevIndex + 1) % PROCESS_STEPS.length);
        }, 3000); // Change card every 3 seconds

        return () => clearInterval(intervalId);
    }, [isInteracting]);

    // Keyboard navigation
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
                e.preventDefault();
                setIsInteracting(true);

                const newIndex = e.key === 'ArrowRight'
                    ? (activeIndex + 1) % PROCESS_STEPS.length
                    : (activeIndex - 1 + PROCESS_STEPS.length) % PROCESS_STEPS.length;
                
                setActiveIndex(newIndex);
                cardRefs.current[newIndex]?.focus();
            }
        };

        const sectionEl = sectionRef.current;
        // The event listener is attached to the section itself to scope keyboard navigation
        sectionEl?.addEventListener('keydown', handleKeyDown);

        return () => {
            sectionEl?.removeEventListener('keydown', handleKeyDown);
        };
    }, [activeIndex]);

    const cardColors = isHighContrast
        ? ['border-teal-400', 'border-cyan-400', 'border-sky-400', 'border-indigo-400', 'border-purple-400', 'border-pink-400']
        : ['border-teal-500', 'border-cyan-500', 'border-sky-500', 'border-indigo-500', 'border-purple-500', 'border-pink-500'];

    return (
        <section ref={sectionRef} id="process" className={`py-24 ${themeClasses.bgSubtle}`} aria-labelledby="process-heading">
            <div className="container mx-auto px-4">
                <h2 id="process-heading" className={`text-4xl font-bold text-center mb-4 ${themeClasses.text}`}>Process</h2>
                <p className={`text-center text-lg max-w-2xl mx-auto mb-16 ${themeClasses.textSubtle}`}>
                   My 6-stage design process. Hover a card to learn more. Click to dive into a case study.
                </p>

                <div 
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                    onMouseEnter={() => setIsInteracting(true)}
                >
                    {PROCESS_STEPS.map((step, index) => (
                        <button
                            key={step.id}
                            // FIX: Corrected the ref callback's return type. An implicit return from the arrow function
                            // was causing a type error. Wrapping the assignment in a block ensures it returns void.
                            ref={el => { cardRefs.current[index] = el; }}
                            onClick={() => setSelectedStep(step)}
                            onFocus={() => {
                                setIsInteracting(true);
                                setActiveIndex(index);
                            }}
                            className={`group relative h-48 p-6 text-left rounded-2xl border-2 transition-all duration-300 ease-in-out focus:outline-none focus:ring-4 ${themeClasses.glass}
                                ${activeIndex === index 
                                    ? `scale-105 shadow-2xl ${cardColors[index]} ring-2 ${cardColors[index]}/50` 
                                    : `${themeClasses.border} hover:scale-105 hover:shadow-2xl hover:${cardColors[index]}`
                                }`}
                            aria-labelledby={`step-name-${step.id}`}
                        >
                            <div className="transition-opacity duration-300 group-hover:opacity-0 group-focus:opacity-0">
                                <h3 id={`step-name-${step.id}`} className={`text-3xl font-bold ${themeClasses.text}`}>{step.name}</h3>
                            </div>
                            <div className="absolute inset-0 p-6 flex items-center justify-center opacity-0 group-hover:opacity-100 group-focus:opacity-100 transition-opacity duration-300 bg-black/60 rounded-xl">
                                <p className="text-white text-center text-sm">{step.description}</p>
                            </div>
                        </button>
                    ))}
                </div>
            </div>
            <ProcessModal step={selectedStep} onClose={() => setSelectedStep(null)} />
        </section>
    );
};

export default ProcessPrism;