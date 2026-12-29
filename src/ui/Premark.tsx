import { useState } from 'react';
import { premarkStory } from '../content/portfolio';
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

// Behind the scenes: premark.
// A chat shows the rule before and after the buy signal, with a before/after switch.
// Below it, the four steps behind the signal are revealed one at a time.
export function PremarkStory() {
  const [signal, setSignal] = useState(false);
  const [visible, setVisible] = useState(1);
  const steps = premarkStory.steps;
  const allShown = visible >= steps.length;

  return (
    <div className="space-y-4">
      <Reveal variant="right">
        <div className="border border-ink bg-card">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ink bg-bg px-4 py-2.5 font-mono text-xs">
            <span className="text-muted">premark · chat</span>
            <span className="font-medium text-ink" aria-live="polite">
              {signal ? 'After the signal' : 'Before the signal'}
            </span>
          </div>

          <div className="space-y-3 p-4">
            <Reveal variant="float" delay={90}>
              <p className="ml-auto max-w-[90%] border border-ink bg-ink px-3.5 py-2.5 text-sm leading-relaxed text-bg">
                <span className="mb-1 block font-mono text-[11px] uppercase tracking-[0.12em] text-bg/70">
                  You
                </span>
                {premarkStory.rule}
              </p>
            </Reveal>
            <Reveal variant="float" delay={180}>
              {signal ? (
                <p className="max-w-[92%] border border-edge bg-bg px-3.5 py-2.5 text-sm leading-relaxed text-ink">
                  <span className="mb-1 block font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-line">
                    Buy signal
                  </span>
                  {premarkStory.after}
                </p>
              ) : (
                <p className="max-w-[92%] border border-dashed border-edge px-3.5 py-2.5 text-sm leading-relaxed text-muted">
                  <span className="mb-1 block font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                    premark
                  </span>
                  {premarkStory.before}
                </p>
              )}
            </Reveal>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-edge px-4 py-3">
            <p className="font-mono text-xs text-muted">Before / after</p>
            <button
              type="button"
              role="switch"
              aria-checked={signal}
              onClick={() => setSignal((value) => !value)}
              className="inline-flex items-center gap-2.5 rounded-lg border border-edge bg-bg px-3 py-1.5 text-sm font-medium text-ink transition-colors hover:border-line"
            >
              Show the buy signal
              <SwitchTrack on={signal} />
            </button>
          </div>
        </div>
      </Reveal>

      <Reveal variant="float" delay={110}>
        <div className="border border-edge bg-card p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-display text-lg font-bold tracking-tight text-ink">
              What happens behind it
            </h3>
            <p className="font-mono text-xs text-muted" aria-live="polite">
              Step {visible} of {steps.length}
            </p>
          </div>

          <ol className="mt-4 space-y-4" aria-live="polite">
            {steps.slice(0, visible).map((step, i) => (
              <Reveal key={step.title} as="li" variant="left" delay={i * 70} className="flex gap-3">
                <span
                  aria-hidden="true"
                  className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center border border-line font-mono text-xs font-semibold text-line"
                >
                  {i + 1}
                </span>
                <div>
                  <p className="font-semibold leading-snug text-ink">{step.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{step.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>

          <button
            type="button"
            onClick={() => setVisible(allShown ? 1 : visible + 1)}
            className="mt-5 inline-flex items-center gap-2 rounded-lg border border-ink px-4 py-2 font-mono text-xs font-medium uppercase tracking-[0.12em] text-ink transition-colors hover:bg-ink hover:text-bg"
          >
            {allShown ? 'Reveal again' : 'Reveal next step'}
            {!allShown && <span aria-hidden="true">+</span>}
          </button>
        </div>
      </Reveal>
    </div>
  );
}
