import Link from "next/link";
import ScreenshotGallery from "./ScreenshotGallery";

function CaseStudyBlock({ label, children }) {
  return (
    <section className="border-t border-border/40 py-12">
      <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-turquoise-400">
        {label}
      </p>
      <div className="text-lg leading-relaxed text-muted">{children}</div>
    </section>
  );
}

export default function CaseStudy({ project }) {
  const cs = project.caseStudy;
  const liveUrl = cs.liveUrl || project.link;
  const githubUrl = project.github;

  return (
    <article>
      <header className="mb-12">
        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-purple-400">
          Case Study · {project.year}
        </p>
        <h1
          className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl"
          style={{
            textShadow: "0 0 40px rgba(124,58,237,0.25)",
          }}
        >
          {cs.title}
        </h1>
        <p className="mt-4 text-xl font-medium text-turquoise-300/90">
          {cs.subtitle}
        </p>
        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted">
          {cs.tagline}
        </p>

        <div className="mt-8 flex flex-wrap gap-4">
          {liveUrl ? (
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-gradient-to-r from-turquoise-500 to-purple-600 px-8 py-3 text-sm font-bold uppercase tracking-wider text-white shadow-lg shadow-purple-500/30 transition-transform hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-turquoise-400"
            >
              Live site →
            </a>
          ) : (
            <span className="rounded-full border border-border/60 px-8 py-3 text-sm font-medium text-muted">
              Live demo — available on request
            </span>
          )}
          {githubUrl && (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-turquoise-400/50 px-8 py-3 text-sm font-bold uppercase tracking-wider text-turquoise-300 transition-colors hover:border-turquoise-400 hover:bg-turquoise-400/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-turquoise-400"
            >
              View code on GitHub →
            </a>
          )}
        </div>
      </header>

      <ScreenshotGallery screenshots={cs.screenshots} />

      <CaseStudyBlock label="The Goal">
        <p>{cs.goal}</p>
      </CaseStudyBlock>

      <CaseStudyBlock label="My Approach">
        <p>{cs.approach}</p>
      </CaseStudyBlock>

      <CaseStudyBlock label="The Process">
        <ol className="space-y-4" role="list">
          {cs.process.map((step, i) => (
            <li key={step} className="flex gap-4">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-turquoise-500/30 to-purple-600/30 text-sm font-bold text-turquoise-300">
                {i + 1}
              </span>
              <span className="pt-1">{step}</span>
            </li>
          ))}
        </ol>
      </CaseStudyBlock>

      <CaseStudyBlock label="The Solution">
        <p className="mb-6">{cs.solution}</p>
        <div className="rounded-xl border border-purple-500/30 bg-gradient-to-br from-purple-950/40 to-turquoise-950/30 p-6">
          <p className="text-sm font-semibold uppercase tracking-wider text-purple-300">
            Final result
          </p>
          <p className="mt-2 text-foreground">{cs.outcome}</p>
        </div>
      </CaseStudyBlock>

      <section className="border-t border-border/40 py-12">
        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-turquoise-400">
          Technologies
        </p>
        <ul className="flex flex-wrap gap-3" role="list">
          {cs.technologies.map((tech) => (
            <li
              key={tech}
              className="rounded-full border border-border/50 bg-surface/50 px-4 py-2 text-sm font-medium backdrop-blur-sm transition-colors hover:border-turquoise-400/50 hover:text-turquoise-300"
            >
              {tech}
            </li>
          ))}
        </ul>
      </section>

      <section
        aria-labelledby="directors-note"
        className="my-12 rounded-2xl border border-purple-500/40 bg-gradient-to-br from-purple-950/50 via-background/80 to-turquoise-950/50 p-8 sm:p-10"
      >
        <p
          id="directors-note"
          className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-purple-300"
        >
          Director&apos;s Note
        </p>
        <blockquote className="text-xl font-medium leading-relaxed italic text-foreground/90">
          &ldquo;{cs.directorsNote}&rdquo;
        </blockquote>
        <footer className="mt-4 text-sm text-muted">— Christopher Dameron</footer>
      </section>

      <div className="flex flex-wrap gap-4 border-t border-border/40 pt-12">
        <Link
          href="/#projects"
          className="text-sm font-semibold text-muted transition-colors hover:text-turquoise-300"
        >
          ← All projects
        </Link>
        {githubUrl && (
          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-auto rounded-full bg-gradient-to-r from-turquoise-500 to-purple-600 px-6 py-3 text-sm font-bold uppercase tracking-wider text-white shadow-lg shadow-purple-500/20 transition-opacity hover:opacity-90"
          >
            View code on GitHub
          </a>
        )}
      </div>
    </article>
  );
}
