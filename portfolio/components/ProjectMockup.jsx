"use client";

const VARIANTS = {
  sql: "from-purple-950 via-indigo-950 to-cyan-950",
  python: "from-cyan-950 via-teal-950 to-purple-950",
  javascript: "from-violet-950 via-purple-950 to-cyan-950",
  lua: "from-purple-950 via-fuchsia-950 to-teal-950",
  ai: "from-cyan-950 via-purple-950 to-violet-950",
  default: "from-purple-950 via-slate-900 to-cyan-950",
};

export default function ProjectMockup({
  overlay = "Project",
  caption,
  variant = "default",
  className = "",
  compact = false,
}) {
  const gradient = VARIANTS[variant] ?? VARIANTS.default;

  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-br ${gradient} ${className}`}
      role="img"
      aria-label={caption || overlay}
    >
      <div
        aria-hidden="true"
        className="animate-gradient-shift absolute -left-1/4 -top-1/4 h-2/3 w-2/3 rounded-full bg-cyan-400/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="animate-gradient-shift absolute -bottom-1/4 -right-1/4 h-2/3 w-2/3 rounded-full bg-purple-500/25 blur-3xl [animation-delay:1.5s]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "linear-gradient(rgba(6,182,212,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(139,92,246,0.08) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      {/* Fake UI chrome */}
      <div className="absolute left-4 right-4 top-4 flex items-center gap-2">
        <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-green-400/70" />
        <span className="ml-3 h-2 flex-1 max-w-[40%] rounded-full bg-white/10" />
      </div>

      <div
        className={`absolute inset-0 flex items-end ${compact ? "p-4" : "p-6 sm:p-10"}`}
      >
        <div>
          <p
            className={`font-extrabold tracking-tight text-white text-shadow-glow ${
              compact ? "text-lg sm:text-xl" : "text-3xl sm:text-5xl lg:text-6xl"
            }`}
          >
            {overlay}
          </p>
          {caption && !compact && (
            <p className="mt-2 text-sm font-medium text-cyan-200/80 sm:text-base">
              {caption}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
