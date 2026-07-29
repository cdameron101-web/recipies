/** Meal types from TheMealDB API (via our proxy) */

export interface MealSummary {
  idMeal: string;
  strMeal: string;
  strMealThumb: string;
}

export interface Meal extends MealSummary {
  strDrinkAlternate?: string | null;
  strCategory?: string | null;
  strArea?: string | null;
  strInstructions?: string | null;
  strTags?: string | null;
  strYoutube?: string | null;
  strSource?: string | null;
  strImageSource?: string | null;
  strCreativeCommonsConfirmed?: string | null;
  dateModified?: string | null;
  [key: `strIngredient${number}`]: string | null | undefined;
  [key: `strMeasure${number}`]: string | null | undefined;
}

export interface Category {
  idCategory: string;
  strCategory: string;
  strCategoryThumb: string;
  strCategoryDescription: string;
}

export interface SearchResponse {
  meals: Meal[] | null;
}

export interface LookupResponse {
  meals: Meal[] | null;
}

export interface CategoriesResponse {
  categories: Category[];
}

export interface FilterResponse {
  meals: MealSummary[] | null;
}

export interface RandomResponse {
  meals: Meal[] | null;
}

/** Extract non-empty ingredient/measure pairs from a full meal */
export function getIngredients(meal: Meal): { ingredient: string; measure: string }[] {
  const items: { ingredient: string; measure: string }[] = [];
  for (let i = 1; i <= 20; i++) {
    const ingredient = meal[`strIngredient${i}`]?.trim();
    if (ingredient) {
      const measure = meal[`strMeasure${i}`]?.trim() ?? "";
      items.push({ ingredient, measure });
    }
  }
  return items;
}

/** Parse comma-separated tags */
export function getTags(meal: Meal): string[] {
  if (!meal.strTags) return [];
  return meal.strTags.split(",").map((t) => t.trim()).filter(Boolean);
}
