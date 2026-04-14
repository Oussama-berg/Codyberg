import React from 'react';
import { useTheme } from '../context/ThemeContext';

const StickyCTA: React.FC = () => {
    const { isHighContrast } = useTheme();
    return (
        <div className="fixed bottom-4 right-4 z-40">
            <a 
              href="#" 
              className={`px-6 py-3 rounded-full shadow-lg transition-transform hover:scale-105 ${isHighContrast ? 'bg-accent-cyan-400 text-black' : 'bg-accent-purple-500 text-white'} font-bold shadow-accent-purple-500/30`}
            >
              Download 1-pager ROI snapshot
            </a>
        </div>
    )
}

export default StickyCTA;
