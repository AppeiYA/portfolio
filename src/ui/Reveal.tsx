import { useEffect, useRef, useState, type ReactNode } from 'react';

// Fades and lifts its content in the first time it scrolls into view.
// With reduced motion, the content is shown at once.
export function Reveal({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const show = () => setShown(true);
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motionQuery.matches || typeof IntersectionObserver === 'undefined') {
      show();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            show();
            observer.disconnect();
          }
        }
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.08 },
    );
    observer.observe(el);

    // If the visitor turns reduced motion on later, show everything at once.
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        show();
        observer.disconnect();
      }
    };
    motionQuery.addEventListener('change', onChange);

    return () => {
      observer.disconnect();
      motionQuery.removeEventListener('change', onChange);
    };
  }, []);

  return (
    <div ref={ref} data-shown={shown} className={`reveal ${className}`}>
      {children}
    </div>
  );
}
