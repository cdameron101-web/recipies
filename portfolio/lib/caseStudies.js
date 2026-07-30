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

  "scoundrel-game": {
    title: "Scoundrel Card Game",
    subtitle: "Digital dungeon crawl with a standard deck",
    tagline:
      "A JavaScript implementation of the Scoundrel solo roguelike card game — monsters, weapons, and potions in every room.",
    goal: "Build a playable Scoundrel experience in the browser with correct room logic, combat rules, and weapon constraints.",
    approach:
      "Modeled each room as four face-up cards with explicit resolution order — avoid, fight, equip, and heal — keeping game state in one predictable structure.",
    process: [
      "Implemented the 44-card Scoundrel deck and room dealing rules",
      "Built combat with barehanded vs weapon damage calculations",
      "Enforced weapon tier constraints and one potion per turn",
      "Added room avoidance with no-back-to-back skips",
      "Tested win/loss paths and edge-case card combinations",
    ],
    solution:
      "A working Scoundrel game that follows the original ruleset and plays smoothly in the browser.",
    outcome:
      "Shows game logic, state management, and translating paper rules into reliable code.",
    directorsNote:
      "Card games punish off-by-one state bugs. I made every rule a named function before wiring the UI.",
    technologies: ["JavaScript", "Game Logic", "State Management", "HTML/CSS"],
    liveUrl: null,
    screenshots: [
      { caption: "Room layout", overlay: "Deal · Choose", variant: "lua" },
      { caption: "Combat flow", overlay: "Fight · Equip", variant: "javascript" },
    ],
  },

  "background-generator": {
    title: "Scoundrel Background Generator",
    subtitle: "Themed dungeon visuals for card rooms",
    tagline:
      "Generate atmospheric backgrounds for Scoundrel rooms — dungeon mood, suit accents, and card-type styling.",
    goal: "Create a generator that produces distinctive Scoundrel-themed backgrounds for digital play or print layouts.",
    approach:
      "Parameterized room themes and card-type palettes so each generated background stays readable with cards on top.",
    process: [
      "Mapped Scoundrel suits and card roles to color and texture tokens",
      "Built layered background compositions from reusable style presets",
      "Added preview flow for quick iteration on room themes",
      "Tuned contrast so card values stay legible on generated art",
      "Published with clear customization hooks for new themes",
    ],
    solution:
      "A background generator that turns game context into polished dungeon visuals in seconds.",
    outcome:
      "Pairs with the Scoundrel game project — shows creative coding and parametric design skills.",
    directorsNote:
      "Backgrounds are parameters, not one-off images. That kept iteration fast when room rules changed.",
    technologies: ["JavaScript", "Generative UI", "CSS", "Game Design"],
    liveUrl: null,
    screenshots: [
      { caption: "Dungeon theme", overlay: "Room · Mood", variant: "lua" },
      { caption: "Suit accents", overlay: "♠ ♦ ♥", variant: "default" },
    ],
  },

  "news-reader": {
    title: "Dynamic News Reader",
    subtitle: "Full-stack news app with live feeds",
    tagline:
      "A TypeScript news reader with API-backed articles, category filtering, and a responsive reading experience.",
    goal: "Deliver a dynamic news application that fetches live headlines, handles loading states, and keeps the reading UX fast on mobile and desktop.",
    approach:
      "Split the app into a typed API layer, server routes, and a client UI — data fetching never lives inside presentational components.",
    process: [
      "Designed API integration for news endpoints with error handling",
      "Built server and web client with shared TypeScript patterns",
      "Implemented category navigation and article detail views",
      "Added loading, empty, and failure UI states",
      "Verified responsive layout across breakpoints",
    ],
    solution:
      "A full-stack news reader that loads live content reliably and degrades gracefully when feeds fail.",
    outcome:
      "Demonstrates TypeScript full-stack skills, API integration, and production-minded UX.",
    directorsNote:
      "News feeds fail. I built empty and error states first so the app never looks broken.",
    technologies: ["TypeScript", "Node.js", "APIs", "Full-Stack"],
    liveUrl: null,
    screenshots: [
      { caption: "Headline feed", overlay: "Fetch · Filter", variant: "javascript" },
      { caption: "Article view", overlay: "Read · Share", variant: "default" },
    ],
  },

  "sentinel-fraud-prevention-decision-engine": {
    title: "Sentinel Fraud Decision Engine",
    subtitle: "Credit card fraud prevention pipeline",
    tagline:
      "A Python decision engine that scores transactions and flags suspicious credit card activity.",
    goal: "Build a fraud prevention system that evaluates transaction signals, applies decision rules, and outputs actionable risk scores for review.",
    approach:
      "Separated feature extraction, rule evaluation, and scoring into testable modules — business logic stays out of the entrypoint.",
    process: [
      "Defined fraud signals and transaction feature schema",
      "Implemented rule-based scoring with configurable thresholds",
      "Handled edge cases: missing fields, duplicate events, boundary amounts",
      "Documented decision paths for audit and interview walk-through",
      "Validated outputs against labeled test scenarios",
    ],
    solution:
      "A Sentinel-style fraud engine with clear inputs, explainable decisions, and structured output for downstream systems.",
    outcome:
      "Direct evidence of AI-adjacent systems work — rules, data quality, and decision pipelines.",
    directorsNote:
      "Fraud systems need explainability. Every flag traces back to a named rule, not a black box.",
    technologies: ["Python", "Decision Engines", "Fraud Prevention", "Data Pipelines"],
    liveUrl: null,
    screenshots: [
      { caption: "Transaction scoring", overlay: "Score · Flag", variant: "ai" },
      { caption: "Rule pipeline", overlay: "Rules · Audit", variant: "python" },
    ],
  },

  "podcast-player": {
    title: "Podcast Player PWA",
    subtitle: "Search, subscribe, and listen offline",
    tagline:
      "A podcast player progressive web app — search shows, manage subscriptions, and listen with offline support.",
    goal: "Build a podcast PWA that searches external catalogs, persists subscriptions, and keeps playback working when connectivity drops.",
    approach:
      "Treated offline playback and subscription state as first-class requirements — not add-ons after the happy path.",
    process: [
      "Integrated podcast search and episode metadata APIs",
      "Built subscription management and playback queue logic",
      "Added service worker caching for offline listening",
      "Designed mobile-first controls for play, pause, and skip",
      "Tested install flow and offline edge cases",
    ],
    solution:
      "A podcast PWA that behaves like a native app — search, subscribe, play, and survive offline.",
    outcome:
      "Shows PWA patterns, media APIs, and the kind of full-stack JS work interviewers look for.",
    directorsNote:
      "Offline isn't a feature flag — it's a state the UI has to handle from day one.",
    technologies: ["JavaScript", "PWA", "Service Workers", "Media APIs"],
    liveUrl: null,
    screenshots: [
      { caption: "Search & subscribe", overlay: "Find · Save", variant: "javascript" },
      { caption: "Offline playback", overlay: "Play · Cache", variant: "default" },
    ],
  },

  "compliment-and-joke-generator": {
    title: "Compliment & Joke Generator",
    subtitle: "Lightweight random content app",
    tagline:
      "A JavaScript app that generates compliments and jokes on demand — simple UI, instant feedback.",
    goal: "Build a fun generator app with clean DOM updates, button-driven interactions, and readable randomization logic.",
    approach:
      "Kept content arrays separate from rendering — adding new jokes or compliments means editing data, not UI code.",
    process: [
      "Structured compliment and joke content as data arrays",
      "Built random selection without immediate repeats",
      "Wired button interactions with accessible labels",
      "Styled for mobile-first readability",
      "Published to GitHub with setup notes",
    ],
    solution: "A polished micro-app that delivers instant random content with minimal UI friction.",
    outcome: "Shows JavaScript DOM skills and attention to small UX details.",
    directorsNote: "Even toy apps deserve separated data and view layers.",
    technologies: ["JavaScript", "HTML/CSS", "DOM APIs"],
    liveUrl: null,
    screenshots: [
      { caption: "Generator UI", overlay: "Random · Go", variant: "javascript" },
    ],
  },

  "reaction-timer": {
    title: "Reaction Timer",
    subtitle: "Measure response speed in milliseconds",
    tagline: "An HTML/JS reaction timer that tests how fast you click when the signal fires.",
    goal: "Create a reaction timer with clear start/wait/go states and accurate elapsed time measurement.",
    approach: "Used timer functions and explicit game states — no timing logic hidden in click handlers.",
    process: [
      "Defined wait, ready, and result states",
      "Measured click latency with high-resolution timing",
      "Handled false starts and early clicks",
      "Displayed results with clear reset flow",
    ],
    solution: "A reaction timer with honest measurement and immediate feedback.",
    outcome: "Demonstrates timer APIs, state machines, and browser event handling.",
    directorsNote: "False starts are a state, not an alert — the UI should recover cleanly.",
    technologies: ["JavaScript", "HTML", "Timers"],
    liveUrl: null,
    screenshots: [
      { caption: "Wait for green", overlay: "Wait · Go", variant: "javascript" },
    ],
  },

  "reaction-game": {
    title: "Reaction Game",
    subtitle: "Timer-driven reaction challenge",
    tagline:
      "A reaction game built on JavaScript timer functions — test reflexes across rounds.",
    goal: "Extend the reaction timer into a multi-round game with scoring and progressive difficulty.",
    approach: "Reused core timing logic across rounds with a shared scoreboard module.",
    process: [
      "Built round-based flow on top of timer primitives",
      "Tracked scores and best times across sessions",
      "Added visual feedback for hits and misses",
      "Tested timing accuracy across browsers",
    ],
    solution: "A replayable reaction game with scoring and consistent timing behavior.",
    outcome: "Shows incremental feature building on a solid timing foundation.",
    directorsNote: "I extracted shared timer logic before adding rounds — copy-paste would have drifted.",
    technologies: ["JavaScript", "HTML", "Game Logic"],
    liveUrl: null,
    screenshots: [
      { caption: "Round scoring", overlay: "Score · Time", variant: "javascript" },
    ],
  },

  "pong-vs-cpu": {
    title: "Pong vs CPU",
    subtitle: "Classic arcade paddle game",
    tagline: "Browser Pong against a CPU opponent — collision detection, scoring, and game loop.",
    goal: "Implement Pong with smooth animation, paddle controls, and a CPU opponent that scales difficulty.",
    approach: "Central game loop with separated physics, input, and render updates.",
    process: [
      "Built canvas rendering and requestAnimationFrame loop",
      "Implemented ball physics and paddle collision",
      "Added CPU tracking with tunable difficulty",
      "Tracked scores and win conditions",
    ],
    solution: "Playable Pong vs CPU with responsive controls and stable frame timing.",
    outcome: "Classic game-dev portfolio piece — loops, collision, and input in one package.",
    directorsNote: "The game loop owns timing. Input and physics subscribe to it, not the other way around.",
    technologies: ["JavaScript", "Canvas", "Game Loop"],
    liveUrl: null,
    screenshots: [
      { caption: "Pong arena", overlay: "Paddle · Score", variant: "javascript" },
    ],
  },

  "maze-game": {
    title: "Maze Challenge",
    subtitle: "Navigate generated maze paths",
    tagline: "An HTML maze game — pathfinding, player movement, and win detection.",
    goal: "Build a maze challenge with navigable paths, collision walls, and a clear finish state.",
    approach: "Grid-based maze representation with movement tied to keyboard input and wall checks.",
    process: [
      "Defined maze grid and wall collision rules",
      "Implemented player movement and boundary checks",
      "Added start, play, and win states",
      "Styled for clarity on small screens",
    ],
    solution: "A completable maze game with tight movement and obvious win feedback.",
    outcome: "Shows grid logic, input handling, and game state basics.",
    directorsNote: "Grid coordinates beat pixel collision for mazes — simpler to debug.",
    technologies: ["HTML", "JavaScript", "Game Logic"],
    liveUrl: null,
    screenshots: [
      { caption: "Maze grid", overlay: "Move · Win", variant: "default" },
    ],
  },

  "snake-game": {
    title: "Snake Game",
    subtitle: "Classic snake on a grid",
    tagline: "A snake game with growing tail, food spawning, and game-over detection.",
    goal: "Implement classic snake mechanics — movement, growth, collision, and score tracking.",
    approach: "Tick-based grid updates with direction queue to prevent instant reverse crashes.",
    process: [
      "Built grid snake movement with direction queue",
      "Implemented food spawn and tail growth",
      "Detected wall and self collisions",
      "Added score display and restart flow",
    ],
    solution: "A playable snake game that handles the classic edge cases without feel bugs.",
    outcome: "Fundamental game-dev exercise done cleanly — good for technical interviews.",
    directorsNote: "Direction queue prevents the classic 'die by pressing reverse on the same tick' bug.",
    technologies: ["JavaScript", "Game Logic", "Grid"],
    liveUrl: null,
    screenshots: [
      { caption: "Snake grid", overlay: "Eat · Grow", variant: "javascript" },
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
