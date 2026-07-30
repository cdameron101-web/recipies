"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

export default function ScreenshotGallery({ screenshots = [] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef(null);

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
      <h2 className="mb-8 text-sm font-semibold uppercase tracking-[0.25em] text-accent">
        Screenshots
      </h2>

      <div
        ref={containerRef}
        className="relative overflow-hidden rounded-2xl border border-border/50 shadow-2xl shadow-purple-500/20"
      >
        <div className="relative aspect-[16/10] w-full">
          {screenshots.map((shot, index) => (
            <div
              key={shot.caption}
              className={`absolute inset-0 transition-all duration-700 ease-out ${
                index === activeIndex
                  ? "z-10 scale-100 opacity-100"
                  : "z-0 scale-105 opacity-0"
              }`}
              aria-hidden={index !== activeIndex}
            >
              <Image
                src={shot.src}
                alt={shot.caption}
                fill
                sizes="(max-width: 896px) 100vw, 896px"
                className="object-cover"
                priority={index === 0}
              />

              <div className="absolute inset-0 bg-gradient-to-t from-purple-950/90 via-turquoise-950/40 to-transparent" />

              <div className="absolute inset-0 flex items-end p-8 sm:p-12">
                <div>
                  <p
                    className="text-4xl font-extrabold tracking-tight text-white sm:text-6xl lg:text-7xl"
                    style={{
                      textShadow:
                        "0 4px 24px rgba(0,0,0,0.8), 0 0 60px rgba(124,58,237,0.6), 0 0 80px rgba(6,182,212,0.4)",
                    }}
                  >
                    {shot.overlay}
                  </p>
                  <p className="mt-3 text-sm font-medium text-turquoise-200/90 sm:text-base">
                    {shot.caption}
                  </p>
                </div>
              </div>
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
                : "border-border/50 opacity-70 hover:opacity-100"
            }`}
          >
            <Image
              src={shot.src}
              alt=""
              fill
              sizes="200px"
              className="object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-purple-950/80 to-transparent" />
            <span
              className="absolute bottom-2 left-2 text-xs font-bold text-white"
              style={{ textShadow: "0 2px 8px rgba(0,0,0,0.9)" }}
            >
              {shot.overlay}
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
