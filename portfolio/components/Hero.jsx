import { site } from "@/lib/site";

export default function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative border-b border-border pt-32 pb-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <p className="section-label animate-fade-up">{site.title}</p>

        <h1
          id="hero-heading"
          className="font-display animate-fade-up mt-6 max-w-3xl text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl"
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
            className="rounded-lg bg-accent px-6 py-2.5 text-sm font-semibold text-slate-950 transition-opacity hover:opacity-90"
          >
            View projects
          </a>
          <a
            href={site.github.url}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg border border-border px-6 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-accent/40 hover:text-accent"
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
              className="rounded-full border border-border bg-surface px-4 py-1.5 text-xs font-medium text-muted"
            >
              {role}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
