import { useState } from 'react';
import { aboutTech, asset, techGroups, type Technology } from '../content/portfolio';

// A logo from Devicon on a tile. Dark logos get a light tile so they show on navy.
// Items with no official logo show a short text badge instead.
export function LogoMark({
  tech,
  tileClass = 'h-10 w-10',
  imgClass = 'h-6 w-6',
}: {
  tech: Technology;
  tileClass?: string;
  imgClass?: string;
}) {
  const tile = tech.lightTile ? 'bg-[#f1f5ff]' : 'bg-ink/[0.07]';
  return (
    <span
      aria-hidden="true"
      className={`flex shrink-0 items-center justify-center rounded-lg ${tile} ${tileClass}`}
    >
      {tech.logo ? (
        <img
          src={asset(`logos/${tech.logo}`)}
          alt=""
          loading="lazy"
          decoding="async"
          className={`${imgClass} object-contain`}
        />
      ) : (
        <span className="px-0.5 font-display text-[10px] font-bold leading-none tracking-tight text-ink">
          {tech.badge ?? tech.name}
        </span>
      )}
    </span>
  );
}

// Full list for stop 02: compact grid, name under every logo.
export function TechGrid() {
  return (
    <div className="space-y-6">
      {techGroups.map((group) => (
        <div key={group.label}>
          <h3 className="font-display text-base font-semibold text-ink">{group.label}</h3>
          <ul className="mt-3 grid grid-cols-3 gap-2.5 sm:grid-cols-4 lg:grid-cols-5">
            {group.items.map((tech) => (
              <li
                key={tech.name}
                className="group flex flex-col items-center gap-2 rounded-xl border border-edge bg-card px-2 py-3 text-center transition-[border-color,translate] duration-200 hover:-translate-y-0.5 hover:border-line/70"
              >
                <span className="transition-transform duration-200 group-hover:scale-110">
                  <LogoMark tech={tech} />
                </span>
                <span className="text-[13px] font-medium leading-tight text-ink">{tech.name}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

function PauseIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-3.5 w-3.5">
      <rect x="6" y="5" width="4" height="14" rx="1" />
      <rect x="14" y="5" width="4" height="14" rx="1" />
    </svg>
  );
}

function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-3.5 w-3.5">
      <path d="M7 5.5v13a1 1 0 0 0 1.5.86l11-6.5a1 1 0 0 0 0-1.72l-11-6.5A1 1 0 0 0 7 5.5Z" />
    </svg>
  );
}

function LogoItem({ tech }: { tech: Technology }) {
  return (
    <span className="flex items-center gap-2.5 whitespace-nowrap">
      <LogoMark tech={tech} tileClass="h-8 w-8" imgClass="h-5 w-5" />
      <span className="text-sm font-medium text-ink">{tech.name}</span>
    </span>
  );
}

function LogoRow({ items, duplicate = false }: { items: Technology[]; duplicate?: boolean }) {
  return (
    <ul
      aria-hidden={duplicate || undefined}
      className="flex w-max shrink-0 items-center gap-7 pr-7"
    >
      {items.map((tech) => (
        <li key={tech.name}>
          <LogoItem tech={tech} />
        </li>
      ))}
    </ul>
  );
}

// About me row: a slow, seamless loop of every logo and name.
// It pauses on hover, keyboard focus and touch, and has a small pause button.
// With reduced motion, the CSS hides the loop and shows a still, wrapped grid.
export function TechMarquee() {
  const [paused, setPaused] = useState(false);
  const [touched, setTouched] = useState(false);

  return (
    <div
      className="logo-block"
      data-paused={paused || touched}
      onTouchStart={() => setTouched(true)}
      onTouchEnd={() => setTouched(false)}
      onTouchCancel={() => setTouched(false)}
    >
      <div className="flex items-center justify-between gap-3">
        <h3 className="font-display text-sm font-semibold text-ink">My stack</h3>
        <button
          type="button"
          onClick={() => setPaused((value) => !value)}
          aria-pressed={paused}
          aria-label="Pause the scrolling technology row"
          className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-edge bg-card text-ink transition-colors hover:border-line hover:text-line motion-reduce:hidden"
        >
          {paused ? <PlayIcon /> : <PauseIcon />}
        </button>
      </div>

      <div className="logo-marquee mt-3 overflow-hidden motion-reduce:hidden">
        <div className="logo-track">
          <LogoRow items={aboutTech} />
          <LogoRow items={aboutTech} duplicate />
        </div>
      </div>

      <ul className="mt-3 hidden flex-wrap gap-x-5 gap-y-3 motion-reduce:flex">
        {aboutTech.map((tech) => (
          <li key={tech.name}>
            <LogoItem tech={tech} />
          </li>
        ))}
      </ul>
    </div>
  );
}
