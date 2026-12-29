import { useCallback, useEffect, useRef, useState, type FocusEvent, type ReactNode } from 'react';
import { Reveal, type RevealVariant } from './Reveal';

export interface RailItem {
  key: string;
  label: string;
  node: ReactNode;
}

interface RailProps {
  id: string;
  number: string;
  label: string;
  heading: string;
  note?: string;
  headingVariant?: RevealVariant;
  cardVariant?: RevealVariant;
  items: RailItem[];
}

// Full-width horizontal chapter.
// Desktop (1024px and up): the section pins and normal page scroll moves it sideways.
// Phones: a swipeable rail with a hint and a position indicator.
// Keyboard focus and links inside cards move the rail natively.
// With reduced motion the rail does not pin and the cards stack vertically.
export function Rail({
  id,
  number,
  label,
  heading,
  note,
  headingVariant = 'float',
  cardVariant = 'float',
  items,
}: RailProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const wrap = wrapRef.current;
    const track = trackRef.current;
    if (!wrap || !track) return;

    const desktop = window.matchMedia('(min-width: 1024px)');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let raf = 0;

    const syncIndex = () => {
      const cards = track.querySelectorAll<HTMLElement>('[data-rail-card]');
      const max = track.scrollWidth - track.clientWidth;
      // At the far end, report the last card even when more than one is in view.
      if (max > 0 && track.scrollLeft >= max - 2) {
        setIndex(cards.length - 1);
        return;
      }
      let best = 0;
      let bestDistance = Number.POSITIVE_INFINITY;
      cards.forEach((card, i) => {
        const distance = Math.abs(card.offsetLeft - track.scrollLeft);
        if (distance < bestDistance) {
          bestDistance = distance;
          best = i;
        }
      });
      setIndex(best);
    };

    // Page scroll drives the rail only while pinned. Track scroll events (from
    // keyboard focus or the indicator buttons) only update the position label.
    const onWindowScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        if (wrap.dataset.pinned === 'true') {
          const total = wrap.offsetHeight - window.innerHeight;
          const max = track.scrollWidth - track.clientWidth;
          if (total > 0 && max > 0) {
            const progress = Math.min(1, Math.max(0, -wrap.getBoundingClientRect().top / total));
            track.scrollLeft = progress * max;
          }
        }
        syncIndex();
      });
    };

    const onTrackScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        syncIndex();
      });
    };

    const measure = () => {
      const pinned = desktop.matches && !reduced.matches;
      wrap.dataset.pinned = pinned ? 'true' : 'false';
      if (pinned) {
        const overflow = Math.max(0, track.scrollWidth - track.clientWidth);
        wrap.style.height = `${overflow + window.innerHeight}px`;
        const total = wrap.offsetHeight - window.innerHeight;
        const max = track.scrollWidth - track.clientWidth;
        if (total > 0 && max > 0) {
          const progress = Math.min(1, Math.max(0, -wrap.getBoundingClientRect().top / total));
          track.scrollLeft = progress * max;
        }
      } else {
        wrap.style.height = '';
      }
      syncIndex();
    };

    window.addEventListener('scroll', onWindowScroll, { passive: true });
    window.addEventListener('resize', measure);
    track.addEventListener('scroll', onTrackScroll, { passive: true });
    desktop.addEventListener('change', measure);
    reduced.addEventListener('change', measure);
    const observer = new ResizeObserver(measure);
    observer.observe(track);
    measure();

    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onWindowScroll);
      window.removeEventListener('resize', measure);
      track.removeEventListener('scroll', onTrackScroll);
      desktop.removeEventListener('change', measure);
      reduced.removeEventListener('change', measure);
      observer.disconnect();
      wrap.style.height = '';
    };
  }, []);

  const goTo = useCallback((target: number, smooth = true) => {
    const wrap = wrapRef.current;
    const track = trackRef.current;
    if (!wrap || !track) return;
    const card = track.querySelectorAll<HTMLElement>('[data-rail-card]')[target];
    if (!card) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const behavior = smooth && !reduced ? 'smooth' : 'auto';
    track.scrollTo({ left: card.offsetLeft, behavior });

    if (wrap.dataset.pinned === 'true') {
      const total = wrap.offsetHeight - window.innerHeight;
      const max = track.scrollWidth - track.clientWidth;
      if (total > 0 && max > 0) {
        const top =
          wrap.getBoundingClientRect().top + window.scrollY + (card.offsetLeft / max) * total;
        window.scrollTo({ top, behavior });
      }
    }
  }, []);

  // Keyboard focus on a card that is not fully in view brings it into view.
  const onFocus = useCallback(
    (event: FocusEvent<HTMLDivElement>) => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const track = trackRef.current;
      const target = event.target as HTMLElement;
      const card = target.closest<HTMLElement>('[data-rail-card]');
      if (!track || !card) return;
      const rect = card.getBoundingClientRect();
      if (rect.left >= 0 && rect.right <= window.innerWidth) return;
      const cards = Array.from(track.querySelectorAll<HTMLElement>('[data-rail-card]'));
      const index = cards.indexOf(card);
      if (index >= 0) goTo(index, false);
    },
    [goTo],
  );

  const position = String(index + 1).padStart(2, '0');
  const count = String(items.length).padStart(2, '0');

  return (
    <section id={id} className="relative z-10 scroll-mt-16 py-14 lg:py-20">
      <div className="mx-auto w-full max-w-6xl px-5 lg:px-10">
        <Reveal variant={headingVariant}>
          <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
            <div>
              <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-line">
                <span>{number}</span>
                <span> / {label}</span>
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
                {heading}
              </h2>
              {note && <p className="mt-2 max-w-xl text-base leading-relaxed text-muted">{note}</p>}
            </div>
            <p className="rail-hint hidden font-mono text-xs text-muted lg:block">
              Scroll down to move sideways
            </p>
            <p className="rail-hint font-mono text-xs text-muted lg:hidden">
              Swipe sideways to see more →
            </p>
          </div>
        </Reveal>
      </div>

      <div ref={wrapRef} className="rail mt-8">
        <div className="rail-sticky">
          <div className="w-full">
            <div
              ref={trackRef}
              onFocus={onFocus}
              className="rail-track px-5 lg:px-[max(2.5rem,calc((100vw-72rem)/2+2.5rem))]"
            >
              {items.map((item, i) => (
                <div key={item.key} data-rail-card className="rail-card">
                  <Reveal variant={cardVariant} delay={i * 80}>
                    {item.node}
                  </Reveal>
                </div>
              ))}
            </div>

            <div className="rail-nav mx-auto mt-5 flex w-full max-w-6xl flex-wrap items-center gap-x-4 gap-y-2 px-5 lg:px-10">
              <nav aria-label={`${label} position`} className="flex items-center gap-1.5">
                {items.map((item, i) => (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => goTo(i)}
                    aria-label={`Go to ${item.label} (${i + 1} of ${items.length})`}
                    aria-current={index === i ? 'true' : undefined}
                    className={`h-2.5 rounded-full transition-[width,background-color] duration-200 ${
                      index === i ? 'w-7 bg-line' : 'w-2.5 bg-edge hover:bg-muted'
                    }`}
                  />
                ))}
              </nav>
              <p className="font-mono text-xs text-muted" aria-live="polite">
                <span className="sr-only">Showing panel </span>
                {position} / {count}
              </p>
              <p className="ml-auto font-mono text-xs text-muted">{items[index]?.label}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
