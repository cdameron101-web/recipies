import { site } from "@/lib/site";

export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-t border-purple-500/20 bg-surface/40 py-24 backdrop-blur-sm"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-24">
          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-accent">
              About Me
            </p>
            <h2
              id="about-heading"
              className="text-4xl font-extrabold tracking-tight sm:text-5xl"
            >
              Professional. Funny. Quiet. Man of few words.
            </h2>
          </div>

          <div className="space-y-6 text-lg leading-relaxed text-muted">
            {site.bio.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>

        <div className="mt-20">
          <h3 className="mb-8 text-sm font-semibold uppercase tracking-[0.25em] text-muted">
            Skills & Tools
          </h3>
          <ul
            className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3"
            role="list"
          >
            {site.skills.map((skill) => (
              <li
                key={skill}
                className="rounded-lg border border-border bg-background px-5 py-4 text-sm font-medium transition-colors hover:border-accent/50"
              >
                {skill}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
