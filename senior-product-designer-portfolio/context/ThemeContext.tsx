import React, { createContext, useState, useContext, useMemo } from 'react';

interface ChartColors {
  engagement: string;
  a11y: string;
  nps: string;
}
interface ThemeContextType {
  isHighContrast: boolean;
  toggleHighContrast: () => void;
  themeClasses: {
    bg: string;
    bgSubtle: string;
    text: string;
    textSubtle: string;
    primary: string;
    border: string;
    glass: string;
  };
  chartColors: ChartColors;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isHighContrast, setIsHighContrast] = useState(false);

  const toggleHighContrast = () => {
    setIsHighContrast(prev => !prev);
  };

  const themeConfig = useMemo(() => {
    const base = {
      text: 'text-slate-200',
      textSubtle: 'text-slate-400',
      border: 'border-white/10',
    };

    if (isHighContrast) {
      return {
        themeClasses: {
          ...base,
          bg: 'bg-black',
          bgSubtle: 'bg-slate-950',
          primary: 'text-accent-cyan-400',
          glass: 'backdrop-blur-md bg-black/50 border border-white/20 shadow-lg',
        },
        chartColors: {
            engagement: '#00F5FF', // cyan
            a11y: '#B9FF66', // green
            nps: '#FF006E' // pink
        }
      };
    }
    
    return {
      themeClasses: {
        ...base,
        bg: 'bg-deep-teal',
        bgSubtle: 'bg-black/20',
        primary: 'text-accent-purple-500',
        glass: 'backdrop-blur-md bg-white/5 border border-white/10 shadow-lg',
      },
      chartColors: {
        engagement: '#7F3DFF', // purple
        a11y: '#B9FF66', // green
        nps: '#00F5FF' // cyan
      }
    };
  }, [isHighContrast]);
  
  const value = { isHighContrast, toggleHighContrast, ...themeConfig };

  return (
    <ThemeContext.Provider value={value}>
      <div className={`${value.themeClasses.bg} ${value.themeClasses.text} font-sans transition-colors duration-300`}>
        {children}
      </div>
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};