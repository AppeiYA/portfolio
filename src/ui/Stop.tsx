import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Reveal } from './Reveal';

export type StopSide = 'left' | 'right';

interface StopProps {
  id: string;
  number: string;
  /** Short stop name next to the number. Leave it out to show only the number. */
  name?: string;
  heading: string;
  /** Side of the centre line on desktop (1024px and up). */
  side: StopSide;
  /** Let the body span both desktop columns, for example the project cards. */
  wide?: boolean;
  children: ReactNode;
}

// Small node on the journey line. Phones: on the left line. Desktop: on the centre line.
export function StopNode({
  active = false,
  className = '',
}: {
  active?: boolean;
  className?: string;
}) {
  return (
    <span
      aria-hidden="true"
      data-active={active}
      className={`absolute left-0 top-4 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-line bg-bg transition-[background-color,box-shadow] duration-300 data-[active=true]:bg-line data-[active=true]:ring-5 data-[active=true]:ring-line/20 lg:left-1/2 ${className}`}
    />
  );
}

// Short connector from the centre line to the content. Desktop only.
export function StopConnector({ side, className = '' }: { side: StopSide; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`absolute top-[15px] hidden h-0.5 w-10 bg-line/60 lg:block ${
        side === 'left' ? 'right-1/2' : 'left-1/2'
      } ${className}`}
    />
  );
}

export function Stop({ id, number, name, heading, side, wide = false, children }: StopProps) {
  const ref = useRef<HTMLLIElement>(null);
  const [active, setActive] = useState(false);

  // The node lights up when the stop reaches the middle of the screen.
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[entries.length - 1];
        if (entry) setActive(entry.isIntersecting);
      },
      { rootMargin: '-46% 0px -46% 0px' },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const headColumn =
    side === 'left' ? 'lg:col-start-1 lg:row-start-1 lg:text-right' : 'lg:col-start-2 lg:row-start-1';
  const bodyColumn = wide
    ? 'lg:col-span-2 lg:row-start-2'
    : side === 'left'
      ? 'lg:col-start-1 lg:row-start-2'
      : 'lg:col-start-2 lg:row-start-2';

  return (
    <li
      ref={ref}
      id={id}
      className="relative scroll-mt-6 pb-14 pl-7 last:pb-0 lg:grid lg:grid-cols-2 lg:gap-x-20 lg:pb-20 lg:pl-0"
    >
      <StopNode active={active} />
      <StopConnector side={side} />
      <Reveal className={headColumn}>
        <p className="font-display text-sm font-semibold uppercase tracking-[0.14em] text-muted">
          <span className="tabular-nums">{number}</span>
          {name && (
            <>
              <span className="tabular-nums"> · </span>
              <span className="text-line">{name}</span>
            </>
          )}
        </p>
        <h2 className="mt-1 font-display text-2xl font-bold leading-tight tracking-tight text-ink sm:text-3xl">
          {heading}
        </h2>
      </Reveal>
      <div className={`mt-4 lg:mt-6 ${bodyColumn}`}>
        <Reveal>{children}</Reveal>
      </div>
    </li>
  );
}
