
import React from 'react';
import { useTheme } from '../context/ThemeContext';

const Footer: React.FC = () => {
    const { themeClasses, isHighContrast } = useTheme();

    return (
        <footer id="contact" className={`py-24 ${themeClasses.bgSubtle} relative overflow-hidden`}>
            {/* Animated Gradient Background */}
            <div className="absolute inset-0 z-0 bg-gradient-to-br from-accent-purple-500/20 via-accent-cyan-400/10 to-accent-purple-500/20 [background-size:200%_200%] animate-background-pan"></div>
            
            <div className="container mx-auto px-4 relative z-10 text-center">
                <h2 className={`text-4xl font-bold mb-4 ${themeClasses.text}`}>Let's Build Something Great</h2>
                <p className={`text-lg max-w-2xl mx-auto mb-12 ${themeClasses.textSubtle}`}>
                    I'm currently available for new projects and collaborations. Let's connect and discuss how I can help your team achieve its goals.
                </p>

                <div className="flex flex-col md:flex-row justify-center items-center gap-6">
                    <a 
                        href="#" 
                        className={`w-full md:w-auto text-center px-8 py-4 rounded-lg font-bold transition-all hover:scale-105 
                                   ${isHighContrast 
                                     ? 'bg-black text-white border-2 border-accent-cyan-400 hover:bg-accent-cyan-400 hover:text-black' 
                                     : `bg-accent-purple-500 text-white hover:brightness-110 ${themeClasses.glass}`}`}
                    >
                        Book a 30-min Strategy Call
                    </a>
                     <a 
                        href="#" 
                        className={`w-full md:w-auto text-center px-8 py-4 rounded-lg font-bold transition-all hover:scale-105 ${themeClasses.glass} ${themeClasses.text} hover:bg-white/20`}
                     >
                        Read my 7-day UX Teardown
                    </a>
                </div>

                <div className={`mt-20 pt-8 border-t ${themeClasses.border} ${themeClasses.textSubtle} text-sm`}>
                    <p>&copy; {new Date().getFullYear()} Oussama Bergaoui. All rights reserved.</p>
                    <p>Designed and Coded with Passion.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
