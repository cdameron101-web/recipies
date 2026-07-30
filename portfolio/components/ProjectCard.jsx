import Image from "next/image";
import Link from "next/link";

export default function ProjectCard({ project, index, priority = false }) {
  const hasLive = Boolean(project.link || project.caseStudy?.liveUrl);

  return (
    <article
      className="group relative flex w-[min(85vw,420px)] shrink-0 flex-col overflow-hidden rounded-2xl border border-purple-500/25 bg-surface/80 shadow-lg shadow-purple-900/20 backdrop-blur-sm transition-all hover:-translate-y-1 hover:border-turquoise-400/40 hover:shadow-turquoise-500/10 focus-within:-translate-y-1 lg:w-[420px]"
      aria-labelledby={`project-title-${project.slug}`}
    >
      <Link
        href={`/projects/${project.slug}`}
        className="flex h-full flex-col focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-turquoise-400"
        tabIndex={0}
        aria-describedby={`project-desc-${project.slug}`}
      >
        <div className="relative aspect-[16/10] overflow-hidden bg-background">
          <Image
            src={project.image}
            alt=""
            fill
            sizes="(max-width: 768px) 85vw, 420px"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            loading={priority ? "eager" : "lazy"}
            priority={priority}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-purple-950/80 via-transparent to-turquoise-950/20" />
          <span className="absolute left-4 top-4 rounded-full bg-background/90 px-3 py-1 text-xs font-bold uppercase tracking-wider text-turquoise-300 backdrop-blur-sm">
            {project.year}
          </span>
          {project.language && (
            <span className="absolute right-4 top-4 rounded-full bg-purple-600/90 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white backdrop-blur-sm">
              {project.language}
            </span>
          )}
          <p
            className="absolute bottom-4 left-4 right-4 text-lg font-extrabold text-white text-shadow-glow line-clamp-2"
            aria-hidden="true"
          >
            {project.title}
          </p>
        </div>

        <div className="flex flex-1 flex-col p-6">
          {project.subtitle && (
            <p className="mb-2 text-xs font-medium uppercase tracking-wider text-purple-300/80">
              {project.subtitle}
            </p>
          )}

          <h3
            id={`project-title-${project.slug}`}
            className="text-xl font-bold tracking-tight transition-colors group-hover:text-turquoise-300"
          >
            {project.title}
          </h3>

          <p
            id={`project-desc-${project.slug}`}
            className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted"
          >
            {project.description}
          </p>

          <div className="mb-3 mt-3 flex flex-wrap gap-2">
            {project.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="rounded-md border border-border/40 bg-background/50 px-2 py-0.5 text-xs font-medium text-muted"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="mt-auto flex items-center justify-between pt-4 text-sm font-semibold">
            <span className="text-turquoise-400" aria-hidden="true">
              Read case study →
            </span>
            {hasLive && (
              <span className="rounded-full bg-turquoise-500/20 px-2 py-0.5 text-xs text-turquoise-300">
                Live
              </span>
            )}
          </div>
        </div>
      </Link>

      <span className="sr-only">
        Project {index + 1}: {project.title}
      </span>
    </article>
  );
}
