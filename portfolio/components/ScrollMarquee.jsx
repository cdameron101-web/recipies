"use client";

export default function ScrollMarquee({ items, className = "" }) {
  const doubled = [...items, ...items];

  return (
    <div
      className={`overflow-hidden whitespace-nowrap ${className}`}
      aria-hidden="true"
    >
      <div className="animate-marquee inline-flex gap-8">
        {doubled.map((item, index) => (
          <span
            key={`${item}-${index}`}
            className="text-sm font-medium uppercase tracking-[0.3em] text-muted"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
