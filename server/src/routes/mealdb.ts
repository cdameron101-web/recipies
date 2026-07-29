import { Router, type Request, type Response, type NextFunction } from "express";

const router = Router();

const MEALDB_API_BASE =
  process.env.MEALDB_API_BASE ?? "https://www.themealdb.com/api/json/v1";
const MEALDB_API_KEY = (process.env.MEALDB_API_KEY ?? "1").trim();

/** Simple in-memory TTL cache for categories (rarely change) */
interface CacheEntry {
  data: unknown;
  expiresAt: number;
}

const cache = new Map<string, CacheEntry>();
const CATEGORIES_TTL_MS = 60 * 60 * 1000; // 1 hour

function getCached(key: string): unknown | null {
  const entry = cache.get(key);
  if (!entry) return null;
  if (Date.now() > entry.expiresAt) {
    cache.delete(key);
    return null;
  }
  return entry.data;
}

function setCache(key: string, data: unknown, ttlMs: number): void {
  cache.set(key, { data, expiresAt: Date.now() + ttlMs });
}

/** Forward request to TheMealDB — API key stays server-side only */
async function fetchMealDB(
  endpoint: string,
  params: Record<string, string> = {}
): Promise<unknown> {
  const url = new URL(`${MEALDB_API_BASE}/${MEALDB_API_KEY}/${endpoint}`);
  for (const [key, value] of Object.entries(params)) {
    url.searchParams.set(key, value);
  }

  const response = await fetch(url.toString());

  if (!response.ok) {
    // Log endpoint + status only — never log the full URL (contains API key)
    console.error(
      `[mealdb] ${endpoint} failed: HTTP ${response.status} (key length: ${MEALDB_API_KEY.length}, base: ${MEALDB_API_BASE})`
    );
    throw new Error(`TheMealDB responded with ${response.status}`);
  }

  return response.json();
}

/** Wrap async route handlers for consistent error propagation */
function asyncHandler(
  fn: (req: Request, res: Response, next: NextFunction) => Promise<void>
) {
  return (req: Request, res: Response, next: NextFunction) => {
    fn(req, res, next).catch(next);
  };
}

/** GET /api/search?s=query */
router.get(
  "/search",
  asyncHandler(async (req, res) => {
    const query = String(req.query.s ?? "").trim();
    if (!query) {
      res.status(400).json({ error: "Query parameter 's' is required" });
      return;
    }

    const data = await fetchMealDB("search.php", { s: query });
    // Short cache — search results can change; SW handles client-side caching
    res.set("Cache-Control", "public, max-age=300");
    res.json(data);
  })
);

/** GET /api/meal/:id */
router.get(
  "/meal/:id",
  asyncHandler(async (req, res) => {
    const id = String(req.params.id).trim();
    if (!id) {
      res.status(400).json({ error: "Meal ID is required" });
      return;
    }

    const data = await fetchMealDB("lookup.php", { i: id });
    res.set("Cache-Control", "public, max-age=3600");
    res.json(data);
  })
);

/** GET /api/categories — cached in-memory with longer TTL */
router.get(
  "/categories",
  asyncHandler(async (_req, res) => {
    const cacheKey = "categories";
    const cached = getCached(cacheKey);

    if (cached) {
      res.set("Cache-Control", "public, max-age=3600");
      res.set("X-Cache", "HIT");
      res.json(cached);
      return;
    }

    const data = await fetchMealDB("categories.php");
    setCache(cacheKey, data, CATEGORIES_TTL_MS);
    res.set("Cache-Control", "public, max-age=3600");
    res.set("X-Cache", "MISS");
    res.json(data);
  })
);

/** GET /api/filter?c=category */
router.get(
  "/filter",
  asyncHandler(async (req, res) => {
    const category = String(req.query.c ?? "").trim();
    if (!category) {
      res.status(400).json({ error: "Query parameter 'c' is required" });
      return;
    }

    const data = await fetchMealDB("filter.php", { c: category });
    res.set("Cache-Control", "public, max-age=600");
    res.json(data);
  })
);

/** GET /api/random */
router.get(
  "/random",
  asyncHandler(async (_req, res) => {
    const data = await fetchMealDB("random.php");
    res.set("Cache-Control", "no-cache");
    res.json(data);
  })
);

export default router;
