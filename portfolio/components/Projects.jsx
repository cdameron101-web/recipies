"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { site } from "@/lib/site";
import ProjectCard from "./ProjectCard";

export default function Projects({ projects = [] }) {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const scrollContainerRef = useRef(null);
  const [maxScroll, setMaxScroll] = useState(0);
  const [translateX, setTranslateX] = useState(0);
  const [isDesktop, setIsDesktop] = useState(false);

  const updateMetrics = useCallback(() => {
    const desktop = window.matchMedia("(min-width: 1024px)").matches;
    setIsDesktop(desktop);

    if (trackRef.current && scrollContainerRef.current) {
      const trackWidth = trackRef.current.scrollWidth;
      const viewWidth = scrollContainerRef.current.offsetWidth;
      setMaxScroll(Math.max(0, trackWidth - viewWidth));
    }
  }, []);

  useEffect(() => {
    updateMetrics();
    window.addEventListener("resize", updateMetrics);
    return () => window.removeEventListener("resize", updateMetrics);
  }, [updateMetrics, projects]);

  useEffect(() => {
    if (!isDesktop) return;

    const onScroll = () => {
      const section = sectionRef.current;
      if (!section || maxScroll === 0) return;

      const rect = section.getBoundingClientRect();
      const sectionTop = window.scrollY + rect.top;
      const scrollDistance = section.offsetHeight - window.innerHeight;
      const progress = Math.min(
        1,
        Math.max(0, (window.scrollY - sectionTop) / scrollDistance)
      );

      setTranslateX(progress * maxScroll);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [isDesktop, maxScroll]);

  const handleKeyDown = useCallback((event) => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const scrollAmount = 440;

    if (event.key === "ArrowRight") {
      event.preventDefault();
      container.scrollBy({ left: scrollAmount, behavior: "smooth" });
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      container.scrollBy({ left: -scrollAmount, behavior: "smooth" });
    }
  }, []);

  const sectionHeight =
    isDesktop && maxScroll > 0
      ? `calc(100vh + ${maxScroll}px)`
      : "auto";

  if (projects.length === 0) {
    return (
      <section
        id="projects"
        aria-labelledby="projects-heading"
        className="border-t border-purple-500/20 py-24"
      >
        <div className="mx-auto max-w-7xl px-6 text-center">
          <h2 id="projects-heading" className="text-3xl font-bold">
            Projects
          </h2>
          <p className="mt-4 text-muted">
            Loading GitHub projects…{" "}
            <a href={site.github.url} className="text-accent underline">
              View profile
            </a>
          </p>
        </div>
      </section>
    );
  }

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-t border-purple-500/20 py-24"
    >
      <div className="mx-auto mb-12 max-w-7xl px-6">
        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-accent">
          Projects
        </p>
        <h2
          id="projects-heading"
          className="max-w-3xl text-4xl font-extrabold tracking-tight sm:text-5xl"
        >
          GitHub case studies
        </h2>
        <p className="mt-4 max-w-2xl text-muted">
          Each project is a mini case study — goal, process, solution, and a
          director&apos;s note. Sourced from{" "}
          <a
            href={site.github.url}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-accent underline-offset-4 hover:underline"
          >
            @{site.github.username}
          </a>
          . Swipe, scroll, or use arrow keys to browse.
        </p>
      </div>

      <div className="lg:hidden">
        <div
          ref={scrollContainerRef}
          role="region"
          aria-label="GitHub project gallery"
          tabIndex={0}
          onKeyDown={handleKeyDown}
          className="flex snap-x snap-mandatory flex-wrap gap-6 overflow-x-auto px-6 pb-4 [-ms-overflow-style:none] [scrollbar-width:none] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent [&::-webkit-scrollbar]:hidden"
        >
          {projects.map((project, index) => (
            <div key={project.slug} className="snap-start">
              <ProjectCard project={project} index={index} priority={index < 2} />
            </div>
          ))}
        </div>
      </div>

      <div
        ref={sectionRef}
        className="relative hidden lg:block"
        style={{ height: sectionHeight }}
      >
        <div className="sticky top-0 flex h-screen items-center overflow-hidden">
          <div
            ref={scrollContainerRef}
            role="region"
            aria-label="GitHub project gallery"
            tabIndex={0}
            onKeyDown={handleKeyDown}
            className="w-full overflow-hidden px-6 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          >
            <div
              ref={trackRef}
              className="flex gap-8 will-change-transform"
              style={{ transform: `translateX(-${translateX}px)` }}
            >
              {projects.map((project, index) => (
                <ProjectCard
                  key={project.slug}
                  project={project}
                  index={index}
                  priority={index < 2}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
