import type {
  CategoriesResponse,
  FilterResponse,
  LookupResponse,
  RandomResponse,
  SearchResponse,
} from "./types";

const API_BASE = "/api";

class ApiError extends Error {
  constructor(
    message: string,
    public status: number
  ) {
    super(message);
    this.name = "ApiError";
  }
}

/** All API calls go through our Express proxy — never TheMealDB directly */
async function fetchApi<T>(path: string): Promise<T> {
  const response = await fetch(`${API_BASE}${path}`);

  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new ApiError(
      (body as { error?: string }).error ?? `Request failed (${response.status})`,
      response.status
    );
  }

  return response.json() as Promise<T>;
}

export function searchMeals(query: string): Promise<SearchResponse> {
  return fetchApi<SearchResponse>(`/search?s=${encodeURIComponent(query)}`);
}

export function getMeal(id: string): Promise<LookupResponse> {
  return fetchApi<LookupResponse>(`/meal/${encodeURIComponent(id)}`);
}

export function getCategories(): Promise<CategoriesResponse> {
  return fetchApi<CategoriesResponse>("/categories");
}

export function filterByCategory(category: string): Promise<FilterResponse> {
  return fetchApi<FilterResponse>(`/filter?c=${encodeURIComponent(category)}`);
}

export function getRandomMeal(): Promise<RandomResponse> {
  return fetchApi<RandomResponse>("/random");
}

export { ApiError };
