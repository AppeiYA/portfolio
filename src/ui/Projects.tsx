import { projects } from '../content/portfolio';
import type { ProjectItem as Project, ProjectSize } from '../content/portfolio';
import { Rail } from './Rail';
import { GithubIcon, LinkIcon } from './SocialLinks';

// Panel styles per project size. Feature panels are large and dark, medium and
// compact panels are light. Every panel is a different size on the rail.
const panelSizes: Record<
  ProjectSize,
  {
    panel: string;
    meta: string;
    title: string;
    type: string;
    summary: string;
    list: string;
    link: string;
  }
> = {
  feature: {
    panel: 'border-ink bg-ink p-6 text-bg sm:p-8 lg:w-[600px] lg:min-h-[380px]',
    meta: 'text-bg/70',
    title: 'mt-4 font-display text-3xl font-bold tracking-tight text-bg sm:text-4xl',
    type: 'mt-2 font-mono text-xs uppercase tracking-[0.14em] text-bg/70',
    summary: 'mt-5 flex-1 text-lg leading-relaxed text-bg/90',
    list: 'mt-8 gap-3',
    link: 'border-bg/40 px-4 py-2 text-sm text-bg hover:border-line hover:text-bg',
  },
  medium: {
    panel: 'border-edge bg-card p-5 sm:p-6 lg:w-[420px] lg:min-h-[280px]',
    meta: 'text-muted',
    title: 'mt-3 font-display text-2xl font-bold tracking-tight text-ink',
    type: 'mt-1.5 font-mono text-xs uppercase tracking-[0.14em] text-muted',
    summary: 'mt-4 flex-1 text-base leading-relaxed text-muted',
    list: 'mt-6 gap-2.5',
    link: 'border-edge px-3.5 py-1.5 text-sm text-ink hover:border-line hover:text-line',
  },
  compact: {
    panel: 'border-edge bg-card p-5 lg:w-[340px] lg:min-h-[250px]',
    meta: 'text-muted',
    title: 'mt-3 font-display text-xl font-bold tracking-tight text-ink',
    type: 'mt-1 font-mono text-[11px] uppercase tracking-[0.14em] text-muted',
    summary: 'mt-3 flex-1 text-sm leading-relaxed text-muted',
    list: 'mt-5 gap-2',
    link: 'border-edge px-3 py-1.5 text-xs text-ink hover:border-line hover:text-line',
  },
};

const panelWidth = 'flex w-[86vw] max-w-[600px] flex-col border sm:w-[520px]';

function ProjectPanel({ project, index }: { project: Project; index: number }) {
  const size = panelSizes[project.size];
  const panelClass =
    project.size === 'feature'
      ? panelWidth
      : project.size === 'medium'
        ? `${panelWidth} max-w-[420px] sm:w-[400px]`
        : `${panelWidth} max-w-[340px] sm:w-[330px]`;

  return (
    <article
      className={`${panelClass} ${size.panel}`}
      tabIndex={0}
      aria-label={`${project.name} panel`}
    >
      <p className={`font-mono text-[11px] uppercase tracking-[0.16em] ${size.meta}`}>
        <span>{String(index + 1).padStart(2, '0')}</span>
      </p>
      {project.image && (
        <div className="mt-4 aspect-video w-full overflow-hidden border border-edge bg-bg">
          <img
            src={project.image}
            alt={project.imageAlt ?? project.name}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
          />
        </div>
      )}
      <h3 className={size.title}>{project.name}</h3>
      <p className={size.type}>{project.type}</p>
      <p className={size.summary}>{project.summary}</p>
      {(project.repoUrl || project.liveUrl) && (
        <ul className={`flex flex-wrap ${size.list}`}>
          {project.repoUrl && (
            <li>
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className={`inline-flex items-center gap-1.5 rounded-lg border font-medium transition-colors ${size.link}`}
              >
                <GithubIcon />
                GitHub
              </a>
            </li>
          )}
          {project.liveUrl && (
            <li>
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className={`inline-flex items-center gap-1.5 rounded-lg border font-medium transition-colors ${size.link}`}
                aria-label={`${project.name} live site (${project.liveLabel ?? 'opens in a new tab'})`}
              >
                <LinkIcon />
                {project.liveLabel ?? 'Live site'}
              </a>
            </li>
          )}
        </ul>
      )}
    </article>
  );
}

export function ProjectsRail() {
  return (
    <Rail
      id="projects"
      number="05"
      label="Projects"
      heading="Projects"
      headingVariant="left"
      cardVariant="float"
      items={projects.map((project, index) => ({
        key: project.name,
        label: project.name,
        node: <ProjectPanel project={project} index={index} />,
      }))}
    />
  );
}
