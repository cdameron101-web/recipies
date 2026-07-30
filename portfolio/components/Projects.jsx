import { site } from "@/lib/site";
import ProjectCard from "./ProjectCard";

export default function Projects({ projects = [] }) {
  if (projects.length === 0) {
    return (
      <section id="projects" aria-labelledby="projects-heading" className="py-24">
        <div className="mx-auto max-w-6xl px-6 text-center">
          <h2 id="projects-heading" className="font-display text-3xl font-bold">
            Projects
          </h2>
          <p className="mt-4 text-muted">
            Loading projects…{" "}
            <a href={site.github.url} className="text-accent underline">
              View GitHub
            </a>
          </p>
        </div>
      </section>
    );
  }

  return (
    <section id="projects" aria-labelledby="projects-heading" className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <p className="section-label">Selected work</p>
        <h2
          id="projects-heading"
          className="font-display mt-4 text-3xl font-bold tracking-tight sm:text-4xl"
        >
          Recent projects
        </h2>
        <p className="mt-4 max-w-2xl text-muted">
          Featured work and projects from this month on{" "}
          <a
            href={site.github.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent hover:underline"
          >
            @{site.github.username}
          </a>
          . Each card links to a full case study.
        </p>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.slug}
              project={project}
              index={index}
              priority={index < 3}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
