import { site } from "./site";

/**
 * Curated projects to always show — including work that may be private or not
 * yet visible via the public GitHub API.
 *
 * Update slugs here when repo names differ on GitHub.
 */
export const FEATURED_SLUGS = [
  "syntax-translator",
  "scoundrel-background-generator",
];

/** Manual repo metadata merged with live GitHub data when available. */
export const manualProjects = [
  {
    name: "syntax-translator",
    description:
      "Translate and compare programming syntax across languages with a clean, explorable UI.",
    language: "JavaScript",
    homepage: null,
    html_url: `${site.github.url}/syntax-translator`,
    stargazers_count: 0,
    pushed_at: "2026-07-28T12:00:00Z",
    created_at: "2026-07-15T12:00:00Z",
  },
  {
    name: "scoundrel-background-generator",
    description:
      "Generate themed dungeon backgrounds for the Scoundrel solo card game.",
    language: "JavaScript",
    homepage: null,
    html_url: `${site.github.url}/scoundrel-background-generator`,
    stargazers_count: 0,
    pushed_at: "2026-07-25T12:00:00Z",
    created_at: "2026-07-10T12:00:00Z",
  },
];

export function isFeaturedSlug(slug) {
  return FEATURED_SLUGS.includes(slug);
}

export function isCurrentMonth(isoDate) {
  if (!isoDate) return false;
  const date = new Date(isoDate);
  const now = new Date();
  return (
    date.getFullYear() === now.getFullYear() &&
    date.getMonth() === now.getMonth()
  );
}
