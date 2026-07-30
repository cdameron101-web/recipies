import { site } from "@/lib/site";

export default function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="border-b border-border py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="section-label">About</p>
            <h2
              id="about-heading"
              className="font-display mt-4 text-3xl font-bold tracking-tight sm:text-4xl"
            >
              Professional. Quiet. Precise.
            </h2>
          </div>

          <div className="space-y-5 text-base leading-relaxed text-muted">
            {site.bio.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>

        <div className="mt-16">
          <h3 className="section-label">Skills</h3>
          <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4" role="list">
            {site.skills.map((skill) => (
              <li
                key={skill}
                className="rounded-lg border border-border bg-surface/50 px-4 py-3 text-sm text-foreground/90"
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
