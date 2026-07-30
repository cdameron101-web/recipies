import Link from "next/link";
import ProjectMockup from "./ProjectMockup";

export default function ProjectCard({ project, index, priority = false }) {
  const screenshot = project.caseStudy?.screenshots?.[0];
  const variant = screenshot?.variant ?? "default";
  const overlay = screenshot?.overlay ?? project.title;

  return (
    <article
      className="group glass-panel flex flex-col overflow-hidden rounded-xl transition-all hover:border-accent/30"
      aria-labelledby={`project-title-${project.slug}`}
    >
      <Link
        href={`/projects/${project.slug}`}
        className="flex h-full flex-col focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        <div className="relative aspect-[16/10] overflow-hidden border-b border-border">
          <ProjectMockup
            overlay={overlay}
            variant={variant}
            compact
            className="h-full w-full transition-transform duration-300 group-hover:scale-[1.02]"
          />
          {project.language && (
            <span className="absolute right-3 top-3 rounded-md bg-background/80 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-accent backdrop-blur-sm">
              {project.language}
            </span>
          )}
        </div>

        <div className="flex flex-1 flex-col p-5">
          <p className="text-xs text-muted">{project.year}</p>
          <h3
            id={`project-title-${project.slug}`}
            className="font-display mt-1 text-lg font-bold tracking-tight group-hover:text-accent"
          >
            {project.title}
          </h3>
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">
            {project.description}
          </p>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {project.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="rounded-md bg-background/60 px-2 py-0.5 text-[11px] font-medium text-muted"
              >
                {tag}
              </span>
            ))}
          </div>
          <span className="mt-4 text-sm font-medium text-accent">
            Case study →
          </span>
        </div>
      </Link>
      <span className="sr-only">
        Project {index + 1}: {project.title}
      </span>
    </article>
  );
}
