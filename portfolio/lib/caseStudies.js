import { site } from "./site";

/**
 * Interview-ready case study content keyed by GitHub repo slug.
 * Merged with live GitHub metadata at build time.
 */
export const caseStudies = {
  "lua_practice": {
    title: "Mystic Moon Potion Shop",
    subtitle: "Inventory logic meets narrative game design in Lua",
    tagline: "A fantasy shop simulator proving clean state management in scripting languages.",
    goal: "Build a fully playable potion shop experience in Lua that handles inventory, pricing, customer transactions, and shop state — demonstrating that scripting languages can power structured, maintainable application logic.",
    approach:
      "I modeled the shop as a small state machine: inventory tables, transaction records, and validation rules kept separate from UI flow. Every purchase runs through a single entry point so edge cases (empty stock, invalid items) are handled once, not scattered across the codebase.",
    process: [
      "Defined core data structures for potions, prices, and stock levels",
      "Built transaction validation before any state mutation",
      "Wired customer interaction loops with clear input/output boundaries",
      "Refactored repeated logic into reusable functions for readability",
      "Tested edge cases: zero inventory, invalid selections, repeat purchases",
    ],
    solution:
      "A working Mystic Moon Potion Shop where users browse inventory, purchase potions, and see stock update in real time. The architecture mirrors how I'd structure a backend service — explicit state, predictable flows, minimal surprises.",
    outcome:
      "Showcased on GitHub as a complete Lua project with readable structure interviewers can walk through in under five minutes. Demonstrates scripting discipline, not just tutorial completion.",
    directorsNote:
      "I chose table-driven state over global variables early. In interviews I can point to one file and explain every decision — that's the bar I hold myself to.",
    technologies: ["Lua", "State Management", "CLI Logic", "Data Structures", "Git"],
    liveUrl: null,
    screenshots: [
      {
        src: "https://images.unsplash.com/photo-1518709268805-4e9042af2177?w=1200&q=85",
        caption: "Shop inventory architecture",
        overlay: "Inventory · State",
      },
      {
        src: "https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?w=1200&q=85",
        caption: "Transaction flow design",
        overlay: "Buy · Sell · Validate",
      },
      {
        src: "https://images.unsplash.com/photo-1576086213369-97a270d3656f?w=1200&q=85",
        caption: "Potion catalog structure",
        overlay: "Mystic Moon",
      },
    ],
  },

  "Kelvin-Weather-JavaScript": {
    title: "Kelvin Weather Converter",
    subtitle: "API-driven weather UI with precise unit conversion",
    tagline: "From raw Kelvin readings to human-readable forecasts — full-stack thinking in the browser.",
    goal: "Create an interactive weather application that fetches live data, converts Kelvin to Fahrenheit/Celsius accurately, and presents results in a clean, responsive interface — proving front-end engineering fundamentals under real API constraints.",
    approach:
      "I separated concerns: API fetch layer, conversion utilities, and DOM rendering each live in their own scope. Conversion formulas are pure functions with unit tests in mind, so the UI never owns business logic.",
    process: [
      "Integrated weather API endpoints with error handling for failed requests",
      "Implemented Kelvin → °F / °C conversion as tested pure functions",
      "Built responsive UI with loading, empty, and error states",
      "Handled async flow with clear user feedback during fetches",
      "Validated edge cases: invalid city, network timeout, malformed responses",
    ],
    solution:
      "A working weather app that pulls live data, converts temperatures correctly, and degrades gracefully when the API fails. Users always know what's happening — no silent failures.",
    outcome:
      "Demonstrates JavaScript async patterns, API integration, and UX polish — the trio every full-stack interview panel asks about.",
    directorsNote:
      "Pure conversion functions were non-negotiable. Mixing math into DOM event handlers is how bugs hide; I kept them apart so the code tells a clear story in a code review.",
    technologies: ["JavaScript", "REST APIs", "Async/Await", "DOM", "HTML/CSS", "Git"],
    liveUrl: null,
    screenshots: [
      {
        src: "https://images.unsplash.com/photo-1592210454359-9043f067919b?w=1200&q=85",
        caption: "Live weather dashboard",
        overlay: "Live Data",
      },
      {
        src: "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?w=1200&q=85",
        caption: "Kelvin conversion layer",
        overlay: "K → °F → °C",
      },
      {
        src: "https://images.unsplash.com/photo-1527482792277-157c86d126de?w=1200&q=85",
        caption: "Error & loading states",
        overlay: "Resilient UX",
      },
    ],
  },

  "codefinity-subqueries-in-sql": {
    title: "Nested Queries, Real Results",
    subtitle: "Subqueries that scale from practice to production patterns",
    tagline: "When a single SELECT isn't enough — composing SQL that interviewers respect.",
    goal: "Master correlated and nested subqueries to solve multi-step data problems — filtering, aggregating, and joining results from inner queries without sacrificing readability.",
    approach:
      "I worked inside-out: solve the inner question first, validate its output, then wrap it in the outer query. Each subquery got a comment explaining the business question it answers.",
    process: [
      "Practiced scalar subqueries in SELECT and WHERE clauses",
      "Built correlated subqueries tied to outer row context",
      "Used IN / EXISTS patterns for set membership checks",
      "Compared subquery vs JOIN approaches for the same problem",
      "Documented trade-offs: readability vs performance",
    ],
    solution:
      "A complete subquery exercise set showing nested SQL for filtering top performers, running totals, and cross-table comparisons — patterns directly transferable to analytics and backend roles.",
    outcome:
      "Positions me as a database engineer who thinks in sets, not lines — exactly what data-heavy interviews test for.",
    directorsNote:
      "I always ask: can a JOIN do this cleaner? If yes, I note both versions. Showing you know when not to subquery is as important as knowing how.",
    technologies: ["SQL", "Subqueries", "Correlated Queries", "PostgreSQL", "Query Design"],
    liveUrl: null,
    screenshots: [
      {
        src: "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=1200&q=85",
        caption: "Nested query structure",
        overlay: "SELECT · FROM · WHERE",
      },
      {
        src: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1200&q=85",
        caption: "Correlated subquery flow",
        overlay: "Inner → Outer",
      },
    ],
  },

  "codefinity-sql-optimization-and-query-features": {
    title: "SQL at Speed",
    subtitle: "Optimization techniques and advanced query features",
    tagline: "Fast queries aren't luck — they're decisions you can explain.",
    goal: "Learn and apply SQL optimization strategies — indexes, execution plans, and advanced features — to write queries that perform under load, not just on sample data.",
    approach:
      "Every query started with correctness, then I profiled and iterated. I treated each optimization as a hypothesis: change one thing, measure, document.",
    process: [
      "Analyzed query execution patterns and bottlenecks",
      "Applied indexing strategies for common filter columns",
      "Used EXPLAIN-style reasoning for join order decisions",
      "Explored window functions and CTEs for complex analytics",
      "Benchmarked before/after for meaningful comparisons",
    ],
    solution:
      "Optimized query exercises demonstrating measurable improvements — the kind of work that saves production databases from 3 AM pages.",
    outcome:
      "Proof I think about database performance proactively, not reactively — a differentiator for AI + data engineering roles.",
    directorsNote:
      "Premature optimization is real, but so is shipping a full table scan to production. I optimize when the access pattern is clear — and I can defend that call.",
    technologies: ["SQL", "Query Optimization", "Indexes", "CTEs", "Window Functions", "PostgreSQL"],
    liveUrl: null,
    screenshots: [
      {
        src: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&q=85",
        caption: "Query performance analysis",
        overlay: "EXPLAIN · Profile",
      },
      {
        src: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&q=85",
        caption: "Optimized execution path",
        overlay: "Index · Scan",
      },
    ],
  },

  "codefinity-numpy-basics": {
    title: "NumPy Foundations for AI Pipelines",
    subtitle: "Vectorized computing from arrays to real data prep",
    tagline: "The numerical backbone every AI developer needs — not optional.",
    goal: "Build fluency in NumPy array operations, broadcasting, and vectorized math — the foundation for every ML preprocessing step and data transformation pipeline.",
    approach:
      "I replaced loop-based logic with vectorized equivalents one function at a time, measuring readability and speed. Arrays were shaped explicitly before operations to catch dimension bugs early.",
    process: [
      "Created and reshaped multidimensional arrays",
      "Applied broadcasting rules for efficient operations",
      "Used ufuncs for element-wise and aggregate computations",
      "Sliced and indexed arrays for data extraction patterns",
      "Connected NumPy output to downstream Python workflows",
    ],
    solution:
      "Completed NumPy exercises covering the 80% of array operations used daily in AI/data engineering — from normalization to batch feature transforms.",
    outcome:
      "Shows interviewers I won't reach for pandas for problems NumPy solves in one line — efficiency matters at scale.",
    directorsNote:
      "Shape comments above every array operation. Future me (and every reviewer) knows exactly what dimensions we're working with.",
    technologies: ["Python", "NumPy", "Vectorization", "Data Arrays", "Scientific Computing"],
    liveUrl: null,
    screenshots: [
      {
        src: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=1200&q=85",
        caption: "Array operations dashboard",
        overlay: "ndarray · axis",
      },
      {
        src: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=1200&q=85",
        caption: "Broadcasting in action",
        overlay: "Vectorize",
      },
    ],
  },

  "codefinity-python-loops": {
    title: "Loop Patterns That Don't Break in Prod",
    subtitle: "Iteration, control flow, and Pythonic efficiency",
    tagline: "for, while, comprehensions — chosen deliberately, not by habit.",
    goal: "Master Python iteration patterns — for/while loops, enumerate, zip, and comprehensions — choosing the right tool for readability and performance in data processing scripts.",
    approach:
      "Each exercise got two solutions: explicit loop and comprehension. I picked the winner based on clarity, not cleverness.",
    process: [
      "Implemented for and while loops with clear exit conditions",
      "Used enumerate and zip for index-aware iteration",
      "Refactored loops into list/dict comprehensions where appropriate",
      "Handled nested loops with early-exit patterns",
      "Avoided off-by-one errors with boundary test cases",
    ],
    solution:
      "Clean loop exercises demonstrating Pythonic iteration — the building blocks of ETL scripts, API paginators, and batch processors.",
    outcome:
      "Interviewers see disciplined control flow, not copy-pasted tutorial code.",
    directorsNote:
      "Comprehensions read great until they don't. I cap at one level of nesting — readability is a feature, not a compromise.",
    technologies: ["Python", "Control Flow", "Comprehensions", "Iteration", "Git"],
    liveUrl: null,
    screenshots: [
      {
        src: "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=1200&q=85",
        caption: "Iteration patterns",
        overlay: "for · while · zip",
      },
    ],
  },

  "codefinity-grouping-sql-data": {
    title: "GROUP BY Mastery",
    subtitle: "Aggregations that answer business questions",
    tagline: "COUNT, SUM, AVG — wired to the questions stakeholders actually ask.",
    goal: "Use GROUP BY, HAVING, and aggregate functions to summarize datasets — turning raw rows into actionable metrics for reporting and dashboards.",
    approach:
      "I wrote the business question first, then the SQL. If the question was 'top 5 by revenue,' HAVING and ORDER BY came last, not first.",
    process: [
      "Grouped data by single and multiple dimensions",
      "Filtered aggregates with HAVING clauses",
      "Combined GROUP BY with JOINs for cross-table summaries",
      "Handled NULL groups and empty result sets",
      "Validated totals against known sample data",
    ],
    solution:
      "Aggregation exercises mirroring real analytics queries — cohort counts, revenue rollups, and category breakdowns.",
    outcome:
      "Direct evidence of database engineering skills for any role touching dashboards, BI, or AI feature stores.",
    directorsNote:
      "GROUP BY column order matters for readability, not just correctness. I align SELECT, GROUP BY, and ORDER BY so the query reads top-to-bottom like a report.",
    technologies: ["SQL", "GROUP BY", "Aggregates", "HAVING", "Analytics", "PostgreSQL"],
    liveUrl: null,
    screenshots: [
      {
        src: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&q=85",
        caption: "Aggregation rollup view",
        overlay: "GROUP · SUM · AVG",
      },
    ],
  },

  "codefinity-python-data-structures": {
    title: "Data Structures for Real Python Work",
    subtitle: "Lists, dicts, sets, and tuples — chosen with intent",
    tagline: "The right structure saves you a refactor later.",
    goal: "Deepen understanding of Python's core data structures — when to use lists vs dicts vs sets, mutability trade-offs, and performance characteristics for common operations.",
    approach:
      "For each problem I listed access patterns first: lookup-heavy? dict. Unique values? set. Ordered sequence? list. Structure followed need, not habit.",
    process: [
      "Manipulated lists with append, extend, slice, and sort",
      "Built dict-based lookups and nested configurations",
      "Used sets for deduplication and membership tests",
      "Applied tuples for immutable record patterns",
      "Compared time complexity for common operations",
    ],
    solution:
      "Structured exercises showing intentional data structure selection — the skill that separates script writers from engineers.",
    outcome:
      "Foundation work that supports every Python API, AI pipeline, and automation script I build next.",
    directorsNote:
      "I default to dicts for config, sets for uniqueness, lists for sequences. Deviating from that default requires a one-line comment explaining why.",
    technologies: ["Python", "Lists", "Dictionaries", "Sets", "Tuples", "Big-O Basics"],
    liveUrl: null,
    screenshots: [
      {
        src: "https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=1200&q=85",
        caption: "Structure selection map",
        overlay: "list · dict · set",
      },
    ],
  },

  "codefinity-conditional-statements-in-python": {
    title: "Branching Logic Without the Spaghetti",
    subtitle: "if/elif/else patterns for maintainable Python",
    tagline: "Every branch should answer one question — clearly.",
    goal: "Write clear conditional logic in Python — handling edge cases, avoiding deep nesting, and using match/case and ternary expressions where they improve readability.",
    approach:
      "Guard clauses first: handle the error/edge case and return early. The happy path stays unindented and obvious.",
    process: [
      "Implemented if/elif/else chains for multi-branch decisions",
      "Refactored nested conditions into flat guard-clause style",
      "Used boolean short-circuiting for safe property access",
      "Applied ternary expressions only for simple assignments",
      "Tested boundary values and falsy edge cases",
    ],
    solution:
      "Conditional exercises demonstrating readable branching — code a reviewer can follow without a whiteboard.",
    outcome:
      "Shows I write logic for the next developer, not just the interpreter.",
    directorsNote:
      "Three levels of nesting is my hard stop. Beyond that, I extract a function or lookup table — interviews love hearing that rule.",
    technologies: ["Python", "Control Flow", "Guard Clauses", "Boolean Logic", "Testing"],
    liveUrl: null,
    screenshots: [
      {
        src: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1200&q=85",
        caption: "Decision tree flow",
        overlay: "if · elif · else",
      },
    ],
  },

  "codefinity-variables-and-operators-in-python": {
    title: "Python Building Blocks",
    subtitle: "Variables, types, and operators done right from day one",
    tagline: "Strong foundations — no shortcuts that break later.",
    goal: "Establish solid Python fundamentals — variable assignment, type behavior, operator precedence, and string/number operations — the base every advanced project stands on.",
    approach:
      "Explicit types in comments during learning, even with dynamic typing. I wanted to see what Python was doing, not guess.",
    process: [
      "Assigned and reassigned variables across scopes",
      "Used arithmetic, comparison, and logical operators",
      "Practiced string formatting and concatenation patterns",
      "Handled type coercion and its pitfalls",
      "Validated operator precedence with deliberate test cases",
    ],
    solution:
      "Fundamentals exercise set proving methodical learning — the unglamorous work that makes everything else faster.",
    outcome:
      "Interviewers trust candidates who nail basics; this repo shows I didn't skip them.",
    directorsNote:
      "Dynamic typing isn't an excuse for ambiguous variable names. I name for intent: `total_price`, not `x`.",
    technologies: ["Python", "Variables", "Operators", "Types", "String Formatting"],
    liveUrl: null,
    screenshots: [
      {
        src: "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=1200&q=85",
        caption: "Core syntax foundation",
        overlay: "Types · Ops",
      },
    ],
  },

  "codefinity-introduction-to-sql": {
    title: "SQL From Zero to Query-Confident",
    subtitle: "SELECT, INSERT, UPDATE, DELETE — the full lifecycle",
    tagline: "Every database engineer starts here. I started properly.",
    goal: "Learn relational database fundamentals — schema design, CRUD operations, filtering, sorting, and joins — building the SQL foundation required for database engineering and AI data pipelines.",
    approach:
      "I ran every query against sample data and verified row counts before and after. No blind execution — same discipline I'd use on production.",
    process: [
      "Wrote SELECT queries with WHERE, ORDER BY, and LIMIT",
      "Performed INSERT, UPDATE, and DELETE with transaction awareness",
      "Joined tables on primary/foreign key relationships",
      "Used aliases and calculated columns for readable output",
      "Validated results against expected row counts",
    ],
    solution:
      "Complete intro SQL exercise track covering the operations used daily in backend and data engineering roles.",
    outcome:
      "Baseline proof of database literacy — non-negotiable for my AI + database engineer positioning.",
    directorsNote:
      "I treat DELETE like production from day one: always WHERE, always verify count first. Habits form early.",
    technologies: ["SQL", "CRUD", "JOINs", "Relational DB", "PostgreSQL", "Schema Design"],
    liveUrl: null,
    screenshots: [
      {
        src: "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=1200&q=85",
        caption: "Relational schema view",
        overlay: "Tables · Keys",
      },
      {
        src: "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=1200&q=85",
        caption: "CRUD operations flow",
        overlay: "SELECT · JOIN",
      },
    ],
  },

  "codefinity-introduction-to-python": {
    title: "Python: First Lines to First Programs",
    subtitle: "Syntax, semantics, and the start of every pipeline",
    tagline: "Where the AI and full-stack journey begins.",
    goal: "Get productive in Python fast — syntax, functions, modules, and basic I/O — establishing the language skills that power my AI development and full-stack work.",
    approach:
      "Small scripts, run often. Every concept got a standalone file I could re-run and modify without untangling a monolith.",
    process: [
      "Learned Python syntax, indentation, and comment conventions",
      "Defined and called functions with parameters and return values",
      "Organized code into modules and imports",
      "Handled basic input/output and file operations",
      "Built small scripts combining multiple concepts",
    ],
    solution:
      "Intro Python track producing runnable scripts — the starting point documented on GitHub for anyone reviewing my learning trajectory.",
    outcome:
      "Shows continuous upskilling — critical narrative for career-switch and growth-focused interviews.",
    directorsNote:
      "One concept per file during learning. Monoliths hide what you don't understand yet — I wanted every file to be a clear answer to one question.",
    technologies: ["Python", "Functions", "Modules", "I/O", "Scripting", "Git"],
    liveUrl: null,
    screenshots: [
      {
        src: "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=1200&q=85",
        caption: "First Python programs",
        overlay: "def · import",
      },
    ],
  },
};

export function getCaseStudy(slug) {
  return caseStudies[slug] ?? null;
}

export function getDefaultCaseStudy(slug, repoName, description, language) {
  const title = repoName
    .replace(/^codefinity-/i, "")
    .replace(/_/g, " ")
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");

  return {
    title,
    subtitle: description || "Open-source project on GitHub",
    tagline: "Built with discipline. Documented for review.",
    goal: `Deliver a working ${title} implementation that demonstrates clean code and practical engineering.`,
    approach: "Structured the work incrementally, validated each step, and kept the codebase readable for reviewers.",
    process: ["Planned the scope", "Implemented core functionality", "Tested edge cases", "Documented on GitHub"],
    solution: "A complete project available for review on GitHub.",
    outcome: "Showcases practical skills for technical interviews.",
    directorsNote: "Readable code beats clever code — always.",
    technologies: language ? [language, "Git", "GitHub"] : ["Git", "GitHub"],
    liveUrl: null,
    screenshots: [
      {
        src: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1200&q=85",
        caption: "Project overview",
        overlay: title.split(" ")[0] ?? "Code",
      },
    ],
  };
}

export { site };
