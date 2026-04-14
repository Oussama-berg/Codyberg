
import React, { useState, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';
import { GALLERY_PROJECTS } from '../constants';
import type { GalleryProject } from '../types';
import DownloadIcon from './icons/DownloadIcon';

// Lightbox Component
const Lightbox: React.FC<{ project: GalleryProject; onClose: () => void }> = ({ project, onClose }) => {
    const { themeClasses } = useTheme();

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                onClose();
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [onClose]);

    return (
        <div 
            className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4 backdrop-blur-xl animate-fade-in motion-reduce:animate-none"
            onClick={onClose}
            role="dialog"
            aria-modal="true"
            aria-labelledby="lightbox-title"
        >
            <div 
                className={`relative w-full max-w-6xl h-[90vh] grid grid-cols-1 md:grid-cols-3 gap-4 animate-slide-up-fade motion-reduce:animate-none`}
                onClick={e => e.stopPropagation()}
            >
                {/* Left: Media */}
                <div className="md:col-span-2 w-full h-full bg-black/20 rounded-xl overflow-hidden">
                    <img src={project.lightboxImageUrl} alt={project.title} className="w-full h-full object-cover" />
                </div>
                {/* Right: Details */}
                <div className={`md:col-span-1 w-full h-full p-6 rounded-xl overflow-y-auto ${themeClasses.glass} border ${themeClasses.border}`}>
                    <h2 id="lightbox-title" className={`text-3xl font-bold ${themeClasses.text}`}>{project.title}</h2>
                    <p className={`text-lg ${themeClasses.textSubtle}`}>{project.client}</p>
                    
                    <div className="mt-6 border-t border-white/10 pt-4">
                        <h3 className="font-semibold text-sm uppercase tracking-wider text-slate-400">Role</h3>
                        <p className={`mt-1 ${themeClasses.text}`}>{project.role}</p>
                    </div>
                     <div className="mt-4 border-t border-white/10 pt-4">
                        <h3 className="font-semibold text-sm uppercase tracking-wider text-slate-400">Key KPI Impact</h3>
                        <p className={`mt-1 ${themeClasses.text}`}>{project.kpi}</p>
                    </div>
                    <div className="mt-4 border-t border-white/10 pt-4">
                        <h3 className="font-semibold text-sm uppercase tracking-wider text-slate-400">Tech Stack</h3>
                        <div className="flex flex-wrap gap-2 mt-2">
                            {project.tech.map(t => (
                                <span key={t} className={`text-xs font-medium px-2 py-1 rounded-full ${themeClasses.bg} border ${themeClasses.border}`}>{t}</span>
                            ))}
                        </div>
                    </div>

                    <a 
                        href={project.pdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`mt-8 w-full flex items-center justify-center gap-2 px-4 py-3 rounded-lg font-semibold transition-colors bg-white/5 hover:bg-white/10 border ${themeClasses.border}`}
                    >
                        <DownloadIcon className="w-5 h-5" />
                        Download Case PDF
                    </a>
                </div>
                 <button onClick={onClose} className={`absolute top-4 right-4 ${themeClasses.textSubtle} hover:text-white z-10`}>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                </button>
            </div>
        </div>
    );
};


// Gallery Card Component
const GalleryCard: React.FC<{ project: GalleryProject; onClick: () => void }> = ({ project, onClick }) => {
    const { themeClasses } = useTheme();
    return (
        <button
            onClick={onClick}
            className={`group relative aspect-square w-full rounded-2xl overflow-hidden cursor-pointer 
                       ${themeClasses.glass} border ${themeClasses.border}
                       transition-all duration-300 motion-reduce:transition-none 
                       hover:scale-[1.03] hover:border-accent-cyan-400/50
                       focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-offset-2 focus-visible:ring-offset-deep-teal focus-visible:ring-accent-cyan-400`}
        >
            <img src={project.thumbImageUrl} alt={project.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
            <div className={`absolute inset-0 bg-gradient-to-t from-black/80 to-transparent p-4 flex flex-col justify-end`}>
                 <h3 className="font-bold text-lg text-white drop-shadow-md">{project.title}</h3>
                 <p className="text-sm text-slate-300 drop-shadow-md">{project.client}</p>
            </div>
            <div className={`absolute inset-0 rounded-2xl ring-2 ring-inset ring-accent-cyan-400/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none shadow-[0_0_24px_rgba(0,245,255,0.5)]`} />
        </button>
    );
};

// Main Gallery Wall Component
const GalleryWall: React.FC = () => {
    const { themeClasses } = useTheme();
    const [selectedProject, setSelectedProject] = useState<GalleryProject | null>(null);

    // Lock scroll when lightbox is open
    useEffect(() => {
        if (selectedProject) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'auto';
        }
        return () => { document.body.style.overflow = 'auto' };
    }, [selectedProject]);

    return (
        <section id="projects" className={`py-24 ${themeClasses.bgSubtle}`}>
            <div className="container mx-auto px-4">
                <h2 className={`text-4xl font-bold text-center mb-4 ${themeClasses.text}`}>Project Lightbox</h2>
                <p className={`text-center text-lg max-w-3xl mx-auto mb-12 ${themeClasses.textSubtle}`}>
                   A curated selection of my work. Each project is a story of a challenge, a strategy, and a measurable success. Click to explore the details.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {GALLERY_PROJECTS.map(project => (
                        <GalleryCard key={project.id} project={project} onClick={() => setSelectedProject(project)} />
                    ))}
                </div>
            </div>

            {selectedProject && <Lightbox project={selectedProject} onClose={() => setSelectedProject(null)} />}
        </section>
    );
};

export default GalleryWall;