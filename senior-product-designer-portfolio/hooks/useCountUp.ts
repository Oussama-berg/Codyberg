
import { useState, useEffect, useRef } from 'react';

export const useCountUp = (endValue: number, duration: number = 2000) => {
  const [count, setCount] = useState(0);
  // FIX: Changed ref type from HTMLSpanElement to HTMLDivElement to match the element it's attached to in UsabilityClinic.tsx.
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frameId: number;
    const startTime = Date.now();
    
    const animate = () => {
      const currentTime = Date.now();
      const progress = Math.min(1, (currentTime - startTime) / duration);
      const currentCount = Math.floor(progress * endValue);
      setCount(currentCount);

      if (progress < 1) {
        frameId = requestAnimationFrame(animate);
      }
    };
    
    // Trigger animation only when the element is in view
    const observer = new IntersectionObserver(
        (entries) => {
            if (entries[0].isIntersecting) {
                requestAnimationFrame(animate);
                observer.disconnect();
            }
        },
        { threshold: 0.1 }
    );

    if (ref.current) {
        observer.observe(ref.current);
    }
    
    return () => {
      cancelAnimationFrame(frameId);
      observer.disconnect();
    };
  }, [endValue, duration]);
  
  return { count, ref };
};