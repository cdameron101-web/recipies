import { site } from "./site";
import { getCaseStudy, getDefaultCaseStudy } from "./caseStudies";
import { FEATURED_SLUGS, isCurrentMonth, isFeaturedSlug } from "./featuredProjects";

const GITHUB_SOURCES = [
  `https://api.github.com/users/${site.github.org}/repos?sort=pushed&per_page=100`,
  `https://api.github.com/users/${site.github.username}/repos?sort=pushed&per_page=100`,
];

/** Repos to hide — tutorial / bootcamp / accidental uploads / monorepo app */
const EXCLUDED_REPO = [
  /^codefinity-/i,
  /^coursera-/i,
  /^jbbmo-/i,
  /^git-clone-/i,
  /^CODE_OF_CONDUCT/i,
  /^testrepo$/i,
  /^peer-review$/i,
  /^recipies$/i,
];

function shouldIncludeRepo(repo) {
  if (repo.fork) return false;
  return !EXCLUDED_REPO.some((pattern) => pattern.test(repo.name));
}

function inferTags(name, language, caseStudy) {
  if (caseStudy?.technologies?.length) {
    return caseStudy.technologies.slice(0, 5);
  }

  const tags = new Set();
  if (language) tags.add(language);
  const lower = name.toLowerCase();
  if (lower.includes("sql") || lower.includes("census")) {
    tags.add("SQL");
    tags.add("Database");
  }
  if (lower.includes("python") || lower.includes("fraud")) tags.add("Python");
  if (lower.includes("javascript") || lower.includes("weather"))
    tags.add("JavaScript");
  if (lower.includes("typescript") || lower.includes("news"))
    tags.add("TypeScript");
  if (lower.includes("lua")) tags.add("Lua");
  if (lower.includes("ai") || lower.includes("emb") || lower.includes("fraud"))
    tags.add("AI");
  if (lower.includes("pwa") || lower.includes("podcast")) tags.add("PWA");
  return [...tags].slice(0, 4);
}

function enrichWithCaseStudy(repo) {
  const caseStudy =
    getCaseStudy(repo.name) ??
    getDefaultCaseStudy(
      repo.name,
      repo.name,
      repo.description,
      repo.language
    );

  const year = new Date(repo.pushed_at || repo.updated_at).getFullYear();

  return {
    slug: repo.name,
    title: caseStudy.title,
    subtitle: caseStudy.subtitle,
    description: caseStudy.tagline,
    longDescription: caseStudy.goal,
    image: null,
    tags: inferTags(repo.name, repo.language, caseStudy),
    year,
    link: caseStudy.liveUrl || repo.homepage || null,
    github: repo.html_url,
    role: site.roles[0],
    stars: repo.stargazers_count,
    language: repo.language,
    pushedAt: repo.pushed_at,
    caseStudy,
  };
}

function shouldShowInPortfolio(repo) {
  if (!shouldIncludeRepo(repo)) return false;
  if (isFeaturedSlug(repo.name)) return true;
  return (
    isCurrentMonth(repo.pushed_at) ||
    isCurrentMonth(repo.created_at)
  );
}

function featuredRank(slug) {
  const index = FEATURED_SLUGS.indexOf(slug);
  return index === -1 ? FEATURED_SLUGS.length + 1 : index;
}

function mergeAndSort(repos) {
  const bySlug = new Map();

  for (const repo of repos) {
    if (!shouldShowInPortfolio(repo)) continue;
    bySlug.set(repo.name, repo);
  }

  return [...bySlug.values()]
    .sort((a, b) => {
      const rankDiff = featuredRank(a.name) - featuredRank(b.name);
      if (rankDiff !== 0) return rankDiff;
      return (
        new Date(b.pushed_at).getTime() - new Date(a.pushed_at).getTime()
      );
    })
    .map(enrichWithCaseStudy);
}

async function fetchAllRepos() {
  const responses = await Promise.all(
    GITHUB_SOURCES.map((url) =>
      fetch(url, { next: { revalidate: 3600 } }).then(async (response) => {
        if (!response.ok) {
          throw new Error(`GitHub API responded with ${response.status} for ${url}`);
        }
        return response.json();
      })
    )
  );

  return responses.flat();
}

export async function getGitHubProjects() {
  try {
    const repos = await fetchAllRepos();
    return mergeAndSort(repos);
  } catch (error) {
    console.error("[github] Failed to fetch repos:", error);
    return getFallbackProjects();
  }
}

function getFallbackProjects() {
  return FEATURED_SLUGS.map((slug) => {
    const caseStudy =
      getCaseStudy(slug) ?? getDefaultCaseStudy(slug, slug, null, null);

    return {
      slug,
      title: caseStudy.title,
      subtitle: caseStudy.subtitle,
      description: caseStudy.tagline,
      longDescription: caseStudy.goal,
      image: null,
      tags: caseStudy.technologies.slice(0, 4),
      year: new Date().getFullYear(),
      link: caseStudy.liveUrl,
      github: `${site.github.orgUrl}/${slug}`,
      role: site.roles[0],
      stars: 0,
      language: null,
      pushedAt: new Date().toISOString(),
      caseStudy,
    };
  });
}

export async function getProjectBySlug(slug) {
  const projects = await getGitHubProjects();
  return projects.find((project) => project.slug === slug);
}

export async function getAllProjectSlugs() {
  const projects = await getGitHubProjects();
  return projects.map((project) => project.slug);
}
