import { useState } from 'react';
import { experience, type ExperienceItem } from '../content/portfolio';
import { Rail } from './Rail';
import { LinkIcon } from './SocialLinks';

// A database record: shows the company, role and period. It opens for the full
// record, including notes and a link.
function Record({ item, index }: { item: ExperienceItem; index: number }) {
  const [open, setOpen] = useState(false);
  const panelId = `record-${index}`;

  return (
    <article className="flex w-[86vw] max-w-[340px] flex-col border border-edge bg-card sm:w-[330px]">
      <div className="flex items-center justify-between gap-2 border-b border-edge bg-bg px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
        <span>record {String(index + 1).padStart(2, '0')}</span>
        <span className="text-line">{item.start}</span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-xl font-bold tracking-tight text-ink">{item.company}</h3>
        <p className="mt-1.5 text-sm leading-snug text-muted">{item.role}</p>
        <p className="mt-2 font-mono text-xs text-muted">{item.period}</p>

        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((value) => !value)}
          className="mt-auto inline-flex items-center justify-between gap-2 border-t border-edge pt-3.5 font-mono text-xs font-medium uppercase tracking-[0.12em] text-ink transition-colors hover:text-line"
        >
          {open ? 'Close record' : 'Open record'}
          <span aria-hidden="true" className="text-base leading-none">
            {open ? '−' : '+'}
          </span>
        </button>

        {open && (
          <dl
            id={panelId}
            className="mt-3 space-y-1.5 border-t border-dashed border-edge pt-3 font-mono text-xs"
          >
            <div>
              <dt className="text-muted">role</dt>
              <dd className="font-body text-sm text-ink">{item.role}</dd>
            </div>
            <div>
              <dt className="text-muted">period</dt>
              <dd className="text-ink">{item.period}</dd>
            </div>
            {item.note && (
              <div>
                <dt className="text-muted">note</dt>
                <dd className="font-body text-sm text-ink">{item.note}</dd>
              </div>
            )}
            {item.link && (
              <div>
                <dt className="text-muted">link</dt>
                <dd>
                  <a
                    href={item.link.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 break-all font-body text-sm font-medium text-line underline decoration-line/40 underline-offset-4 hover:decoration-line"
                  >
                    <LinkIcon />
                    {item.link.label}
                  </a>
                </dd>
              </div>
            )}
          </dl>
        )}
      </div>
    </article>
  );
}

export function ExperienceRail() {
  return (
    <Rail
      id="experience"
      number="09"
      label="Experience"
      heading="Experience"
      note="Database records. Open a record to see its details."
      headingVariant="right"
      cardVariant="zoom"
      items={experience.map((item, index) => ({
        key: `${item.company}-${item.start}`,
        label: item.company,
        node: <Record item={item} index={index} />,
      }))}
    />
  );
}
