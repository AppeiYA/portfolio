import { techGroups, type TechGroup } from '../content/portfolio';
import { LogoMark } from './Logos';
import { Reveal } from './Reveal';

function Layer({ group }: { group: TechGroup }) {
  return (
    <div className="h-full border border-edge bg-bg p-3.5">
      <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-line">
        {group.label}
      </p>
      <ul className="mt-2.5 flex flex-wrap gap-x-3 gap-y-2.5">
        {group.items.map((tech) => (
          <li key={tech.name} className="flex items-center gap-1.5">
            <LogoMark tech={tech} tileClass="h-7 w-7" imgClass="h-4 w-4" />
            <span className="text-xs font-medium text-ink">{tech.name}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Arrow() {
  return (
    <div aria-hidden="true" className="flex flex-col items-center py-1">
      <span className="h-3 w-px bg-line" />
      <span className="font-mono text-xs leading-none text-line">↓</span>
    </div>
  );
}

// Architecture map: the stack runs top to bottom, with the tools that cross
// every layer listed underneath. All groups come from the same tech list.
export function SkillsMap() {
  const group = (label: string) => techGroups.find((item) => item.label === label);
  const stack = ['Frontend', 'Backend', 'Data and messaging']
    .map(group)
    .filter((item): item is TechGroup => item !== undefined);
  const cross = ['Languages', 'Cloud and tools']
    .map(group)
    .filter((item): item is TechGroup => item !== undefined);

  return (
    <div className="blueprint border border-ink bg-card p-4 sm:p-5">
      <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
        Architecture map
      </p>

      <div className="mt-4">
        {stack.map((item, i) => (
          <div key={item.label}>
            <Reveal variant="float" delay={i * 110}>
              <Layer group={item} />
            </Reveal>
            {i < stack.length - 1 && (
              <Reveal variant="fade" delay={i * 110 + 60}>
                <Arrow />
              </Reveal>
            )}
          </div>
        ))}
      </div>

      <div className="mt-4 grid gap-3 border-t border-dashed border-ink/40 pt-4 sm:grid-cols-2">
        {cross.map((item, i) => (
          <Reveal
            key={item.label}
            variant={i % 2 === 0 ? 'left' : 'right'}
            delay={i * 110}
            className="h-full"
          >
            <Layer group={item} />
          </Reveal>
        ))}
      </div>
    </div>
  );
}
