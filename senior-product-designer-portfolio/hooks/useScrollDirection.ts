import { useState, useEffect, useRef } from 'react';

export const useScrollDirection = () => {
    const [scrollDirection, setScrollDirection] = useState<'up' | 'down' | null>(null);
    const [isFast, setIsFast] = useState(false);
    const lastScrollY = useRef(window.scrollY);
    const lastScrollTime = useRef(performance.now());
    const scrollTimeout = useRef<number | null>(null);

    useEffect(() => {
        const handleScroll = () => {
            const currentScrollY = window.scrollY;
            const currentTime = performance.now();
            
            if (currentScrollY > lastScrollY.current) {
                setScrollDirection('down');
            } else if (currentScrollY < lastScrollY.current) {
                setScrollDirection('up');
            }

            const distance = Math.abs(currentScrollY - lastScrollY.current);
            const timeDiff = currentTime - lastScrollTime.current;

            if (timeDiff > 10) { // Avoid division by zero or tiny numbers
                const speed = distance / timeDiff;
                setIsFast(speed > 1.8); // Threshold for "fast" scroll in pixels/ms
            }

            lastScrollY.current = currentScrollY;
            lastScrollTime.current = currentTime;

            // Reset isFast after a short period of inactivity
            if (scrollTimeout.current) {
                clearTimeout(scrollTimeout.current);
            }
            scrollTimeout.current = window.setTimeout(() => {
                setIsFast(false);
            }, 150);
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => {
            window.removeEventListener('scroll', handleScroll);
            if (scrollTimeout.current) {
                clearTimeout(scrollTimeout.current);
            }
        };
    }, []);

    return { scrollDirection, isFast };
};
