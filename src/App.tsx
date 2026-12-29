import { useState } from 'react';
import {
  about,
  asset,
  blueprint,
  contact,
  hero,
  history,
  howIWork,
} from './content/portfolio';
import { Chapter } from './ui/Chapter';
import { ChapterMenu } from './ui/ChapterMenu';
import { ExperienceRail } from './ui/Experience';
import { GridBackground } from './ui/GridBackground';
import { TechMarquee } from './ui/Logos';
import { PremarkStory } from './ui/Premark';
import { ProjectsRail } from './ui/Projects';
import { Reveal } from './ui/Reveal';
import { SkillsMap } from './ui/Skills';
import { GithubIcon, MailIcon, SocialLinks } from './ui/SocialLinks';
import { SystemBlueprint } from './ui/SystemBlueprint';

const actionClass =
  'inline-flex items-center gap-2 rounded-lg bg-ink px-5 py-3 font-display text-sm font-semibold text-bg transition-colors hover:bg-line';

// Square photo with initials as a fallback until public/profile.jpg is there.
function ProfilePhoto() {
  const [failed, setFailed] = useState(false);
  const frame =
    'flex h-28 w-28 shrink-0 items-center justify-center overflow-hidden border-2 border-ink bg-bg sm:h-36 sm:w-36';

  if (failed) {
    return (
      <div role="img" aria-label="Peterpaul Emmanuel Akintoye" className={frame}>
        <span aria-hidden="true" className="font-display text-3xl font-bold tracking-wide text-ink">
          PE
        </span>
      </div>
    );
  }

  return (
    <div className={frame}>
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

// Chapter 01: a browser window. The request line starts below it.
function Hero() {
  return (
    <section id="hero" className="relative z-10 scroll-mt-16 pt-8 lg:pt-12">
      <div className="mx-auto w-full max-w-4xl px-5 lg:px-10">
        <Reveal variant="zoom">
          <div className="overflow-hidden border border-ink bg-card shadow-[6px_6px_0_0_var(--shadow-hard)]">
            <div className="flex items-center gap-3 border-b border-ink bg-bg px-4 py-2.5">
              <span aria-hidden="true" className="flex shrink-0 gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full border border-ink" />
                <span className="h-2.5 w-2.5 rounded-full border border-ink" />
                <span className="h-2.5 w-2.5 rounded-full border border-ink" />
              </span>
              <span className="min-w-0 flex-1 truncate border border-edge bg-card px-3 py-1 font-mono text-xs text-muted">
                peterpaul · under the hood
              </span>
            </div>

            <div className="grid gap-6 p-5 sm:grid-cols-[auto_1fr] sm:items-center sm:p-8">
              <Reveal variant="zoom" delay={100} className="justify-self-start">
                <ProfilePhoto />
              </Reveal>
              <div className="min-w-0">
                <Reveal variant="fade" delay={120}>
                  <p className="inline-flex items-center gap-2 border border-ok/40 bg-ok/10 px-2.5 py-1 font-mono text-[11px] font-medium text-ok">
                    <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-ok" />
                    {hero.badge}
                  </p>
                </Reveal>
                <Reveal variant="float" delay={180} className="mt-3">
                  <h1 className="font-display text-3xl font-extrabold leading-[1.05] tracking-tight text-ink sm:text-4xl lg:text-5xl">
                    {hero.name}
                  </h1>
                </Reveal>
                <Reveal variant="float" delay={230} className="mt-2">
                  <p className="font-mono text-sm text-muted">{hero.role}</p>
                </Reveal>
                <Reveal variant="fade" delay={280} className="mt-3">
                  <p className="text-base leading-relaxed text-muted">{hero.line}</p>
                </Reveal>
                <Reveal variant="float" delay={330} className="mt-5">
                  <div className="flex flex-wrap items-center gap-3">
                    <a href={contact.mailto} className={actionClass}>
                      <MailIcon />
                      Send request
                    </a>
                    <SocialLinks />
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      <div aria-hidden="true" className="relative h-14 lg:h-20">
        <span className="absolute inset-y-0 left-5 w-0.5 bg-line lg:left-1/2 lg:-translate-x-1/2" />
      </div>
    </section>
  );
}

// Chapter 03: commit-history timeline built from the experience and education entries.
function StartChapterBody() {
  return (
    <div>
      <Reveal variant="float">
        <blockquote className="border-l-2 border-ink pl-4 font-display text-xl font-semibold leading-snug tracking-tight text-ink sm:text-2xl">
          “I got into programming because I wanted to build systems that solve my own problems. Now I want to build systems that solve real-world problems.”
        </blockquote>
      </Reveal>

      <Reveal variant="fade" className="mt-7">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
          Commit history
        </p>
      </Reveal>
      <ol className="mt-3 border-l border-edge pl-5">
        {history.map((entry, i) => (
          <Reveal
            key={`${entry.org}-${i}`}
            as="li"
            variant="left"
            delay={i * 90}
            className="relative pb-5 last:pb-0"
          >
            <span
              aria-hidden="true"
              className={`absolute -left-[25px] top-1.5 h-2.5 w-2.5 border-2 ${
                entry.kind === 'education'
                  ? 'border-ink bg-ink'
                  : 'border-line bg-bg'
              }`}
            />
            <p className="font-mono text-[11px] text-muted">{entry.period}</p>
            <p className="mt-0.5 text-[15px] font-semibold leading-snug text-ink">
              {entry.role}
            </p>
            <p className="mt-0.5 text-sm leading-snug text-muted">
              {entry.org}
              {entry.note ? ` · ${entry.note}` : ''}
              {entry.kind === 'education' ? ' · education' : ''}
            </p>
          </Reveal>
        ))}
      </ol>
    </div>
  );
}

// Chapter 08: quiet, full-width statement.
function HowIWork() {
  return (
    <section
      id="how"
      className="relative z-10 scroll-mt-16 border-y border-ink bg-card py-16 lg:py-24"
    >
      <div className="mx-auto max-w-4xl px-5 text-center lg:px-10">
        <Reveal variant="fade">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-line">
            08 / How I work
          </p>
        </Reveal>
        <Reveal variant="zoom" delay={90} className="mt-5">
          <blockquote className="text-balance font-display text-2xl font-semibold leading-snug tracking-tight text-ink sm:text-3xl lg:text-4xl">
            “{howIWork}”
          </blockquote>
        </Reveal>
      </div>
    </section>
  );
}

// Chapter 10: a 200 OK response panel.
function ContactPanel() {
  return (
    <Reveal variant="float">
      <div className="overflow-hidden border border-ink bg-card">
        <Reveal variant="fade" delay={80}>
          <div className="flex items-center justify-between gap-3 border-b border-ink bg-bg px-4 py-2.5 font-mono text-xs">
            <span className="font-semibold text-ok">200 OK</span>
            <span className="text-muted">response</span>
          </div>
        </Reveal>
        <div className="p-5 sm:p-6">
          <Reveal variant="float" delay={140}>
            <p className="text-base leading-relaxed text-muted">
              Open to backend and full-stack roles. Send a request and I will reply by email.
            </p>
          </Reveal>
          <Reveal variant="float" delay={200} className="mt-5">
            <div className="flex flex-wrap items-center gap-3">
              <a href={contact.mailto} className={actionClass}>
                <MailIcon />
                Send request
              </a>
              <a
                href={contact.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-ink px-5 py-3 font-display text-sm font-semibold text-ink transition-colors hover:border-line hover:text-line"
              >
                <GithubIcon />
                GitHub
              </a>
            </div>
          </Reveal>
          <Reveal variant="fade" delay={260} className="mt-5">
            <p className="break-words font-mono text-sm">
              <a
                href={contact.mailto}
                className="text-ink underline decoration-line/50 underline-offset-4 hover:decoration-line"
              >
                {contact.email}
              </a>
            </p>
          </Reveal>
          <Reveal variant="float" delay={310} className="mt-5">
            <div className="border-t border-edge pt-4">
              <SocialLinks />
            </div>
          </Reveal>
        </div>
      </div>
    </Reveal>
  );
}

export default function App() {
  return (
    <div className="min-h-screen font-body text-ink">
      <GridBackground />

      <a
        href="#hero"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-card focus:px-4 focus:py-2 focus:font-medium"
      >
        Skip to content
      </a>

      <ChapterMenu />

      <main className="relative z-10">
        <Hero />

        <Chapter id="about" number="02" label="About me" heading="About me" side="left" variant="left">
          <Reveal variant="float">
            <p className="text-base leading-relaxed text-muted">{about.summary}</p>
          </Reveal>
          <div className="mt-5">
            <Reveal variant="right" delay={110}>
              <TechMarquee />
            </Reveal>
          </div>
        </Chapter>

        <Chapter id="start" number="03" label="How I started" heading="How I started" side="right" variant="right">
          <StartChapterBody />
        </Chapter>

        <Chapter id="skills" number="04" label="Skills" heading="Skills" side="left" variant="float">
          <SkillsMap />
        </Chapter>

        <ProjectsRail />

        <Chapter
          id="premark"
          number="06"
          label="Behind the scenes"
          heading="Behind the scenes: premark"
          side="right"
          variant="zoom"
        >
          <PremarkStory />
        </Chapter>

        <Chapter
          id="system"
          number="07"
          label="System design"
          heading="Attendance system blueprint"
          side="left"
          variant="fade"
          aside={
            <span className="inline-flex items-center gap-1.5 border border-line px-2 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-line">
              <span aria-hidden="true" className="h-1.5 w-1.5 bg-line" />
              {blueprint.status}
            </span>
          }
        >
          <SystemBlueprint />
        </Chapter>

        <HowIWork />

        <ExperienceRail />

        <Chapter id="contact" number="10" label="Contact" heading="Send a request" side="right" variant="right">
          <ContactPanel />
        </Chapter>
      </main>

      <footer className="relative z-10 border-t border-edge py-8 text-center font-mono text-xs text-muted">
        <p>Peterpaul Emmanuel Akintoye © {new Date().getFullYear()}</p>
      </footer>
    </div>
  );
}
