import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Reveal, type RevealVariant } from './Reveal';

export type ChapterSide = 'left' | 'right';

interface ChapterProps {
  id: string;
  number: string;
  label: string;
  heading: string;
  /** Side of the centre line on desktop (1024px and up). Phones always use the left line. */
  side: ChapterSide;
  /** Motion style for the chapter heading. Body items animate individually. */
  variant?: RevealVariant;
  /** Small label next to the heading, for example an "In progress" badge. */
  aside?: ReactNode;
  children: ReactNode;
}

// A chapter that sits on the request line. Desktop: centre line, alternating side.
// Phones: left line. Each chapter brings its own body layout and item reveals.
export function Chapter({ id, number, label, heading, side, variant = 'float', aside, children }: ChapterProps) {
  const left = side === 'left';
  const headingColumn = left
    ? 'lg:col-start-1 lg:row-start-1 lg:text-right lg:pr-2'
    : 'lg:col-start-2 lg:row-start-1 lg:pl-2';
  const bodyColumn = left
    ? 'mt-5 lg:col-start-1 lg:row-start-2 lg:mt-6 lg:pr-2'
    : 'mt-5 lg:col-start-2 lg:row-start-2 lg:mt-6 lg:pl-2';

  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(false);

  // A section is active while it crosses the middle of the screen.
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const rect = el.getBoundingClientRect();
      const probe = window.innerHeight / 2;
      setActive(rect.top <= probe && rect.bottom > probe);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id={id}
      data-active={active}
      className="relative scroll-mt-16 py-14 lg:py-20"
    >
      <span aria-hidden="true" className="chapter-line" />
      <span aria-hidden="true" className="chapter-node" />
      <div className="mx-auto w-full max-w-6xl pl-12 pr-5 lg:grid lg:grid-cols-2 lg:gap-x-24 lg:px-10">
        <Reveal variant={variant} className={headingColumn}>
          <div className="relative">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-line">
              <span>{number}</span>
              <span> / {label}</span>
            </p>
            <div className="mt-2 flex flex-wrap items-center gap-3 lg:justify-start">
              <h2 className="font-display text-2xl font-bold leading-tight tracking-tight text-ink sm:text-3xl">
                {heading}
              </h2>
              {aside}
            </div>
            <span
              aria-hidden="true"
              className={`absolute top-2 hidden h-px w-12 bg-line lg:block ${
                left ? '-right-12' : '-left-12'
              }`}
            />
          </div>
        </Reveal>
        <div className={bodyColumn}>{children}</div>
      </div>
    </section>
  );
}
