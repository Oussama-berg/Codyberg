import { useState, useEffect, useRef } from 'react';

export const useScrollSpy = (sectionIds: string[]) => {
    const [activeSection, setActiveSection] = useState<string | null>(null);
    const observer = useRef<IntersectionObserver | null>(null);

    useEffect(() => {
        if (observer.current) {
            observer.current.disconnect();
        }

        observer.current = new IntersectionObserver(
            (entries) => {
                // Find the entry that is intersecting and is closest to the middle of the screen
                const visibleSections = entries.filter(entry => entry.isIntersecting);
                if (visibleSections.length > 0) {
                     // The one with the largest intersection ratio is the most "active"
                    const mostVisible = visibleSections.reduce((prev, current) => 
                        (prev.intersectionRatio > current.intersectionRatio) ? prev : current
                    );
                    setActiveSection(mostVisible.target.id);
                }
            },
            { 
                rootMargin: '-40% 0px -60% 0px', // Asymmetric margin to favor sections in the upper half of the viewport
                threshold: [0, 0.25, 0.5, 0.75, 1] 
            }
        );

        const { current: currentObserver } = observer;
        sectionIds.forEach((id) => {
            const el = document.getElementById(id);
            if (el) {
                currentObserver.observe(el);
            }
        });

        return () => {
            if (currentObserver) {
                currentObserver.disconnect();
            }
        };
    }, [sectionIds.join(',')]); // Rerun if sectionIds array instance changes

    return activeSection;
};
