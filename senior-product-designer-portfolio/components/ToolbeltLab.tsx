
import React, { useState, useRef } from 'react';
import { useTheme } from '../context/ThemeContext';
import { LAYER_STACK_FRAMES } from '../constants';
import type { LayerStackFrame } from '../types';
import ExportIcon from './icons/ExportIcon';

type ToolbeltView = 'figma' | 'adobe' | 'jira';

const FigmaView: React.FC = () => {
    const { themeClasses } = useTheme();
    const [showTokens, setShowTokens] = useState(false);
    const designTokens = `{
  "color": {
    "primary": "#7F3DFF",
    "secondary": "#00F5FF",
    "background": "#0B2B2B"
  },
  "spacing": {
    "small": "8px",
    "medium": "16px",
    "large": "32px"
  }
}`;

    return (
        <div>
            <div className={`aspect-video w-full rounded-xl overflow-hidden border ${themeClasses.border}`}>
                 <iframe
                    style={{ border: 'none' }}
                    width="100%"
                    height="100%"
                    src="https://www.figma.com/embed?embed_host=share&url=https%3A%2F%2Fwww.figma.com%2Ffile%2FLKQ4iL8qj26Tf14s5p3A5f%2F-Design-System-Starter-Kit%3Ftype%3Ddesign%26node-id%3D0%253A1%26mode%3Ddesign%26t%3DR5PAn4cFyWzYJc2j-1"
                    allowFullScreen
                ></iframe>
            </div>
            <div className="mt-6 flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
                <p className={`${themeClasses.textSubtle} max-w-2xl text-sm`}>
                    This live embed shows how I maintain a single source of truth for design tokens, ensuring consistency across multiple projects and teams.
                </p>
                <button 
                    onClick={() => setShowTokens(!showTokens)}
                    className={`flex-shrink-0 flex items-center gap-2 px-4 py-2 rounded-lg font-semibold transition-colors ${themeClasses.glass} hover:bg-white/20`}
                >
                    <ExportIcon className="w-4 h-4" />
                    {showTokens ? 'Hide Tokens' : 'Export Tokens (JSON)'}
                </button>
            </div>
            {showTokens && (
                <div className="mt-4">
                    <pre className={`p-4 rounded-lg text-xs overflow-x-auto ${themeClasses.bgSubtle} border ${themeClasses.border}`}>
                        <code>
                            {designTokens}
                        </code>
                    </pre>
                </div>
            )}
        </div>
    );
};


const AdobeView: React.FC = () => {
    const { themeClasses } = useTheme();

    return (
        <div className="w-full">
            <p className={`text-center text-sm ${themeClasses.textSubtle} mb-8 px-4`}>
                Scroll down to see the asset pipeline unfold. Each layer represents a step in the creative process, from raw photo to final animation.
            </p>
            <div className="relative h-[400vh] mt-8">
                {LAYER_STACK_FRAMES.map((frame) => (
                    <div key={frame.id} className="sticky top-[15vh] h-[70vh] py-4">
                        <div className={`w-full max-w-5xl mx-auto h-full rounded-2xl ${themeClasses.glass} border ${themeClasses.border} flex flex-col md:flex-row items-center gap-6 md:gap-8 p-6 md:p-8 overflow-hidden`}>
                            <div className="w-full md:w-1/2 h-48 md:h-full rounded-lg overflow-hidden flex-shrink-0 bg-black/20">
                                <img src={frame.imageUrl} alt={frame.tool} className="w-full h-full object-cover" />
                            </div>
                            <div className="w-full md:w-1/2">
                                <span className={`font-mono text-sm ${themeClasses.primary}`}>Step {frame.step}</span>
                                <h3 className="text-2xl md:text-3xl font-bold mt-2">{frame.tool}</h3>
                                <p className={`mt-4 ${themeClasses.textSubtle}`}>{frame.description}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

const JiraView: React.FC = () => {
    const { themeClasses } = useTheme();
    return (
        <div className={`p-6 rounded-2xl border ${themeClasses.border} ${themeClasses.bgSubtle}`}>
            <h3 className={`text-xl font-bold mb-4 ${themeClasses.text}`}>Ticket Hygiene & Documentation Depth</h3>
            <p className={`text-sm mb-6 ${themeClasses.textSubtle}`}>
                Clear, concise, and actionable documentation is key to a smooth design-to-dev handoff. Here's a glimpse into my process.
            </p>
            <div className="grid md:grid-cols-2 gap-6">
                {/* Jira Ticket */}
                <div className={`p-4 rounded-lg ${themeClasses.glass}`}>
                    <p className="text-xs font-mono text-blue-400">PROD-123</p>
                    <h4 className="font-semibold mt-1">Implement New User Onboarding Flow</h4>
                    <div className="flex items-center gap-2 mt-2">
                        <span className="px-2 py-0.5 text-xs rounded bg-green-500/20 text-green-300">Done</span>
                        <span className="px-2 py-0.5 text-xs rounded bg-purple-500/20 text-purple-300">UI/UX</span>
                    </div>
                    <p className="text-xs mt-3 text-slate-400">**User Story:** As a new user, I want a guided tour of the main features so that I can understand the product's value quickly.</p>
                </div>
                {/* Confluence Page */}
                <div className={`p-4 rounded-lg ${themeClasses.glass}`}>
                    <h4 className="font-semibold">Onboarding Flow: Design Spec</h4>
                    <p className="text-xs mt-3 text-slate-400">This document outlines the design specifications, user flows, and accessibility considerations for the new onboarding experience...</p>
                    <a href="#" className="text-xs text-blue-400 mt-2 block">View full Confluence doc →</a>
                </div>
            </div>
        </div>
    );
}


const ToolbeltLab: React.FC = () => {
    const { themeClasses } = useTheme();
    const [activeView, setActiveView] = useState<ToolbeltView>('figma');

    const renderView = () => {
        switch (activeView) {
            case 'figma': return <FigmaView />;
            case 'adobe': return <AdobeView />;
            case 'jira': return <JiraView />;
            default: return null;
        }
    };

    const TabButton: React.FC<{ view: ToolbeltView; label: string }> = ({ view, label }) => (
        <button
            onClick={() => setActiveView(view)}
            className={`px-4 py-2 rounded-full text-sm transition-colors
                ${activeView === view
                    ? `bg-white text-deep-teal font-bold`
                    : `${themeClasses.textSubtle} hover:${themeClasses.text} font-medium`
                }`}
        >
            {label}
        </button>
    );

    return (
        <section id="toolbelt" className={`py-24 ${themeClasses.bg}`}>
            <div className="container mx-auto px-4">
                <h2 className={`text-4xl font-bold text-center mb-4 ${themeClasses.text}`}>Live Toolbelt Lab</h2>
                <p className={`text-center text-lg max-w-3xl mx-auto mb-12 ${themeClasses.textSubtle}`}>
                    An interactive demo of my software stack. This is more than a list of logos—it's a live look at how I build, document, and ship products.
                </p>

                <div className={`rounded-2xl p-4 md:p-6 ${themeClasses.glass} border ${themeClasses.border}`}>
                    <div className={`p-1.5 rounded-full flex items-center justify-center gap-2 mb-6 max-w-sm mx-auto ${themeClasses.bgSubtle}`}>
                        <TabButton view="figma" label="Figma" />
                        <TabButton view="adobe" label="Adobe Cloud" />
                        <TabButton view="jira" label="Jira & Confluence" />
                    </div>
                    <div>
                        {renderView()}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ToolbeltLab;