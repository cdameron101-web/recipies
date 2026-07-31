import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectsRoot = path.resolve(__dirname, "../../projects");
const ORG_URL = "https://github.com/cdameron101-web";

const PROJECTS = [
  {
    slug: "syntax-translator",
    title: "Syntax Translator",
    tagline:
      "An interactive tool for translating and comparing programming syntax across languages.",
    technologies: ["JavaScript", "Parsing", "UI/UX", "Developer Tools"],
  },
  {
    slug: "scoundrel-game",
    title: "Scoundrel Card Game",
    tagline:
      "A JavaScript implementation of the Scoundrel solo roguelike card game.",
    technologies: ["JavaScript", "Game Logic", "State Management", "HTML/CSS"],
  },
  {
    slug: "background-generator",
    title: "Scoundrel Background Generator",
    tagline: "Generate atmospheric backgrounds for Scoundrel rooms.",
    technologies: ["JavaScript", "Generative UI", "CSS", "Game Design"],
  },
  {
    slug: "news-reader",
    title: "Dynamic News Reader",
    tagline: "A TypeScript news reader with API-backed articles.",
    technologies: ["TypeScript", "Node.js", "APIs", "Full-Stack"],
  },
  {
    slug: "sentinel-fraud-prevention-decision-engine",
    title: "Sentinel Fraud Decision Engine",
    tagline: "A Python decision engine for credit card fraud prevention.",
    technologies: ["Python", "Decision Engines", "Fraud Prevention", "Data Pipelines"],
  },
  {
    slug: "podcast-player",
    title: "Podcast Player PWA",
    tagline: "Search, subscribe, and listen offline.",
    technologies: ["JavaScript", "PWA", "Service Workers", "Media APIs"],
  },
  {
    slug: "compliment-and-joke-generator",
    title: "Compliment & Joke Generator",
    tagline: "Random compliments and jokes on demand.",
    technologies: ["JavaScript", "HTML/CSS", "DOM APIs"],
  },
  {
    slug: "reaction-timer",
    title: "Reaction Timer",
    tagline: "Measure response speed in milliseconds.",
    technologies: ["JavaScript", "HTML", "Timers"],
  },
  {
    slug: "reaction-game",
    title: "Reaction Game",
    tagline: "Multi-round reaction challenge with scoring.",
    technologies: ["JavaScript", "HTML", "Game Logic"],
  },
  {
    slug: "pong-vs-cpu",
    title: "Pong vs CPU",
    tagline: "Browser Pong with collision detection and a CPU opponent.",
    technologies: ["JavaScript", "Canvas", "Game Loop"],
  },
  {
    slug: "maze-game",
    title: "Maze Challenge",
    tagline: "Grid maze with player movement and win detection.",
    technologies: ["HTML", "JavaScript", "Game Logic"],
  },
  {
    slug: "snake-game",
    title: "Snake Game",
    tagline: "Classic snake with growing tail and score tracking.",
    technologies: ["JavaScript", "Game Logic", "Grid"],
  },
];

function readmeFor({ slug, title, tagline, technologies }) {
  const github = `${ORG_URL}/${slug}`;
  const tech = technologies.map((t) => `- ${t}`).join("\n");

  return `# ${title}

${tagline}

- **Repository:** [${slug}](${github})
- **Portfolio case study:** \`/projects/${slug}\` (when running the Next.js app)

## Technologies

${tech}

## Source

Project source lives in the GitHub repository above. Clone it into this folder for a local copy inside the monorepo:

\`\`\`bash
git clone ${github}.git .
\`\`\`
`;
}

fs.mkdirSync(projectsRoot, { recursive: true });

const indexLines = [
  "# Projects",
  "",
  "One folder per portfolio project. Source code is hosted on GitHub under",
  "[cdameron101-web](https://github.com/cdameron101-web).",
  "",
  "| Project | Folder |",
  "| --- | --- |",
];

for (const project of PROJECTS) {
  const dir = path.join(projectsRoot, project.slug);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "README.md"), readmeFor(project));
  indexLines.push(`| ${project.title} | [${project.slug}/](./${project.slug}/) |`);
}

indexLines.push("");
fs.writeFileSync(path.join(projectsRoot, "README.md"), indexLines.join("\n"));

console.log(`Created ${PROJECTS.length} project folders in projects/`);
