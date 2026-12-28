import { useState } from 'react';
import {
  about,
  asset,
  avaCase,
  contact,
  experience,
  hero,
  projects,
  type ProjectItem as Project,
} from './content/portfolio';
import { AvaDiagram } from './ui/AvaDiagram';
import { Journey3D } from './ui/Journey3D';
import { TechGrid, TechMarquee } from './ui/Logos';
import { Reveal } from './ui/Reveal';
import { Stop, StopConnector, StopNode, type StopSide } from './ui/Stop';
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

// Round photo above the name. Shows the initials until public/profile.jpg is there.
function ProfilePhoto() {
  const [failed, setFailed] = useState(false);
  const ring =
    'relative flex h-32 w-32 items-center justify-center overflow-hidden rounded-full border-2 border-line/70 bg-card shadow-[0_0_44px_-10px_rgb(111_184_255/0.7)] sm:h-36 sm:w-36';

  if (failed) {
    return (
      <div role="img" aria-label="Peterpaul Emmanuel Akintoye" className={ring}>
        <span aria-hidden="true" className="font-display text-3xl font-bold tracking-wide text-ink">
          PE
        </span>
      </div>
    );
  }

  return (
    <div className={ring}>
      <img
        src={asset('profile.jpg')}
        alt="Portrait of Peterpaul Emmanuel Akintoye"
        decoding="async"
        className="h-full w-full object-cover"
        onError={() => setFailed(true)}
      />
    </div>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-edge bg-card p-4 transition-colors hover:border-line/50 sm:p-5">
      {project.image && (
        <div className="mb-4 aspect-[16/10] w-full overflow-hidden rounded-xl border border-edge bg-bg">
          <img
            src={project.image}
            alt={project.imageAlt ?? project.name}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
          />
        </div>
      )}
      <h3 className="font-display text-lg font-bold tracking-tight text-ink">{project.name}</h3>
      <p className="mt-1 text-sm font-medium uppercase tracking-[0.08em] text-muted">
        {project.type}
      </p>
      <p className="mt-2.5 flex-1 text-base leading-relaxed text-muted">{project.summary}</p>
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
    </article>
  );
}

// One project card on the desktop journey line. Cards alternate left and right.
function ProjectRow({ project, index }: { project: Project; index: number }) {
  const side: StopSide = index % 2 === 0 ? 'right' : 'left';
  return (
    <li
      key={project.name}
      className="relative lg:grid lg:grid-cols-2 lg:gap-x-20 lg:pb-10 lg:last:pb-0"
    >
      <StopNode className="hidden lg:block lg:top-7" />
      <StopConnector side={side} className="lg:top-[27px]" />
      <Reveal className={side === 'left' ? 'lg:col-start-1' : 'lg:col-start-2'}>
        <ProjectCard project={project} />
      </Reveal>
    </li>
  );
}

export default function App() {
  return (
    <div className="relative isolate min-h-screen bg-bg font-body text-ink">
      <div aria-hidden="true" className="space-bg pointer-events-none fixed inset-0 z-0" />
      <Journey3D />
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[1] bg-bg/55 lg:bg-bg/45" />
      <a
        href="#client"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-card focus:px-4 focus:py-2 focus:font-medium"
      >
        Skip to content
      </a>

      <div className="relative z-10 mx-auto w-full max-w-[680px] px-5 pb-12 sm:px-8 lg:max-w-6xl lg:px-10">
        <header className="flex items-center justify-between gap-3 pt-5">
          <a
            href="#top"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-ink font-display text-sm font-bold tracking-wide text-bg"
            aria-label="Peterpaul Emmanuel Akintoye, back to top"
          >
            PE
          </a>
          <p className="inline-flex items-center gap-2 rounded-full border border-edge bg-card px-3.5 py-1.5 text-sm font-medium text-ok">
            <span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full bg-ok" />
            {hero.badge}
          </p>
        </header>

        <main id="top">
          <section className="flex flex-col items-center pt-10 text-center">
            <Reveal className="flex w-full flex-col items-center">
              <ProfilePhoto />
              <h1 className="mt-5 max-w-3xl text-balance bg-linear-to-r from-ink via-ink to-line bg-clip-text pb-1 font-display text-[2.5rem] font-bold leading-[1.05] tracking-tight text-transparent sm:text-5xl lg:text-6xl">
                {hero.name}
              </h1>
              <p className="mt-3 text-xl text-muted sm:text-2xl">{hero.role}</p>
              <p className="mt-4 max-w-lg text-base leading-relaxed text-muted">{hero.line}</p>

              <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                <a href={contact.mailto} className={actionClass}>
                  <MailIcon />
                  Send request
                </a>
              </div>

              <div className="mt-6">
                <SocialLinks />
              </div>
            </Reveal>
          </section>

          {/* The journey line starts below the hero. Centred on desktop, left on phones. */}
          <div
            aria-hidden="true"
            className="ml-[9px] mt-2 h-10 w-0.5 bg-linear-to-b from-line/0 to-line lg:mx-auto lg:h-16"
          />

          <ol className="journey relative ml-[9px] border-l-2 border-line lg:ml-0 lg:border-l-0">
            <Stop id="client" number="01" name="Client" heading="About me" side="left">
              <p className="text-base leading-relaxed text-muted">{about.summary}</p>
              <p className="mt-4 text-base leading-relaxed text-muted">{about.stack}</p>
              <TechMarquee />
            </Stop>

            <Stop id="gateway" number="02" name="API gateway" heading="What I work with" side="right">
              <TechGrid />
            </Stop>

            <Stop id="services" number="03" name="Service layer" heading="What I've built" side="left" wide>
              <ol className="grid gap-4 lg:gap-0">
                {projects.map((project, index) => (
                  <ProjectRow key={project.name} project={project} index={index} />
                ))}
              </ol>
            </Stop>

            <Stop id="queue" number="04" name="Queue &amp; workers" heading="Work that happens later" side="right">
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
                    <p className="text-sm font-medium uppercase tracking-[0.08em] text-muted">
                      AVA case study
                    </p>
                    <h3 className="mt-0.5 font-display text-lg font-bold tracking-tight text-ink">
                      {avaCase.title}
                    </h3>
                  </div>
                </div>

                <AvaDiagram />
              </article>
            </Stop>

            <Stop id="database" number="05" name="Database" heading="Stored records (Experience)" side="left">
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
                          <p className="text-sm text-muted">{job.period}</p>
                        </div>
                        <p className="mt-0.5 text-[15px] text-muted">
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
                <p className="mx-auto mt-2 max-w-md text-base leading-relaxed text-muted">
                  Open to backend and full-stack roles. Send a request and I will reply by email.
                </p>
                <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                  <a href={contact.mailto} className={actionClass}>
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

        <footer className="pt-10 text-center text-sm text-muted">
          Peterpaul Emmanuel Akintoye © {new Date().getFullYear()}
        </footer>
      </div>
    </div>
  );
}
