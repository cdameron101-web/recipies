/**
 * Priority ordering for portfolio projects.
 * All July work lives on GitHub under cdameron101-web.
 */
export const FEATURED_SLUGS = [
  "syntax-translator",
  "scoundrel-game",
  "background-generator",
  "news-reader",
  "sentinel-fraud-prevention-decision-engine",
  "podcast-player",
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
