import { site } from "./site";
import { getCaseStudy, getDefaultCaseStudy } from "./caseStudies";

const GITHUB_API = `https://api.github.com/users/${site.github.username}/repos?sort=pushed&per_page=100`;

/** Repos to hide — tutorial / bootcamp / accidental uploads */
const EXCLUDED_REPO = [
  /^codefinity-/i,
  /^coursera-/i,
  /^jbbmo-/i,
  /^git-clone-/i,
  /^CODE_OF_CONDUCT/i,
  /^testrepo$/i,
  /^peer-review$/i,
];

/** Featured repos under other accounts (e.g. org projects) */
const EXTERNAL_REPOS = [
  {
    name: "recipies",
    full_name: "cdameron101-web/recipies",
    html_url: "https://github.com/cdameron101-web/recipies",
    description: "Production-ready recipe PWA with offline favorites and Express API proxy",
    language: "TypeScript",
    pushed_at: "2026-07-30T00:00:00Z",
    stargazers_count: 0,
    fork: false,
    homepage: null,
  },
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
  if (lower.includes("python") || lower.includes("jupyter")) tags.add("Python");
  if (lower.includes("javascript") || lower.includes("weather"))
    tags.add("JavaScript");
  if (lower.includes("lua")) tags.add("Lua");
  if (lower.includes("ai") || lower.includes("emb")) tags.add("AI");
  if (lower.includes("recip")) tags.add("PWA");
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

function mergeAndSort(repos) {
  const bySlug = new Map();

  for (const repo of repos) {
    if (!shouldIncludeRepo(repo)) continue;
    bySlug.set(repo.name, repo);
  }

  for (const repo of EXTERNAL_REPOS) {
    if (!bySlug.has(repo.name)) {
      bySlug.set(repo.name, repo);
    }
  }

  return [...bySlug.values()]
    .sort(
      (a, b) =>
        new Date(b.pushed_at).getTime() - new Date(a.pushed_at).getTime()
    )
    .map(enrichWithCaseStudy);
}

export async function getGitHubProjects() {
  try {
    const response = await fetch(GITHUB_API, {
      next: { revalidate: 3600 },
    });

    if (!response.ok) {
      throw new Error(`GitHub API responded with ${response.status}`);
    }

    const repos = await response.json();
    return mergeAndSort(repos);
  } catch (error) {
    console.error("[github] Failed to fetch repos:", error);
    return getFallbackProjects();
  }
}

function getFallbackProjects() {
  const slugs = [
    "recipies",
    "lua_practice",
    "Kelvin-Weather-JavaScript",
    "Chris-Repository",
    "heath_census",
    "github-final-project",
    "LogisticsShippingRates-",
    "oaqjp-final-project-emb-ai",
  ];

  return slugs.map((slug) => {
    const external = EXTERNAL_REPOS.find((r) => r.name === slug);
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
      github:
        external?.html_url ?? `${site.github.url}/${slug}`,
      role: site.roles[0],
      stars: 0,
      language: external?.language ?? null,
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
