"use client";

import { useEffect, useState } from "react";
import ProjectMockup from "./ProjectMockup";

export default function ScreenshotGallery({ screenshots = [] }) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (screenshots.length <= 1) return;

    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % screenshots.length);
    }, 4500);

    return () => clearInterval(interval);
  }, [screenshots.length]);

  if (screenshots.length === 0) return null;

  return (
    <section aria-label="Project screenshots" className="my-16">
      <h2 className="mb-8 text-sm font-semibold uppercase tracking-[0.25em] text-turquoise-400">
        Screenshots
      </h2>

      <div className="relative overflow-hidden rounded-2xl border border-purple-500/30 shadow-2xl shadow-purple-500/20">
        <div className="relative aspect-[16/10] w-full">
          {screenshots.map((shot, index) => (
            <div
              key={shot.caption}
              className={`absolute inset-0 transition-all duration-700 ease-out ${
                index === activeIndex
                  ? "z-10 scale-100 opacity-100"
                  : "z-0 scale-[1.02] opacity-0"
              }`}
              aria-hidden={index !== activeIndex}
            >
              <ProjectMockup
                overlay={shot.overlay}
                caption={shot.caption}
                variant={shot.variant}
                className="h-full w-full"
              />
            </div>
          ))}
        </div>

        {screenshots.length > 1 && (
          <div className="absolute bottom-4 right-4 z-20 flex gap-2">
            {screenshots.map((shot, index) => (
              <button
                key={shot.caption}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`Show screenshot: ${shot.caption}`}
                aria-current={index === activeIndex ? "true" : undefined}
                className={`h-2 rounded-full transition-all ${
                  index === activeIndex
                    ? "w-8 bg-turquoise-400"
                    : "w-2 bg-white/40 hover:bg-white/70"
                }`}
              />
            ))}
          </div>
        )}
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        {screenshots.map((shot, index) => (
          <button
            key={`thumb-${shot.caption}`}
            type="button"
            onClick={() => setActiveIndex(index)}
            className={`group relative aspect-video overflow-hidden rounded-xl border transition-all ${
              index === activeIndex
                ? "border-turquoise-400 ring-2 ring-turquoise-400/50"
                : "border-purple-500/30 opacity-70 hover:opacity-100"
            }`}
          >
            <ProjectMockup
              overlay={shot.overlay}
              variant={shot.variant}
              compact
              className="h-full w-full transition-transform duration-500 group-hover:scale-105"
            />
          </button>
        ))}
      </div>
    </section>
  );
}
