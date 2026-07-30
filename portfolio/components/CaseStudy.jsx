import Link from "next/link";
import ScreenshotGallery from "./ScreenshotGallery";

function CaseStudyBlock({ label, children }) {
  return (
    <section className="border-t border-border py-10">
      <p className="section-label">{label}</p>
      <div className="mt-4 text-base leading-relaxed text-muted">{children}</div>
    </section>
  );
}

export default function CaseStudy({ project }) {
  const cs = project.caseStudy;
  const liveUrl = cs.liveUrl || project.link;
  const githubUrl = project.github;

  return (
    <article>
      <header className="mb-10">
        <p className="section-label">
          Case study · {project.year}
          {project.language ? ` · ${project.language}` : ""}
        </p>
        <h1 className="font-display mt-4 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
          {cs.title}
        </h1>
        <p className="mt-3 text-lg text-accent">{cs.subtitle}</p>
        <p className="mt-5 max-w-3xl text-muted">{cs.tagline}</p>

        <div className="mt-8 flex flex-wrap gap-3">
          {liveUrl ? (
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg bg-accent px-6 py-2.5 text-sm font-semibold text-slate-950 hover:opacity-90"
            >
              Live site →
            </a>
          ) : null}
          {githubUrl && (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-border px-6 py-2.5 text-sm font-semibold transition-colors hover:border-accent/40 hover:text-accent"
            >
              View code on GitHub →
            </a>
          )}
        </div>
      </header>

      <ScreenshotGallery screenshots={cs.screenshots} />

      <CaseStudyBlock label="Goal">
        <p>{cs.goal}</p>
      </CaseStudyBlock>

      <CaseStudyBlock label="Approach">
        <p>{cs.approach}</p>
      </CaseStudyBlock>

      <CaseStudyBlock label="Process">
        <ol className="space-y-3" role="list">
          {cs.process.map((step, i) => (
            <li key={step} className="flex gap-3">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-accent/10 text-xs font-bold text-accent">
                {i + 1}
              </span>
              <span>{step}</span>
            </li>
          ))}
        </ol>
      </CaseStudyBlock>

      <CaseStudyBlock label="Solution">
        <p className="mb-4">{cs.solution}</p>
        <div className="glass-panel rounded-xl p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-accent">
            Result
          </p>
          <p className="mt-2 text-foreground/90">{cs.outcome}</p>
        </div>
      </CaseStudyBlock>

      <section className="border-t border-border py-10">
        <p className="section-label">Technologies</p>
        <ul className="mt-4 flex flex-wrap gap-2" role="list">
          {cs.technologies.map((tech) => (
            <li
              key={tech}
              className="rounded-lg border border-border px-3 py-1.5 text-sm text-muted"
            >
              {tech}
            </li>
          ))}
        </ul>
      </section>

      <section className="glass-panel my-10 rounded-xl p-6 sm:p-8">
        <p className="section-label">Director&apos;s note</p>
        <blockquote className="mt-4 text-lg leading-relaxed text-foreground/90">
          &ldquo;{cs.directorsNote}&rdquo;
        </blockquote>
        <footer className="mt-3 text-sm text-muted">— Christopher Dameron</footer>
      </section>

      <div className="flex flex-wrap items-center gap-4 border-t border-border pt-8">
        <Link href="/#projects" className="text-sm text-muted hover:text-accent">
          ← All projects
        </Link>
        {githubUrl && (
          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-auto rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-slate-950 hover:opacity-90"
          >
            View on GitHub
          </a>
        )}
      </div>
    </article>
  );
}
