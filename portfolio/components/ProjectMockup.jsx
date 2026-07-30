"use client";

const VARIANTS = {
  sql: "from-slate-900 via-indigo-950 to-cyan-950",
  python: "from-slate-900 via-teal-950 to-slate-900",
  javascript: "from-slate-900 via-violet-950 to-slate-900",
  lua: "from-slate-900 via-purple-950 to-slate-900",
  ai: "from-slate-900 via-cyan-950 to-violet-950",
  default: "from-slate-900 via-slate-800 to-slate-900",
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
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "linear-gradient(rgba(34,211,238,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(167,139,250,0.05) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-cyan-400/10 blur-2xl"
      />

      <div className="absolute left-3 right-3 top-3 flex items-center gap-1.5">
        <span className="h-2 w-2 rounded-full bg-white/20" />
        <span className="h-2 w-2 rounded-full bg-white/20" />
        <span className="h-2 w-2 rounded-full bg-white/20" />
      </div>

      <div
        className={`absolute inset-0 flex items-end ${compact ? "p-4" : "p-6 sm:p-8"}`}
      >
        <p
          className={`font-display font-bold tracking-tight text-white/95 ${
            compact ? "text-base" : "text-2xl sm:text-3xl"
          }`}
        >
          {overlay}
        </p>
      </div>
    </div>
  );
}
