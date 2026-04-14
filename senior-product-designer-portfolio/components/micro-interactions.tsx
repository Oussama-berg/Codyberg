
import React, { useState } from 'react';
import { useTheme } from '../context/ThemeContext';

interface AnimatedComponentProps {
  duration: number;
}

export const AnimatedButton: React.FC<AnimatedComponentProps> = ({ duration }) => {
  return (
    <button
      className="px-6 py-3 rounded-lg font-bold text-white bg-gradient-to-r from-accent-purple-500 to-accent-cyan-400/80 transition-all hover:scale-105 hover:shadow-lg hover:shadow-accent-cyan-400/30"
      style={{ transitionDuration: `${duration}ms` }}
    >
      Hover Me
    </button>
  );
};

export const AnimatedToggle: React.FC<AnimatedComponentProps> = ({ duration }) => {
  const [checked, setChecked] = useState(false);
  return (
    <label htmlFor="animated-toggle" className="cursor-pointer">
      <input id="animated-toggle" type="checkbox" className="hidden" checked={checked} onChange={() => setChecked(!checked)} />
      <div
        className={`w-14 h-8 rounded-full p-1 flex items-center transition-colors ${checked ? 'bg-accent-green-400' : 'bg-slate-200'}`}
        style={{ transitionDuration: `${duration}ms` }}
      >
        <div
          className="w-6 h-6 bg-white rounded-full shadow-md transition-transform"
          style={{ transitionDuration: `${duration}ms`, transform: checked ? 'translateX(24px)' : 'translateX(0)' }}
        />
      </div>
    </label>
  );
};

export const AnimatedSlider: React.FC<AnimatedComponentProps> = ({ duration }) => {
    return (
      <input
        type="range"
        min="0"
        max="100"
        defaultValue="50"
        className="w-48 h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer slider-thumb"
        style={{ '--duration': `${duration}ms` } as React.CSSProperties}
      />
    );
  };

export const AnimatedChip: React.FC<AnimatedComponentProps> = ({ duration }) => {
  const { themeClasses } = useTheme();
  const [selected, setSelected] = useState(false);
  return (
    <button
      onClick={() => setSelected(!selected)}
      className={`px-4 py-2 text-sm font-semibold rounded-full flex items-center gap-2 border border-slate-300 transition-all text-slate-700`}
      style={{
        transitionDuration: `${duration}ms`,
        backgroundColor: selected ? '#B9FF66' : 'transparent',
        color: selected ? '#0B2B2B' : 'inherit',
      }}
    >
        {selected && <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>}
        Filter
    </button>
  );
};

export const AnimatedLoader: React.FC<AnimatedComponentProps> = ({ duration }) => {
    return (
      <div className="flex gap-2">
        <div className="w-3 h-3 bg-accent-cyan-400 rounded-full animate-pulse" style={{ animationDuration: `${duration * 4}ms`, animationDelay: '0ms' }}></div>
        <div className="w-3 h-3 bg-accent-cyan-400 rounded-full animate-pulse" style={{ animationDuration: `${duration * 4}ms`, animationDelay: `${duration}ms` }}></div>
        <div className="w-3 h-3 bg-accent-cyan-400 rounded-full animate-pulse" style={{ animationDuration: `${duration * 4}ms`, animationDelay: `${duration * 2}ms` }}></div>
      </div>
    );
};

export const AnimatedTooltip: React.FC<AnimatedComponentProps> = ({ duration }) => {
    const { themeClasses } = useTheme();
    return (
        <div className="relative group flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <div 
                className={`absolute bottom-full mb-2 w-48 p-2 rounded-md text-center text-sm bg-slate-800 text-white border border-slate-700 opacity-0 group-hover:opacity-100 transition-all pointer-events-none origin-bottom`}
                style={{ transitionDuration: `${duration}ms`, transform: 'scale(0.9)', transformOrigin: 'bottom center' }}
            >
                This is a helpful tooltip.
            </div>
        </div>
    );
};

export const AnimatedAccordion: React.FC<AnimatedComponentProps> = ({ duration }) => {
    const { themeClasses } = useTheme();
    const [isOpen, setIsOpen] = useState(false);
    return (
        <div className="w-full max-w-xs text-slate-800">
            <button onClick={() => setIsOpen(!isOpen)} className={`w-full flex justify-between items-center p-3 rounded-t-lg bg-slate-100 border-b border-slate-200`}>
                <span>Details</span>
                <svg 
                    xmlns="http://www.w3.org/2000/svg" 
                    className="h-5 w-5 transition-transform" 
                    style={{ transitionDuration: `${duration}ms`, transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}
                    viewBox="0 0 20 20" 
                    fill="currentColor"
                >
                    <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
            </button>
            <div 
                className="overflow-hidden transition-[grid-template-rows] duration-300" 
                style={{ display: 'grid', gridTemplateRows: isOpen ? '1fr' : '0fr', transitionDuration: `${duration}ms`}}
            >
                <div className={`min-h-0 p-3 text-sm rounded-b-lg bg-slate-100 text-slate-600`}>
                    This content appears smoothly.
                </div>
            </div>
        </div>
    );
};

export const AnimatedInput: React.FC<AnimatedComponentProps> = ({ duration }) => {
    const { themeClasses } = useTheme();
    return (
        <div className="relative w-48">
            <input 
                id="animated-input"
                type="text"
                placeholder=" "
                className={`w-full pt-4 pb-1 bg-transparent border-b-2 border-slate-300 focus:outline-none focus:border-accent-cyan-400 peer`}
            />
            <label 
                htmlFor="animated-input"
                className={`absolute left-0 top-4 text-slate-500 transition-all pointer-events-none peer-focus:top-0 peer-focus:text-xs peer-focus:text-accent-cyan-400 peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:text-accent-cyan-400`}
                style={{ transitionDuration: `${duration}ms` }}
            >
                Your Name
            </label>
        </div>
    );
};
