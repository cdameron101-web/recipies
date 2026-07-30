"use client";

import { useEffect, useRef } from "react";
import { site } from "@/lib/site";
import ScrollMarquee from "./ScrollMarquee";

export default function Hero() {
  const parallaxRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    const onScroll = () => {
      const scrollY = window.scrollY;
      if (parallaxRef.current) {
        parallaxRef.current.style.transform = `translateY(${scrollY * 0.35}px)`;
      }
      if (contentRef.current) {
        contentRef.current.style.transform = `translateY(${scrollY * -0.08}px)`;
        contentRef.current.style.opacity = `${Math.max(0, 1 - scrollY / 600)}`;
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative flex min-h-screen items-center overflow-hidden pt-24"
    >
      <div
        ref={parallaxRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 will-change-transform"
      >
        <div className="animate-gradient-shift absolute -left-32 top-20 h-[28rem] w-[28rem] rounded-full bg-turquoise-500/25 blur-3xl" />
        <div className="animate-gradient-shift absolute -right-20 bottom-32 h-80 w-80 rounded-full bg-purple-600/30 blur-3xl [animation-delay:2s]" />
        <div className="animate-float absolute left-1/2 top-1/3 h-64 w-64 -translate-x-1/2 rounded-full bg-gradient-to-br from-turquoise-400/15 to-purple-600/20 blur-2xl" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_70%,rgba(6,182,212,0.12),transparent_45%),radial-gradient(circle_at_70%_30%,rgba(124,58,237,0.15),transparent_50%)]" />
      </div>

      <div
        ref={contentRef}
        className="relative z-10 mx-auto w-full max-w-7xl px-6 py-20 will-change-transform"
      >
        <p className="animate-fade-up mb-6 text-sm font-semibold uppercase tracking-[0.25em] text-turquoise-400">
          {site.title}
        </p>

        <h1
          id="hero-heading"
          className="animate-fade-up max-w-4xl text-5xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl lg:text-8xl"
          style={{ animationDelay: "0.1s" }}
        >
          {site.name.split(" ")[0]}{" "}
          <span className="bg-gradient-to-r from-turquoise-400 via-cyan-300 to-purple-400 bg-clip-text text-transparent">
            {site.name.split(" ").slice(1).join(" ")}
          </span>
        </h1>

        <p
          className="animate-fade-up mt-8 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl"
          style={{ animationDelay: "0.2s" }}
        >
          {site.tagline} AI systems, database architecture, and full-stack apps —
          built by a quiet professional who prefers clean code over small talk.
        </p>

        <div
          className="animate-fade-up mt-10 flex flex-wrap gap-4"
          style={{ animationDelay: "0.3s" }}
        >
          <a
            href="#projects"
            className="rounded-full bg-gradient-to-r from-turquoise-500 to-purple-600 px-8 py-3 text-sm font-bold uppercase tracking-wider text-white shadow-lg shadow-purple-500/30 transition-transform hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-turquoise-400"
          >
            View case studies
          </a>
          <a
            href="#contact"
            className="rounded-full border border-purple-400/40 px-8 py-3 text-sm font-bold uppercase tracking-wider transition-colors hover:border-turquoise-400 hover:text-turquoise-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-turquoise-400"
          >
            Get in touch
          </a>
        </div>
      </div>

      <ScrollMarquee
        items={[...site.roles, "Python", "SQL", "GitHub", "APIs"]}
        className="absolute bottom-8 left-0 right-0 border-y border-purple-500/20 bg-background/30 py-4 backdrop-blur-sm"
      />
    </section>
  );
}
