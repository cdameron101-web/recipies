"use client";

import { useEffect, useState } from "react";
import ProjectMockup from "./ProjectMockup";

export default function ScreenshotGallery({ screenshots = [] }) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (screenshots.length <= 1) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % screenshots.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [screenshots.length]);

  if (screenshots.length === 0) return null;

  return (
    <section aria-label="Project screenshots" className="my-12">
      <p className="section-label">Screenshots</p>

      <div className="mt-4 overflow-hidden rounded-xl border border-border">
        <div className="relative aspect-[16/10]">
          {screenshots.map((shot, index) => (
            <div
              key={shot.caption}
              className={`absolute inset-0 transition-opacity duration-500 ${
                index === activeIndex ? "opacity-100" : "opacity-0"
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
      </div>

      {screenshots.length > 1 && (
        <div className="mt-3 flex gap-2">
          {screenshots.map((shot, index) => (
            <button
              key={shot.caption}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`Show: ${shot.caption}`}
              aria-current={index === activeIndex ? "true" : undefined}
              className={`h-1.5 rounded-full transition-all ${
                index === activeIndex ? "w-6 bg-accent" : "w-1.5 bg-border"
              }`}
            />
          ))}
        </div>
      )}
    </section>
  );
}
