import { useEffect, useRef, useState } from 'react';
import { chapters } from '../content/portfolio';
import { ThemeToggle } from './ThemeToggle';

// Small sticky chapter menu for jumping between sections.
export function ChapterMenu() {
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    const onClick = (event: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onClick);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onClick);
    };
  }, [open]);

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-50 border-b border-edge bg-bg/95 backdrop-blur-sm"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-2.5 lg:px-10">
        <a
          href="#hero"
          className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-ink"
          onClick={() => setOpen(false)}
        >
          <span
            aria-hidden="true"
            className="inline-flex h-6 w-6 items-center justify-center bg-ink font-display text-[11px] font-bold tracking-wide text-bg"
          >
            PE
          </span>
          <span className="hidden sm:inline">Under the hood</span>
        </a>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button
            type="button"
            aria-expanded={open}
            aria-controls="chapter-menu"
            onClick={() => setOpen((value) => !value)}
            className="inline-flex items-center gap-2 rounded-lg border border-ink px-3 py-1.5 font-mono text-xs font-medium uppercase tracking-[0.12em] text-ink transition-colors hover:bg-ink hover:text-bg"
          >
            Chapters
            <span aria-hidden="true" className="text-sm leading-none">
              {open ? '−' : '+'}
            </span>
          </button>
        </div>
      </div>

      <nav
        id="chapter-menu"
        aria-label="Chapters"
        hidden={!open}
        className="border-t border-edge bg-bg"
      >
        <ol className="mx-auto grid max-w-6xl grid-cols-1 gap-x-6 gap-y-1 px-5 py-4 sm:grid-cols-2 lg:grid-cols-5 lg:px-10">
          {chapters.map((chapter) => (
            <li key={chapter.id}>
              <a
                href={`#${chapter.id}`}
                onClick={() => setOpen(false)}
                className="flex items-baseline gap-2 rounded px-2 py-1.5 text-sm text-ink transition-colors hover:bg-ink hover:text-bg"
              >
                <span className="font-mono text-xs text-muted">{chapter.number}</span>
                {chapter.label}
              </a>
            </li>
          ))}
        </ol>
      </nav>
    </header>
  );
}
