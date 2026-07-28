import { useEffect } from 'react';
import { animate } from 'animejs';

export default function useScrollReveal() {
  useEffect(() => {
    const targets = document.querySelectorAll('.reveal');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const el = entry.target;
            const delay = parseInt(el.dataset.delay || '0', 10);
            setTimeout(() => {
              animate(el, {
                opacity: [0, 1],
                translateY: [30, 0],
                duration: 700,
                ease: 'outCubic',
              });
              el.classList.add('visible');
            }, delay);
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.1 }
    );

    targets.forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}
