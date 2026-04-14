
import React, { useState, useMemo } from 'react';
import { useTheme } from '../context/ThemeContext';

const DesignSystem: React.FC = () => {
    const { themeClasses } = useTheme();
    const [code, setCode] = useState(
`{
  "label": "Get Started",
  "variant": "primary",
  "size": "large"
}`
    );
    const [isJsonValid, setIsJsonValid] = useState(true);

    const parsedProps = useMemo(() => {
        try {
            const parsed = JSON.parse(code);
            setIsJsonValid(true);
            return parsed;
        } catch (e) {
            setIsJsonValid(false);
            return { label: 'Invalid JSON', variant: 'disabled', size: 'medium' };
        }
    }, [code]);

    const buttonClasses = useMemo(() => {
        let base = 'px-6 py-3 rounded-lg font-bold transition-all';
        if (parsedProps.size === 'large') base += ' text-lg px-8 py-4';
        if (parsedProps.size === 'small') base += ' text-sm px-4 py-2';

        switch (parsedProps.variant) {
            case 'primary': return `${base} bg-teal-500 text-white hover:bg-teal-400`;
            case 'secondary': return `${base} bg-gray-600 text-white hover:bg-gray-500`;
            case 'danger': return `${base} bg-red-600 text-white hover:bg-red-500`;
            case 'disabled': return `${base} bg-gray-700 text-gray-500 cursor-not-allowed`;
            default: return `${base} bg-gray-700 text-gray-500`;
        }
    }, [parsedProps]);

    return (
        <section id="design-system" className={`py-24 ${themeClasses.bg}`}>
            <div className="container mx-auto px-4">
                <h2 className={`text-4xl font-bold text-center mb-4 ${themeClasses.text}`}>Design System in 90 Seconds</h2>
                <p className={`text-center text-lg max-w-3xl mx-auto mb-12 ${themeClasses.textSubtle}`}>
                    This simulates how I bridge the gap between design and engineering. Edit the props on the left to see the component update instantly on the right.
                </p>

                <div className={`grid md:grid-cols-2 gap-8 rounded-2xl border p-4 md:p-8 ${themeClasses.border} ${themeClasses.bgSubtle}`}>
                    {/* Code Panel */}
                    <div>
                        <h3 className={`text-xl font-semibold mb-4 ${themeClasses.text}`}>Code Panel (Live Storybook Sim)</h3>
                        <textarea
                            value={code}
                            onChange={(e) => setCode(e.target.value)}
                            className={`w-full h-64 p-4 rounded-lg bg-gray-900 text-mono text-sm border font-mono transition-all duration-200
                                ${themeClasses.border} focus:outline-none
                                ${isJsonValid
                                    ? 'focus:ring-2 focus:ring-teal-400'
                                    : 'border-accent-rose-500/50 ring-2 ring-accent-rose-500/30 focus:ring-accent-rose-500/50'
                                }`}
                            spellCheck="false"
                        />
                        {isJsonValid ? (
                           <p className={`text-xs mt-2 ${themeClasses.textSubtle}`}>Try changing "variant" to "secondary" or "size" to "small".</p>
                        ) : (
                            <p className="text-xs mt-2 text-accent-rose-500 font-medium">Invalid JSON format. Please check your syntax.</p>
                        )}
                    </div>
                    {/* Figma/Component Panel */}
                    <div className="flex flex-col">
                         <h3 className={`text-xl font-semibold mb-4 ${themeClasses.text}`}>Component Preview (Figma Sim)</h3>
                         <div className={`flex-grow flex items-center justify-center rounded-lg bg-gray-900 border ${themeClasses.border} p-4`}>
                            <div className="relative group">
                                <button className={buttonClasses}>
                                    {parsedProps.label || 'Button'}
                                </button>
                                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-max px-3 py-1.5 text-xs font-semibold text-white bg-slate-800 rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
                                    Click to see component variants.
                                </div>
                            </div>
                         </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default DesignSystem;