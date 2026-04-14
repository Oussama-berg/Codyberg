
import React, { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { MICRO_INTERACTIONS } from '../constants';
import type { MicroInteraction } from '../types';
import ClipboardIcon from './icons/ClipboardIcon';

const InteractionCard: React.FC<{ interaction: MicroInteraction }> = ({ interaction }) => {
    const { themeClasses } = useTheme();
    const [duration, setDuration] = useState(150);
    const [copied, setCopied] = useState(false);

    const handleCopy = () => {
        navigator.clipboard.writeText(interaction.cssSnippet.trim());
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="rounded-2xl p-6 flex flex-col justify-between h-80 bg-slate-50 border border-slate-200 shadow-sm">
            <div className="flex-grow flex flex-col items-center justify-center">
                <interaction.Component duration={duration} />
            </div>
            <div className="flex-shrink-0">
                <h4 className="font-bold text-lg text-slate-800">{interaction.name}</h4>
                <div className="flex items-center justify-between mt-4">
                    <div className="flex items-center gap-2">
                        <label htmlFor={`duration-${interaction.id}`} className="text-xs text-slate-500">
                            {duration}ms
                        </label>
                        <input
                            id={`duration-${interaction.id}`}
                            type="range"
                            min="50"
                            max="1000"
                            step="50"
                            value={duration}
                            onChange={(e) => setDuration(Number(e.target.value))}
                            className="w-24 h-1 bg-slate-200 rounded-lg appearance-none cursor-pointer"
                        />
                    </div>
                    <button onClick={handleCopy} className="px-3 py-1.5 text-xs font-semibold rounded-md flex items-center gap-2 transition-colors bg-slate-200 hover:bg-slate-300 text-slate-700">
                        <ClipboardIcon className="w-3 h-3" />
                        {copied ? 'Copied!' : 'Copy CSS'}
                    </button>
                </div>
                <p className="text-xs mt-2 italic text-slate-500">{interaction.description}</p>
            </div>
        </div>
    );
};


const MicroInteractions: React.FC = () => {
    const { themeClasses } = useTheme();

    return (
        <section id="micro-interactions" className="py-24 bg-white">
            <div className="container mx-auto px-4">
                <h2 className="text-4xl font-bold text-center mb-4 text-slate-900">Micro-Interactions Playground</h2>
                <p className="text-center text-lg max-w-3xl mx-auto mb-12 text-slate-600">
                    I believe polished products are built on purposeful details. Play with these UI moments to see how motion timing, state communication, and brand personality come to life.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {MICRO_INTERACTIONS.map(interaction => (
                        <InteractionCard key={interaction.id} interaction={interaction} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default MicroInteractions;
