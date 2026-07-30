import { site } from "./site";
import { getCaseStudy, getDefaultCaseStudy } from "./caseStudies";

const GITHUB_API = `https://api.github.com/users/${site.github.username}/repos?sort=updated&per_page=12`;

function inferTags(name, language, caseStudy) {
  if (caseStudy?.technologies?.length) {
    return caseStudy.technologies.slice(0, 5);
  }

  const tags = new Set();
  if (language) tags.add(language);
  const lower = name.toLowerCase();
  if (lower.includes("sql")) {
    tags.add("SQL");
    tags.add("Database");
  }
  if (lower.includes("python") || lower.includes("numpy")) tags.add("Python");
  if (lower.includes("javascript") || lower.includes("weather"))
    tags.add("JavaScript");
  if (lower.includes("lua")) tags.add("Lua");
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
    image:
      caseStudy.screenshots?.[0]?.src ??
      `https://opengraph.githubassets.com/1/${site.github.username}/${repo.name}`,
    tags: inferTags(repo.name, repo.language, caseStudy),
    year,
    link: caseStudy.liveUrl || repo.homepage || null,
    github: repo.html_url,
    role: site.roles[0],
    stars: repo.stargazers_count,
    language: repo.language,
    caseStudy,
  };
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
    return repos.filter((repo) => !repo.fork).map(enrichWithCaseStudy);
  } catch (error) {
    console.error("[github] Failed to fetch repos:", error);
    return getFallbackProjects();
  }
}

function getFallbackProjects() {
  return ["lua_practice", "Kelvin-Weather-JavaScript"].map((slug) => {
    const caseStudy = getCaseStudy(slug) ?? getDefaultCaseStudy(slug, slug, null, null);
    return {
      slug,
      title: caseStudy.title,
      subtitle: caseStudy.subtitle,
      description: caseStudy.tagline,
      longDescription: caseStudy.goal,
      image: caseStudy.screenshots[0].src,
      tags: caseStudy.technologies.slice(0, 4),
      year: new Date().getFullYear(),
      link: caseStudy.liveUrl,
      github: `${site.github.url}/${slug}`,
      role: site.roles[0],
      stars: 0,
      language: null,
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
