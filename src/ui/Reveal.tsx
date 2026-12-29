import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';

export type RevealVariant = 'float' | 'fade' | 'left' | 'right' | 'zoom';

interface RevealProps {
  children: ReactNode;
  className?: string;
  /** Motion style used for both entering and leaving the viewport. */
  variant?: RevealVariant;
  /** Stagger delay (ms) applied on enter so items cascade in one by one. */
  delay?: number;
  /** Element tag to render; use 'li' inside lists to keep markup valid. */
  as?: 'div' | 'li' | 'span';
}

// Animates on enter AND on exit: once a block drops mostly out of view it plays
// its variant backwards to hidden, so scrolling back to it animates it in again.
// With reduced motion, the content is always shown at once.
export function Reveal({ as = 'div', children, className = '', variant = 'float', delay = 0 }: RevealProps) {
  const Tag = as;
  const ref = useRef<HTMLDivElement & HTMLLIElement & HTMLSpanElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motionQuery.matches || typeof IntersectionObserver === 'undefined') {
      setShown(true);
      return;
    }

    // Observe a middle band of the viewport (margins at top and bottom) and
    // trigger at 10% of the element inside it. That way exit transitions play
    // while most of the block is still on screen, not after it has left.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setShown(entry.isIntersecting && entry.intersectionRatio >= 0.1);
        }
      },
      { threshold: [0, 0.1], rootMargin: '-8% 0px -10% 0px' },
    );
    observer.observe(el);

    // If the visitor turns reduced motion on later, show everything at once.
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setShown(true);
        observer.disconnect();
      }
    };
    motionQuery.addEventListener('change', onChange);

    return () => {
      observer.disconnect();
      motionQuery.removeEventListener('change', onChange);
    };
  }, []);

  const style = { '--reveal-delay': `${shown ? delay : 0}ms` } as CSSProperties;

  return (
    <Tag
      ref={ref}
      data-shown={shown}
      data-variant={variant}
      style={style}
      className={`reveal ${className}`}
    >
      {children}
    </Tag>
  );
}
