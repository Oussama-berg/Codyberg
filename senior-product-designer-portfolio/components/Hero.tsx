
import React, { useState, useEffect, useRef } from 'react';
import { useTypewriter } from '../hooks/useTypewriter';
import { useTheme } from '../context/ThemeContext';
import { TECH_STACK } from '../constants';
import ChevronDownIcon from './icons/ChevronDownIcon';

const useMousePosition = () => {
    const [mousePosition, setMousePosition] = useState<{x: number | null, y: number | null}>({ x: null, y: null });
  
    useEffect(() => {
      const updateMousePosition = (ev: MouseEvent) => {
        setMousePosition({ x: ev.clientX, y: ev.clientY });
      };
      window.addEventListener('mousemove', updateMousePosition);
      return () => {
        window.removeEventListener('mousemove', updateMousePosition);
      };
    }, []);
    return mousePosition;
};

const TechStackIcons: React.FC = () => {
  const [activeTooltip, setActiveTooltip] = useState<string | null>(null);
  const { themeClasses } = useTheme();
  const mousePosition = useMousePosition();

  const radius = 160;
  const iconsWithPositions = TECH_STACK.map((tool, index) => {
    const angle = (index / TECH_STACK.length) * 2 * Math.PI;
    return {
      ...tool,
      initialX: Math.cos(angle) * radius,
      initialY: Math.sin(angle) * radius,
      parallaxFactor: 0.05 + (index % 4) * 0.05,
    };
  });

  let offsetX = 0;
  let offsetY = 0;

  if (mousePosition.x !== null && mousePosition.y !== null) {
      const { innerWidth, innerHeight } = window;
      offsetX = (mousePosition.x - innerWidth / 2);
      offsetY = (mousePosition.y - innerHeight / 2);
  }

  return (
    <div className="relative mt-12 w-[340px] h-[340px] md:w-[400px] md:h-[400px]">
      {iconsWithPositions.map(tool => {
        const x = tool.initialX - offsetX * tool.parallaxFactor;
        const y = tool.initialY - offsetY * tool.parallaxFactor;

        let tooltipPositionClasses = '';
        if (tool.initialY < -radius * 0.5) { // Top icons -> tooltip below
            tooltipPositionClasses = 'top-full mt-3 left-1/2 -translate-x-1/2';
        } else if (tool.initialY > radius * 0.5) { // Bottom icons -> tooltip above
            tooltipPositionClasses = 'bottom-full mb-3 left-1/2 -translate-x-1/2';
        } else if (tool.initialX < 0) { // Left icons -> tooltip to the right
            tooltipPositionClasses = 'left-full ml-3 top-1/2 -translate-y-1/2';
        } else { // Right icons -> tooltip to the left
            tooltipPositionClasses = 'right-full mr-3 top-1/2 -translate-y-1/2';
        }

        return (
            <div 
              key={tool.id} 
              className="absolute top-1/2 left-1/2 group"
              style={{ 
                transform: `translate(-50%, -50%) translate(${x}px, ${y}px)`,
                transition: 'transform 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94)'
              }}
              onMouseEnter={() => setActiveTooltip(tool.id)}
              onMouseLeave={() => setActiveTooltip(null)}
            >
              <div className={`w-16 h-16 rounded-full flex items-center justify-center transition-all duration-300 group-hover:scale-110 ${themeClasses.glass}`}>
                <tool.Icon className={`w-8 h-8 ${themeClasses.text}`} />
              </div>
              <div 
                className={`absolute w-64 p-3 rounded-lg text-sm z-20 transition-opacity duration-300 pointer-events-none
                           ${themeClasses.glass}
                           ${tooltipPositionClasses}
                           ${activeTooltip === tool.id ? 'opacity-100' : 'opacity-0'}`}
              >
                  <h4 className="font-bold mb-1">{tool.name}</h4>
                  <p className={themeClasses.textSubtle}>{tool.description}</p>
              </div>
            </div>
        );
      })}
    </div>
  );
};


const Hero: React.FC = () => {
    const valueProp = "I turn complex business goals into accessible, revenue-driving experiences.";
    const typedValueProp = useTypewriter(valueProp, 40);
    const { themeClasses, isHighContrast } = useTheme();

    const shapeColors = [
      'bg-accent-purple-500/30', // fintech (square)
      'bg-accent-green-400/20', // commerce (circle)
      'bg-accent-cyan-400/30' // automotive (triangle)
    ];

    return (
        <section className="min-h-screen h-[1500px] flex flex-col items-center justify-center relative overflow-hidden p-4">
            <div className={`absolute inset-0 z-0 ${themeClasses.glass}`}>
                <div className="absolute inset-0 overflow-hidden">
                    {/* Morphing Shapes */}
                    <div className={`absolute top-1/4 left-1/4 w-1/5 h-1/5 ${shapeColors[2]} filter blur-3xl opacity-30 animate-morph-1`}></div>
                    <div className={`absolute bottom-1/4 right-1/4 w-1/4 h-1/4 ${shapeColors[1]} filter blur-3xl opacity-20 animate-morph-2`} style={{animationDelay: '3s'}}></div>
                    <div className={`absolute top-1/2 right-1/3 w-1/5 h-1/5 ${shapeColors[0]} filter blur-3xl opacity-20 animate-morph-3`} style={{animationDelay: '6s'}}></div>
                </div>
            </div>

            <div className="relative z-10 text-center flex flex-col items-center">
                <h1 className={`text-5xl md:text-7xl font-extold tracking-tight ${themeClasses.text} max-w-4xl`}>
                    Senior Product Designer & UX/UI Strategist
                </h1>
                <p className={`mt-6 text-lg md:text-xl ${themeClasses.primary} font-mono min-h-[56px] max-w-2xl`}>
                    {typedValueProp}
                    <span className={`inline-block w-1 h-6 ml-1 bg-accent-cyan-400 animate-pulse`} aria-hidden="true"></span>
                </p>
                <TechStackIcons />
            </div>

            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center">
                <span className={`text-sm mb-2 ${themeClasses.textSubtle}`}>Scroll Down</span>
                <div className={`w-12 h-12 rounded-full flex items-center justify-center animate-subtle-bob ${themeClasses.glass}`}>
                    <ChevronDownIcon className={`w-8 h-8 ${themeClasses.primary}`} />
                </div>
            </div>
        </section>
    );
};

export default Hero;