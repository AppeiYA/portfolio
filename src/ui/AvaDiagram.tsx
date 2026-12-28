import { useState } from 'react';
import { avaCase, type AvaRow } from '../content/portfolio';

function CrossIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true" className="h-3.5 w-3.5">
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="h-3.5 w-3.5">
      <path d="m5 12.5 4.5 4.5L19 7" />
    </svg>
  );
}

function FlowArrow() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="h-4 w-4 rotate-90 text-muted">
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

function FlowPanel({
  state,
  title,
  note,
  rows,
  active,
}: {
  state: 'before' | 'after';
  title: string;
  note: string;
  rows: AvaRow[];
  active: boolean;
}) {
  const isBefore = state === 'before';
  const tone = isBefore
    ? {
        panel: active ? 'border-bad bg-bad/10 shadow-[0_0_28px_-10px_rgb(255_138_112/0.6)]' : 'border-edge bg-bg/70',
        badge: active ? 'border-bad/60 bg-bad/15 text-bad' : 'border-edge text-muted',
        result: active ? 'text-ink' : 'text-muted',
      }
    : {
        panel: active ? 'border-ok bg-ok/10 shadow-[0_0_28px_-10px_rgb(127_214_230/0.55)]' : 'border-edge bg-bg/70',
        badge: active ? 'border-ok/60 bg-ok/15 text-ok' : 'border-edge text-muted',
        result: active ? 'text-ink' : 'text-muted',
      };

  return (
    <div className={`rounded-xl border p-4 transition-[border-color,background-color,box-shadow] duration-300 ${tone.panel}`}>
      <div className="flex items-center justify-between gap-2">
        <h4 className="font-display text-base font-bold tracking-tight text-ink">{title}</h4>
        <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${tone.badge}`}>
          {isBefore ? <CrossIcon /> : <CheckIcon />}
          {note}
        </span>
      </div>
      <ol className="mt-3 space-y-2.5">
        {rows.map((row) => (
          <li key={row.from} className="rounded-lg border border-edge/80 bg-card/80 p-3">
            <p className="text-sm leading-snug text-muted">{row.from}</p>
            <div className="mt-1 flex items-start gap-1.5">
              <FlowArrow />
              <p className={`text-[15px] font-medium leading-snug ${tone.result}`}>{row.to}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

// AVA before/after diagram. The page facts stay on screen in both panels.
// The "Break it" switch selects the broken path (before) or the fixed path (after).
export function AvaDiagram() {
  const [broken, setBroken] = useState(false);

  return (
    <div className="mt-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm font-medium text-ink" aria-live="polite">
          {broken ? 'Showing the broken path' : 'Showing the fixed path'}
        </p>
        <button
          type="button"
          role="switch"
          aria-checked={broken}
          onClick={() => setBroken((value) => !value)}
          className="inline-flex items-center gap-2.5 rounded-full border border-edge bg-bg py-1.5 pl-3.5 pr-2 text-sm font-medium text-ink transition-colors hover:border-line"
        >
          Break it
          <span
            aria-hidden="true"
            className={`relative h-6 w-11 rounded-full border transition-colors ${
              broken ? 'border-bad bg-bad/30' : 'border-edge bg-card'
            }`}
          >
            <span
              className={`absolute top-1/2 h-4 w-4 -translate-y-1/2 rounded-full transition-[left,background-color] ${
                broken ? 'left-6 bg-bad' : 'left-1 bg-muted'
              }`}
            />
          </span>
        </button>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <FlowPanel
          state="before"
          title="Before"
          note={broken ? 'Broken' : 'Old path'}
          rows={avaCase.before}
          active={broken}
        />
        <FlowPanel
          state="after"
          title="After"
          note={!broken ? 'Fixed' : 'Safe path'}
          rows={avaCase.after}
          active={!broken}
        />
      </div>
    </div>
  );
}
