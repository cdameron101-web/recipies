import { site } from "./site";

/**
 * Case study content keyed by GitHub repo slug.
 */
export const caseStudies = {
  "syntax-translator": {
    title: "Syntax Translator",
    subtitle: "Cross-language syntax comparison and translation",
    tagline:
      "An interactive tool for translating and comparing programming syntax across languages.",
    goal: "Build a practical syntax translator that helps developers move between languages quickly — parsing input, mapping constructs, and presenting readable side-by-side output.",
    approach:
      "Separated parsing, translation rules, and presentation layers so each language pair can be added without rewriting the core UI.",
    process: [
      "Defined input/output formats and supported language pairs",
      "Built a translation pipeline with explicit rule mappings",
      "Designed a responsive UI for source input and translated output",
      "Handled edge cases: invalid syntax, unsupported constructs, empty input",
      "Documented usage and extension points in the README",
    ],
    solution:
      "A working syntax translator with a clear workflow from source code to translated output — ready to extend with additional languages.",
    outcome:
      "Demonstrates language tooling, parsing thinking, and front-end UX for developer utilities.",
    directorsNote:
      "Translation rules live in data, not nested conditionals. Adding a language should mean adding a map, not rewriting the engine.",
    technologies: ["JavaScript", "Parsing", "UI/UX", "Developer Tools"],
    liveUrl: null,
    screenshots: [
      { caption: "Source input", overlay: "Parse · Input", variant: "javascript" },
      { caption: "Translated output", overlay: "Map · Output", variant: "default" },
    ],
  },

  "scoundrel-background-generator": {
    title: "Scoundrel Background Generator",
    subtitle: "Themed visuals for the Scoundrel card game",
    tagline:
      "Generate dungeon-style backgrounds tailored to Scoundrel rooms, suits, and card types.",
    goal: "Create a generator that produces distinctive Scoundrel-themed backgrounds — monsters, weapons, potions, and dungeon atmosphere — for use in digital or print play.",
    approach:
      "Modeled card types and room themes as parameters, then built a generation pipeline that composes layered visuals from reusable style tokens.",
    process: [
      "Mapped Scoundrel card types (monsters, weapons, potions) to visual themes",
      "Designed layered background compositions with configurable palettes",
      "Built preview and export flow for generated assets",
      "Tuned contrast and readability for card overlays",
      "Published generator logic with clear customization hooks",
    ],
    solution:
      "A background generator that turns game context into polished dungeon visuals — fast iteration for different room moods and card mixes.",
    outcome:
      "Shows creative coding, parametric design, and game-adjacent tooling — strong portfolio material for front-end and interactive roles.",
    directorsNote:
      "Every background is parameterized. Hard-coding one look per card type would have killed iteration speed.",
    technologies: ["JavaScript", "Canvas/CSS", "Generative UI", "Game Design"],
    liveUrl: null,
    screenshots: [
      { caption: "Dungeon theme", overlay: "Room · Mood", variant: "lua" },
      { caption: "Card-type layers", overlay: "♠ ♦ ♥", variant: "default" },
    ],
  },

  lua_practice: {
    title: "Mystic Moon Potion Shop",
    subtitle: "Lua game logic with structured state management",
    tagline:
      "A fantasy shop simulator proving clean inventory, pricing, and transaction logic in Lua.",
    goal: "Build a playable potion shop with inventory management, customer transactions, and validation — demonstrating maintainable scripting patterns.",
    approach:
      "Modeled the shop as a state machine: inventory tables, transaction records, and validation rules kept separate from the interaction loop.",
    process: [
      "Defined data structures for potions, prices, and stock",
      "Built a single transaction entry point with validation",
      "Wired customer interaction loops with clear I/O boundaries",
      "Refactored repeated logic into reusable functions",
      "Tested edge cases: empty stock, invalid items, repeat purchases",
    ],
    solution:
      "A working Mystic Moon Potion Shop with real-time inventory updates and predictable, readable control flow.",
    outcome:
      "Shows scripting discipline and state management thinking — walk-through ready for technical interviews.",
    directorsNote:
      "Table-driven state over globals. One file, every decision explained — that's the standard I hold myself to.",
    technologies: ["Lua", "State Management", "CLI Logic", "Data Structures"],
    liveUrl: null,
    screenshots: [
      { caption: "Inventory architecture", overlay: "Inventory · State", variant: "lua" },
      { caption: "Transaction flow", overlay: "Buy · Validate", variant: "lua" },
    ],
  },

  "Kelvin-Weather-JavaScript": {
    title: "Kelvin Weather Converter",
    subtitle: "JavaScript API integration with unit conversion",
    tagline:
      "Live weather data with accurate Kelvin-to-Fahrenheit/Celsius conversion and resilient UX.",
    goal: "Create an interactive weather app that fetches live data, converts units correctly, and handles API failures gracefully.",
    approach:
      "Separated fetch layer, pure conversion functions, and DOM rendering — business logic never lives in event handlers.",
    process: [
      "Integrated weather API with error handling",
      "Implemented Kelvin conversion as pure functions",
      "Built loading, empty, and error UI states",
      "Handled async flow with clear user feedback",
      "Validated network timeouts and malformed responses",
    ],
    solution:
      "A weather app that converts accurately and degrades gracefully when the API fails.",
    outcome:
      "Demonstrates JavaScript async patterns, API integration, and front-end polish.",
    directorsNote:
      "Pure functions for math, DOM for display. Mixing them is how bugs hide.",
    technologies: ["JavaScript", "REST APIs", "Async/Await", "HTML/CSS"],
    liveUrl: null,
    screenshots: [
      { caption: "Weather dashboard", overlay: "Live Data", variant: "javascript" },
      { caption: "Unit conversion", overlay: "K → °F → °C", variant: "javascript" },
    ],
  },

  "Chris-Repository": {
    title: "AI & Data Analysis Workspace",
    subtitle: "Jupyter notebooks for exploratory ML workflows",
    tagline:
      "A curated repository of notebook-driven experiments spanning data analysis and AI prototyping.",
    goal: "Organize reproducible notebook workflows for data exploration, model prototyping, and analysis — the kind of work that feeds production AI pipelines.",
    approach:
      "One notebook per question, clear markdown narrative, and outputs checked in where they tell the story without bloating the repo.",
    process: [
      "Structured notebooks around specific analysis questions",
      "Documented data sources and assumptions in markdown cells",
      "Iterated on visualizations and model baselines",
      "Kept experiments isolated for easy review and comparison",
      "Version-controlled alongside project README for context",
    ],
    solution:
      "A living workspace of AI and data analysis experiments interviewers can browse for process and thinking.",
    outcome:
      "Positions me as someone who works in notebooks deliberately — not as a substitute for production code, but as a rigor step before it.",
    directorsNote:
      "Notebooks are for exploration. When something works, it gets refactored into modules — the notebook is the lab, not the factory.",
    technologies: ["Jupyter", "Python", "Data Analysis", "Machine Learning"],
    liveUrl: null,
    screenshots: [
      { caption: "Notebook experiments", overlay: "Explore · Model", variant: "ai" },
      { caption: "Data workflows", overlay: "Analyze · Visualize", variant: "python" },
    ],
  },

  heath_census: {
    title: "Health Census Analytics",
    subtitle: "Database-driven population health insights",
    tagline:
      "SQL and data engineering applied to census-style health datasets for actionable reporting.",
    goal: "Query, aggregate, and interpret health census data to surface patterns useful for stakeholders — proving database engineering on real-world structured data.",
    approach:
      "Started with schema understanding, wrote exploratory queries, then built aggregation layers that answer specific business questions.",
    process: [
      "Mapped census table relationships and key dimensions",
      "Wrote exploratory SELECT queries to validate data quality",
      "Built GROUP BY rollups for demographic breakdowns",
      "Documented assumptions and NULL handling explicitly",
      "Validated totals against known sample benchmarks",
    ],
    solution:
      "A health census analysis project demonstrating SQL fluency on structured public-health-style datasets.",
    outcome:
      "Direct evidence of database engineering skills for analytics, BI, and data-heavy AI roles.",
    directorsNote:
      "I always verify row counts before and after an aggregation. Census data punishes silent assumptions.",
    technologies: ["SQL", "Database Engineering", "Analytics", "Data Quality"],
    liveUrl: null,
    screenshots: [
      { caption: "Census schema", overlay: "Tables · Keys", variant: "sql" },
      { caption: "Aggregation rollups", overlay: "GROUP · SUM", variant: "sql" },
    ],
  },

  "github-final-project": {
    title: "GitHub Mastery Capstone",
    subtitle: "Professional open-source workflow end to end",
    tagline:
      "A final project demonstrating branching, collaboration, issues, and clean commit history on GitHub.",
    goal: "Prove professional GitHub fluency — branching strategy, meaningful commits, README documentation, and project structure that other developers can clone and run.",
    approach:
      "Treated the repo like a team project: feature branches, descriptive commits, and documentation written for the next developer, not just the grader.",
    process: [
      "Initialized repo with clear README and project structure",
      "Used feature branches for incremental work",
      "Wrote descriptive commit messages tied to logical units of work",
      "Documented setup steps and environment requirements",
      "Reviewed history for clarity before marking complete",
    ],
    solution:
      "A polished GitHub capstone repo that reads like a real open-source project, not a homework upload.",
    outcome:
      "Shows collaboration-ready habits — critical for any team-based AI or full-stack role.",
    directorsNote:
      "Commit messages are documentation. Future me and every reviewer should know why a change happened.",
    technologies: ["Git", "GitHub", "Documentation", "Collaboration"],
    liveUrl: null,
    screenshots: [
      { caption: "Repository structure", overlay: "Branch · Merge", variant: "default" },
      { caption: "Commit history", overlay: "Ship · Document", variant: "default" },
    ],
  },

  "LogisticsShippingRates-": {
    title: "Logistics Shipping Rates Engine",
    subtitle: "Rate calculation logic for shipping workflows",
    tagline:
      "Business logic for computing logistics shipping rates — structured data, rules, and output formatting.",
    goal: "Build a shipping rates module that handles zone-based pricing, weight tiers, and edge cases — mirroring real logistics software requirements.",
    approach:
      "Separated rate tables from calculation logic and output formatting so each layer can be tested and updated independently.",
    process: [
      "Defined rate table structures for zones and weight tiers",
      "Implemented calculation functions with explicit inputs/outputs",
      "Handled edge cases: zero weight, unknown zones, boundary weights",
      "Formatted output for downstream systems or reports",
      "Documented business rules alongside the code",
    ],
    solution:
      "A shipping rates engine with clear rules, testable functions, and documentation a logistics team could actually use.",
    outcome:
      "Demonstrates translating business rules into reliable software — a core full-stack and database engineering skill.",
    directorsNote:
      "Business rules belong in data or config, not buried in nested if-statements. I kept the logic table-driven from the start.",
    technologies: ["JavaScript", "Business Logic", "Data Modeling", "APIs"],
    liveUrl: null,
    screenshots: [
      { caption: "Rate calculation flow", overlay: "Zone · Weight", variant: "javascript" },
      { caption: "Rules engine", overlay: "Rates · Rules", variant: "default" },
    ],
  },

  "oaqjp-final-project-emb-ai": {
    title: "Embedded AI Final Project",
    subtitle: "Edge AI integration capstone",
    tagline:
      "Capstone project applying embedded AI concepts — model integration, inference workflows, and system design.",
    goal: "Deliver an embedded AI final project that demonstrates understanding of model deployment constraints, inference pipelines, and practical AI system design.",
    approach:
      "Focused on the full pipeline: data input, preprocessing, inference, and output — with clear documentation of trade-offs at each stage.",
    process: [
      "Defined project scope and embedded AI requirements",
      "Integrated model inference into the application workflow",
      "Handled input preprocessing and output postprocessing",
      "Documented latency, accuracy, and resource trade-offs",
      "Submitted with reproducible setup instructions",
    ],
    solution:
      "A complete embedded AI capstone showing end-to-end thinking from model to deployed behavior.",
    outcome:
      "Anchors my AI developer positioning with a formal capstone — not just tutorials, but structured system work.",
    directorsNote:
      "Embedded AI is about constraints. I documented what the model could and couldn't do before calling it done.",
    technologies: ["AI", "Embedded Systems", "Python", "Machine Learning"],
    liveUrl: null,
    screenshots: [
      { caption: "Inference pipeline", overlay: "Input · Model", variant: "ai" },
      { caption: "System design", overlay: "Edge · Deploy", variant: "ai" },
    ],
  },
};

export function getCaseStudy(slug) {
  return caseStudies[slug] ?? null;
}

export function getDefaultCaseStudy(slug, repoName, description, language) {
  const title = repoName
    .replace(/_/g, " ")
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");

  return {
    title,
    subtitle: description || "Open-source project on GitHub",
    tagline: description || "Built with discipline. Documented for review.",
    goal: `Deliver a working ${title} implementation that demonstrates clean code and practical engineering.`,
    approach:
      "Structured the work incrementally, validated each step, and kept the codebase readable for reviewers.",
    process: [
      "Planned the scope and requirements",
      "Implemented core functionality",
      "Tested edge cases and documented results",
      "Published on GitHub with clear README",
    ],
    solution: "A complete project available for review on GitHub.",
    outcome: "Showcases practical skills for technical interviews.",
    directorsNote: "Readable code beats clever code — always.",
    technologies: language ? [language, "Git", "GitHub"] : ["Git", "GitHub"],
    liveUrl: null,
    screenshots: [
      {
        caption: "Project overview",
        overlay: title.split(" ")[0] ?? "Code",
        variant: "default",
      },
    ],
  };
}

export { site };
