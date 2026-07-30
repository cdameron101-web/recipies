import HeroScene from "@/components/hero/HeroScene";
import { site } from "@/lib/site";

export default function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="hero-section relative min-h-[92vh] overflow-hidden border-b border-border"
    >
      <HeroScene />

      <div className="hero-grid pointer-events-none absolute inset-0 opacity-30" aria-hidden="true" />

      <div className="relative z-10 mx-auto flex min-h-[92vh] max-w-6xl flex-col justify-center px-6 py-28">
        <p className="section-label animate-fade-up">{site.title}</p>

        <h1
          id="hero-heading"
          className="font-display animate-fade-up mt-6 max-w-3xl text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl"
          style={{ animationDelay: "0.05s" }}
        >
          {site.name}
        </h1>

        <p
          className="animate-fade-up mt-6 max-w-2xl text-lg leading-relaxed text-muted"
          style={{ animationDelay: "0.1s" }}
        >
          {site.tagline} I build AI systems, database pipelines, and full-stack
          applications — quiet in meetings, precise in production.
        </p>

        <div
          className="animate-fade-up mt-10 flex flex-wrap gap-3"
          style={{ animationDelay: "0.15s" }}
        >
          <a
            href="#projects"
            className="pointer-events-auto rounded-lg bg-accent px-6 py-2.5 text-sm font-semibold text-slate-950 transition-opacity hover:opacity-90"
          >
            View projects
          </a>
          <a
            href={site.github.orgUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="pointer-events-auto rounded-lg border border-border bg-background/40 px-6 py-2.5 text-sm font-semibold text-foreground backdrop-blur-sm transition-colors hover:border-accent/40 hover:text-accent"
          >
            GitHub profile
          </a>
        </div>

        <ul
          className="animate-fade-up mt-16 flex flex-wrap gap-3"
          style={{ animationDelay: "0.2s" }}
          role="list"
        >
          {site.roles.map((role) => (
            <li
              key={role}
              className="rounded-full border border-border bg-surface/80 px-4 py-1.5 text-xs font-medium text-muted backdrop-blur-sm"
            >
              {role}
            </li>
          ))}
        </ul>

        <p
          className="animate-fade-up mt-12 text-xs uppercase tracking-[0.25em] text-muted/70"
          style={{ animationDelay: "0.25s" }}
          aria-hidden="true"
        >
          Move cursor to explore
        </p>
      </div>
    </section>
  );
}
