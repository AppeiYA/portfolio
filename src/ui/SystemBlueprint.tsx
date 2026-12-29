import { useState } from 'react';
import { blueprint } from '../content/portfolio';
import { Reveal } from './Reveal';

function SwitchTrack({ on }: { on: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`relative h-5 w-9 shrink-0 rounded-full border transition-colors ${
        on ? 'border-line bg-line/20' : 'border-edge bg-bg'
      }`}
    >
      <span
        className={`absolute top-1/2 h-3.5 w-3.5 -translate-y-1/2 rounded-full transition-[left,background-color] ${
          on ? 'left-[18px] bg-line' : 'left-0.5 bg-muted'
        }`}
      />
    </span>
  );
}

// Clickable blueprint of the Attendance system.
// Pick a step to read what it does. The switch shows what the protection prevents.
export function SystemBlueprint() {
  const [selected, setSelected] = useState(0);
  const [protect, setProtect] = useState(false);
  const nodes = blueprint.nodes;
  const node = nodes[selected] ?? nodes[0];

  return (
    <div className="space-y-4">
      <div className="blueprint border border-ink bg-card p-4 sm:p-5">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
          Attendance API · blueprint
        </p>

        <ol className="relative mt-5 space-y-2">
          {nodes.map((item, i) => (
            <Reveal key={item.id} as="li" variant="left" delay={i * 85}>
              <button
                type="button"
                onClick={() => setSelected(i)}
                aria-pressed={selected === i}
                className={`flex w-full items-center gap-3 border px-3 py-2.5 text-left transition-colors ${
                  selected === i
                    ? 'border-line bg-card'
                    : 'border-edge bg-bg hover:border-ink'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`font-mono text-[11px] font-semibold ${
                    selected === i ? 'text-line' : 'text-muted'
                  }`}
                >
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="font-display text-base font-bold tracking-tight text-ink">
                  {item.title}
                </span>
              </button>
              {i < nodes.length - 1 && (
                <div aria-hidden="true" className="flex items-center gap-2 py-0.5 pl-4">
                  <span className="font-mono text-xs leading-none text-line">↓</span>
                </div>
              )}
            </Reveal>
          ))}
        </ol>
      </div>

      <Reveal variant="zoom" delay={120}>
        <div className="border border-edge bg-card p-4 sm:p-5" aria-live="polite">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-display text-base font-bold tracking-tight text-ink">
              {node.title}
            </h3>
            <button
              type="button"
              role="switch"
              aria-checked={protect}
              onClick={() => setProtect((value) => !value)}
              className="inline-flex items-center gap-2.5 rounded-lg border border-edge bg-bg px-3 py-1.5 text-sm font-medium text-ink transition-colors hover:border-line"
            >
              Show what the protection prevents
              <SwitchTrack on={protect} />
            </button>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-muted">{node.detail}</p>
          {protect && (
            <p className="mt-3 border-l-2 border-line bg-bg px-3 py-2 text-sm leading-relaxed text-ink">
              <strong className="font-semibold">Protects against:</strong> {node.prevents}
            </p>
          )}
        </div>
      </Reveal>
    </div>
  );
}
