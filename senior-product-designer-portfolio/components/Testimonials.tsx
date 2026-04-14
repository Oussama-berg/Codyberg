
import React, { useState, useEffect } from 'react';
import { TESTIMONIALS } from '../constants';
import { useTheme } from '../context/ThemeContext';
import StarIcon from './icons/StarIcon';

const Testimonials: React.FC = () => {
    // FIX: Destructured isHighContrast from useTheme to fix incorrect property access.
    const { themeClasses, isHighContrast } = useTheme();
    const [currentIndex, setCurrentIndex] = useState(0);
    
    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentIndex(prevIndex => (prevIndex + 1) % TESTIMONIALS.length);
        }, 5000);
        return () => clearInterval(timer);
    }, []);

    const currentTestimonial = TESTIMONIALS[currentIndex];

    return (
        <section id="testimonials" className="py-24 bg-white">
            <div className="container mx-auto px-4">
                <h2 className="text-4xl font-bold text-center mb-12 text-slate-900">What Colleagues Say</h2>
                
                <div className={`max-w-3xl mx-auto rounded-2xl p-8 md:p-12 relative overflow-hidden bg-slate-50 border border-slate-200`}>
                    <div className="flex transition-transform duration-500 ease-in-out" style={{ transform: `translateX(-${currentIndex * 100}%)` }}>
                        {TESTIMONIALS.map(testimonial => (
                            <div key={testimonial.id} className="w-full flex-shrink-0 px-2">
                                <div className="flex items-center mb-4">
                                    {[...Array(5)].map((_, i) => <StarIcon key={i} className={`w-5 h-5 ${isHighContrast ? 'text-yellow-300' : 'text-amber-400'}`} />)}
                                </div>
                                <blockquote className="text-xl md:text-2xl italic text-slate-800 mb-6">
                                    "{testimonial.quote}"
                                </blockquote>
                                <div className="flex items-center">
                                    <img src={testimonial.imageUrl} alt={testimonial.name} className="w-16 h-16 rounded-full mr-4"/>
                                    <div>
                                        <p className="font-bold text-slate-900">{testimonial.name}</p>
                                        <p className="text-slate-600">{testimonial.title}</p>
                                        <span className={`inline-block mt-1 text-xs font-mono px-2 py-1 rounded ${isHighContrast ? 'bg-yellow-300/10 text-yellow-300' : 'bg-teal-100 text-teal-800 font-semibold'}`}>{testimonial.kpi}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="flex justify-center mt-8 space-x-2">
                    {TESTIMONIALS.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => setCurrentIndex(index)}
                            className={`w-3 h-3 rounded-full transition-colors ${currentIndex === index ? 'bg-teal-400' : 'bg-slate-300 hover:bg-slate-400'}`}
                            aria-label={`Go to testimonial ${index + 1}`}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
