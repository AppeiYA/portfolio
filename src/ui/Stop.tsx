import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Reveal } from './Reveal';

interface StopProps {
  id: string;
  number: string;
  name: string;
  heading: string;
  children: ReactNode;
}

export function Stop({ id, number, name, heading, children }: StopProps) {
  const ref = useRef<HTMLLIElement>(null);
  const [active, setActive] = useState(false);

  // The marker lights up when the stop reaches the middle of the screen.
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

  return (
    <li ref={ref} id={id} className="relative scroll-mt-6 pb-12 pl-7 last:pb-0">
      <span
        aria-hidden="true"
        data-active={active}
        className="absolute left-0 top-1.5 h-5 w-5 -translate-x-1/2 rounded-full border-2 border-line bg-bg transition-[background-color,box-shadow] duration-300 data-[active=true]:bg-line data-[active=true]:ring-5 data-[active=true]:ring-line/20"
      />
      <Reveal>
        <p className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-muted">
          <span className="tabular-nums">{number} · </span>
          <span className="text-line">{name}</span>
        </p>
        <h2 className="mt-1 font-display text-2xl font-bold leading-tight tracking-tight text-ink sm:text-3xl">
          {heading}
        </h2>
        <div className="mt-4">{children}</div>
      </Reveal>
    </li>
  );
}
