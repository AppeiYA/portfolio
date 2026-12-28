import type { ReactNode } from 'react';
import {
  client,
  contact,
  experience,
  hero,
  projects,
  queueCase,
  skillGroups,
} from './content/portfolio';
import { Journey3D } from './ui/Journey3D';
import { Reveal } from './ui/Reveal';
import { Stop } from './ui/Stop';
import { GithubIcon, MailIcon, SocialLinks } from './ui/SocialLinks';

const cardClass = 'rounded-2xl border border-edge bg-card p-5';
const actionClass =
  'inline-flex items-center gap-2 rounded-xl bg-linear-to-br from-action to-[#2f7fd6] px-5 py-3 font-display text-sm font-semibold text-bg shadow-[0_0_28px_-6px_rgb(74_155_232/0.7)] transition-[filter] hover:brightness-110';

function LinkIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="h-4 w-4">
      <path d="M7 17 17 7" />
      <path d="M8 7h9v9" />
    </svg>
  );
}

function ArrowRightIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="h-4 w-4">
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

function Chip({ children }: { children: ReactNode }) {
  return (
    <li className="inline-flex items-center rounded-lg border border-edge bg-card px-3 py-1.5 text-sm font-medium text-ink">
      {children}
    </li>
  );
}

function ProjectCard({ project }: { project: (typeof projects)[number] }) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-edge bg-card">
      {project.image && (
        <div className="aspect-[16/10] w-full border-b border-edge bg-bg">
          <img
            src={project.image}
            alt={project.imageAlt ?? project.name}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
          />
        </div>
      )}
      <div className="flex flex-1 flex-col p-5">
      <h3 className="font-display text-lg font-bold tracking-tight text-ink">{project.name}</h3>
      <p className="mt-0.5 text-xs font-medium uppercase tracking-[0.08em] text-muted">
        {project.type}
      </p>
      <p className="mt-2.5 flex-1 text-[15px] leading-relaxed text-muted">{project.summary}</p>
      {(project.repoUrl || project.liveUrl) && (
        <ul className="mt-4 flex flex-wrap gap-2">
          {project.repoUrl && (
            <li>
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-edge px-3 py-1.5 text-sm font-medium text-ink transition-colors hover:border-line hover:text-line"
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
                className="inline-flex items-center gap-1.5 rounded-lg border border-edge px-3 py-1.5 text-sm font-medium text-ink transition-colors hover:border-line hover:text-line"
                aria-label={`${project.name} live site (${project.liveLabel ?? 'opens in a new tab'})`}
              >
                <LinkIcon />
                {project.liveLabel ?? 'Live site'}
              </a>
            </li>
          )}
        </ul>
      )}
      </div>
    </article>
  );
}

export default function App() {
  return (
    <div className="relative isolate min-h-screen bg-bg font-body text-ink">
      <div aria-hidden="true" className="space-bg pointer-events-none fixed inset-0 z-0" />
      <Journey3D />
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[1] bg-bg/55 lg:hidden" />
      <a
        href="#client"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-card focus:px-4 focus:py-2 focus:font-medium"
      >
        Skip to content
      </a>

      <div className="relative z-10 mx-auto w-full max-w-[680px] px-5 pb-12 sm:px-8">
        <header className="flex items-center justify-between gap-3 pt-5">
          <a
            href="#top"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-ink font-display text-sm font-bold tracking-wide text-bg"
            aria-label="Peterpaul Emmanuel Akintoye, back to top"
          >
            PE
          </a>
          <p className="inline-flex items-center gap-2 rounded-full border border-edge bg-card px-3.5 py-1.5 text-xs font-medium text-ok sm:text-sm">
            <span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full bg-ok" />
            {hero.badge}
          </p>
        </header>

        <main id="top">
          <section className="pt-10">
            <Reveal>
            <h1 className="bg-linear-to-r from-ink via-ink to-line bg-clip-text pb-1 font-display text-[2.5rem] font-bold leading-[1.05] tracking-tight text-transparent sm:text-5xl">
              {hero.name}
            </h1>
            <p className="mt-3 text-xl text-muted sm:text-2xl">{hero.role}</p>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-muted">{hero.line}</p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={contact.mailto}
                className={actionClass}
              >
                <MailIcon />
                Send request
              </a>
            </div>

            <div className="mt-6">
              <SocialLinks />
            </div>
            </Reveal>
          </section>

          <ol className="ml-[9px] mt-12 border-l-2 border-line">
            <Stop id="client" number="01" name="Client" heading="Who is calling">
              <p className="max-w-lg text-[15px] leading-relaxed text-muted sm:text-base">
                {client.text}
              </p>
              <ul className="mt-4 flex flex-wrap gap-2 text-sm">
                <Chip>University of Ibadan</Chip>
                <Chip>Computer Science</Chip>
                <Chip>Backend &amp; Full-stack</Chip>
              </ul>
            </Stop>

            <Stop id="gateway" number="02" name="API gateway" heading="What I work with">
              <div className="space-y-5">
                {skillGroups.map((group) => (
                  <div key={group.label}>
                    <h3 className="font-display text-sm font-semibold text-ink">
                      {group.label}
                    </h3>
                    <ul className="mt-2.5 flex flex-wrap gap-2">
                      {group.items.map((item) => (
                        <Chip key={item}>{item}</Chip>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </Stop>

            <Stop id="services" number="03" name="Service layer" heading="What I've built">
              <div className="grid gap-4">
                {projects.map((project) => (
                  <ProjectCard key={project.name} project={project} />
                ))}
              </div>
            </Stop>

            <Stop id="queue" number="04" name="Queue &amp; workers" heading="Work that happens later">
              <article className={cardClass}>
                <div className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-line/10 text-line"
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
                      <path d="M21 12a9 9 0 0 1-9 9" />
                      <path d="M3 12a9 9 0 0 1 9-9" />
                      <path d="M21 3v6h-6" />
                      <path d="M3 21v-6h6" />
                    </svg>
                  </span>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-[0.08em] text-muted">
                      AVA case study
                    </p>
                    <h3 className="mt-0.5 font-display text-lg font-bold tracking-tight text-ink">
                      {queueCase.title}
                    </h3>
                  </div>
                </div>

                <ul className="mt-4 space-y-3">
                  {queueCase.rows.map((row) => (
                    <li key={row.problem} className="rounded-xl border border-edge bg-bg p-4">
                      <p className="text-[15px] leading-relaxed text-ink">
                        <span className="font-semibold">Problem: </span>
                        {row.problem}
                      </p>
                      <p className="mt-1.5 flex items-start gap-1.5 text-[15px] leading-relaxed text-ok">
                        <ArrowRightIcon />
                        <span>
                          <span className="font-semibold">Fix: </span>
                          {row.fix}
                        </span>
                      </p>
                    </li>
                  ))}
                </ul>
              </article>
            </Stop>

            <Stop id="database" number="05" name="Database" heading="Stored records (Experience)">
              <ol className="space-y-3">
                {experience.map((job) => (
                  <li key={job.company} className="rounded-2xl border border-edge bg-card p-4 sm:p-5">
                    <div className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-edge bg-bg font-display text-base font-bold text-ink"
                      >
                        {job.initials}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                          <h3 className="font-display text-base font-bold tracking-tight text-ink sm:text-lg">
                            {job.company}
                          </h3>
                          <p className="text-xs text-muted sm:text-sm">{job.period}</p>
                        </div>
                        <p className="mt-0.5 text-sm text-muted">
                          {job.role}
                          {job.note ? ` · ${job.note}` : ''}
                        </p>
                        {job.link && (
                          <a
                            href={job.link.url}
                            target="_blank"
                            rel="noreferrer"
                            className="mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-line underline decoration-line/40 underline-offset-4 hover:decoration-line"
                          >
                            <LinkIcon />
                            {job.link.label}
                          </a>
                        )}
                      </div>
                    </div>
                  </li>
                ))}
              </ol>
            </Stop>
          </ol>

          <section id="response" className="mt-14 scroll-mt-6">
            <Reveal>
            <div className={`${cardClass} bg-linear-to-b from-card to-bg text-center sm:p-8`}>
              <p className="inline-flex items-center gap-2 rounded-full border border-ok/30 bg-ok/10 px-3 py-1 font-mono text-xs font-semibold text-ok">
                200 OK
              </p>
              <h2 className="mt-4 font-display text-2xl font-bold leading-tight tracking-tight text-ink sm:text-3xl">
                Let&apos;s build something together.
              </h2>
              <p className="mx-auto mt-2 max-w-md text-[15px] leading-relaxed text-muted">
                Open to backend and full-stack roles. Send a request and I will reply by email.
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <a
                  href={contact.mailto}
                  className={actionClass}
                >
                  <MailIcon />
                  Send request
                </a>
                <a
                  href={contact.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-edge px-5 py-3 font-display text-sm font-semibold text-ink transition-colors hover:border-line hover:text-line"
                >
                  <GithubIcon />
                  GitHub
                </a>
              </div>
              <p className="mt-5 text-sm break-words text-muted">
                <a href={contact.mailto} className="underline decoration-muted/40 underline-offset-4 hover:text-line">
                  {contact.email}
                </a>
              </p>
            </div>
            </Reveal>
          </section>
        </main>

        <footer className="pt-10 text-center text-xs text-muted">
          Peterpaul Emmanuel Akintoye © {new Date().getFullYear()}
        </footer>
      </div>
    </div>
  );
}
