
import React, { useState, useEffect, useRef } from 'react';
import { useTheme } from '../context/ThemeContext';
import { USABILITY_CLINIC_DATA as data } from '../constants';
import { useCountUp } from '../hooks/useCountUp';
import DownloadIcon from './icons/DownloadIcon';
import CcIcon from './icons/CcIcon';
import ExportIcon from './icons/ExportIcon';

const KpiCard: React.FC<{ kpi: typeof data.finalKpis[0] }> = ({ kpi }) => {
    const { themeClasses } = useTheme();
    const { count, ref } = useCountUp(kpi.value, 1500);

    return (
        <div ref={ref} className="text-center">
            <p className={`text-4xl md:text-5xl font-bold ${themeClasses.primary}`}>
                {kpi.prefix}{count}{kpi.suffix}
            </p>
            <p className="text-sm mt-1 text-slate-600">{kpi.label}</p>
        </div>
    );
};

const UsabilityClinic: React.FC = () => {
    const { themeClasses } = useTheme();
    const [sliderValue, setSliderValue] = useState(50);
    const [showKpis, setShowKpis] = useState(false);
    const [activeHotspot, setActiveHotspot] = useState<number | null>(null);
    const [showAudio, setShowAudio] = useState(false);
    const audioRef = useRef<HTMLAudioElement>(null);

    useEffect(() => {
        if (sliderValue > 95) {
            const timer = setTimeout(() => setShowKpis(true), 300);
            return () => clearTimeout(timer);
        } else {
            setShowKpis(false);
        }
    }, [sliderValue]);
    
    const handleAudioToggle = () => {
        setShowAudio(prev => !prev);
        if (audioRef.current) {
            if (showAudio) {
                audioRef.current.pause();
            } else {
                audioRef.current.play().catch(e => console.error("Audio play failed:", e));
            }
        }
    }

    return (
        <section id="clinic" className="py-24 bg-white">
            <div className="container mx-auto px-4">
                <h2 className="text-4xl font-bold text-center mb-4 text-slate-900">60-Second Usability Clinic</h2>
                <p className="text-center text-lg max-w-3xl mx-auto mb-12 text-slate-600">
                    This interactive case-study proves UX chops in under a minute. Drag the slider to see how data-driven design transforms user frustration into measurable success.
                </p>

                <div className="rounded-2xl p-4 md:p-6 bg-slate-50 border border-slate-200">
                    <div className="relative aspect-video w-full overflow-hidden rounded-xl">
                        {/* Before Video */}
                        <div className="absolute inset-0 z-10">
                             <video
                                className="absolute inset-0 w-full h-full object-cover"
                                src={data.videoUrl}
                                autoPlay
                                loop
                                muted
                                playsInline
                            ></video>
                        </div>
                        
                        {/* After Figma Prototype */}
                        <div
                            className="absolute inset-0 z-20"
                            style={{ clipPath: `inset(0 0 0 ${sliderValue}%)` }}
                        >
                            <iframe
                                style={{ border: 'none' }}
                                width="100%"
                                height="100%"
                                src={data.figmaEmbedUrl}
                                allowFullScreen
                            ></iframe>
                        </div>

                        {/* Hotspots */}
                        <div className="absolute inset-0 z-30 pointer-events-none">
                            {data.hotspots.map(hotspot => (
                                <div key={hotspot.id} className="absolute" style={{ top: hotspot.position.top, left: hotspot.position.left }}>
                                    <button
                                        onMouseEnter={() => setActiveHotspot(hotspot.id)}
                                        onMouseLeave={() => setActiveHotspot(null)}
                                        onFocus={() => setActiveHotspot(hotspot.id)}
                                        onBlur={() => setActiveHotspot(null)}
                                        className="pointer-events-auto w-8 h-8 rounded-full bg-accent-rose-500/80 flex items-center justify-center text-white font-bold transition-transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-accent-rose-500 focus:ring-offset-2 focus:ring-offset-black"
                                        aria-describedby={`hotspot-tooltip-${hotspot.id}`}
                                    >
                                        {hotspot.id}
                                    </button>
                                    <div
                                        id={`hotspot-tooltip-${hotspot.id}`}
                                        role="tooltip"
                                        className={`absolute bottom-full mb-2 w-48 p-3 rounded-lg text-sm z-40 transition-opacity duration-300 bg-slate-900/80 text-white backdrop-blur-sm ${activeHotspot === hotspot.id ? 'opacity-100' : 'opacity-0'}`}
                                     >
                                        <p className="font-semibold">{hotspot.rationale}</p>
                                        <p className={`mt-1 font-mono text-xs ${themeClasses.primary}`}>{hotspot.kpi}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Slider Control */}
                        <input
                            type="range"
                            min="0"
                            max="100"
                            value={sliderValue}
                            onChange={(e) => setSliderValue(Number(e.target.value))}
                            className="absolute inset-x-0 bottom-0 z-40 w-full h-2 cursor-pointer appearance-none bg-transparent slider-thumb-white"
                            aria-label="Compare Before and After"
                        />
                    </div>
                    
                    {/* KPI Card */}
                     <div className={`relative transition-all duration-500 ease-in-out ${showKpis ? 'opacity-100 translate-y-0 mt-6' : 'opacity-0 translate-y-4 pointer-events-none h-0'}`}>
                        {showKpis && (
                             <div className="grid grid-cols-3 gap-4 rounded-xl p-6 bg-slate-100 border border-slate-200">
                                {data.finalKpis.map(kpi => <KpiCard key={kpi.label} kpi={kpi} />)}
                            </div>
                        )}
                    </div>

                    {/* Controls */}
                    <div className="mt-6 flex flex-col md:flex-row items-center justify-between gap-4">
                        <div className="flex items-center gap-4">
                             <button
                                onClick={handleAudioToggle}
                                className="flex items-center gap-2 px-4 py-2 text-sm rounded-lg font-semibold transition-colors bg-slate-200 hover:bg-slate-300/70 text-slate-700"
                            >
                                <CcIcon className="w-5 h-5" />
                                {showAudio ? 'Hide Audio Feedback' : 'Replay with Audio'}
                            </button>
                             <audio ref={audioRef} src={data.audioClipUrl} preload="auto" onEnded={() => setShowAudio(false)} />
                        </div>
                        <div className="flex items-center gap-4">
                             <a 
                                href={data.pdfUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-2 px-4 py-2 rounded-lg font-semibold transition-colors bg-slate-200 hover:bg-slate-300/70 text-slate-700"
                            >
                                <ExportIcon className="w-5 h-5" />
                                View PDF
                            </a>
                            <a 
                                href={data.pdfUrl}
                                download="Usability_Clinic_Deck.pdf"
                                className="flex items-center gap-2 px-4 py-2 rounded-lg font-semibold transition-colors bg-slate-200 hover:bg-slate-300/70 text-slate-700"
                            >
                                <DownloadIcon className="w-5 h-5" />
                                Download the Deck
                            </a>
                        </div>
                    </div>

                    {/* Transcription */}
                    <div className={`transition-all duration-300 ease-in-out overflow-hidden ${showAudio ? 'max-h-40 mt-4' : 'max-h-0'}`}>
                        <div className="p-4 rounded-lg text-sm italic bg-slate-100 border border-slate-200 text-slate-600">
                            <p>"{data.audioTranscription}"</p>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default UsabilityClinic;