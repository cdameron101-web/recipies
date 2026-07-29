import { useSearchParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { searchMeals, getCategories, filterByCategory, getRandomMeal } from "@/lib/api";
import { RecipeCard, RecipeCardSkeleton } from "@/components/RecipeCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useFavorites } from "@/features/favorites/useFavorites";
import { getMeal } from "@/lib/api";
import { saveFavorite, removeFavorite, getFavorite } from "@/features/favorites/db";
import { toast } from "sonner";
import { Shuffle } from "lucide-react";
import { useState } from "react";
import type { MealSummary } from "@/lib/types";

export function HomePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get("q") ?? "";
  const category = searchParams.get("category") ?? "";
  const { favorites, refresh } = useFavorites();
  const [randomLoading, setRandomLoading] = useState(false);

  const favoriteIds = new Set(favorites.map((f) => f.idMeal));

  const categoriesQuery = useQuery({
    queryKey: ["categories"],
    queryFn: getCategories,
  });

  const searchQuery = useQuery({
    queryKey: ["search", query],
    queryFn: () => searchMeals(query),
    enabled: !!query && !category,
  });

  const filterQuery = useQuery({
    queryKey: ["filter", category],
    queryFn: () => filterByCategory(category),
    enabled: !!category,
  });

  const activeQuery = category ? filterQuery : searchQuery;
  const meals: MealSummary[] = activeQuery.data?.meals ?? [];
  const hasActiveFilter = !!query || !!category;
  const isLoading = hasActiveFilter && (activeQuery.isLoading || categoriesQuery.isLoading);

  const handleCategoryClick = (cat: string) => {
    setSearchParams({ category: cat });
  };

  const handleClearFilters = () => {
    setSearchParams({});
  };

  const handleToggleFavorite = async (meal: MealSummary) => {
    const existing = await getFavorite(meal.idMeal);
    if (existing) {
      await removeFavorite(meal.idMeal);
      toast.success("Removed from favorites");
    } else {
      // Fetch full meal details before saving for offline viewing
      try {
        const detail = await getMeal(meal.idMeal);
        const fullMeal = detail.meals?.[0];
        if (fullMeal) {
          await saveFavorite(fullMeal);
          toast.success("Saved to favorites");
        }
      } catch {
        // Offline fallback — save summary data
        await saveFavorite(meal as Parameters<typeof saveFavorite>[0]);
        toast.success("Saved to favorites (summary only)");
      }
    }
    await refresh();
  };

  const handleRandom = async () => {
    setRandomLoading(true);
    try {
      const data = await getRandomMeal();
      const meal = data.meals?.[0];
      if (meal) {
        setSearchParams({ q: meal.strMeal });
      }
    } catch {
      toast.error("Could not fetch a random recipe");
    } finally {
      setRandomLoading(false);
    }
  };

  return (
    <main id="main-content" className="container mx-auto px-4 py-6">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold">
            {category ? `${category} Recipes` : query ? `Results for "${query}"` : "Browse Recipes"}
          </h1>
          {(query || category) && (
            <Button variant="link" className="h-auto p-0 text-sm" onClick={handleClearFilters}>
              Clear filters
            </Button>
          )}
        </div>
        <Button variant="outline" size="sm" onClick={handleRandom} disabled={randomLoading}>
          <Shuffle className="h-4 w-4" aria-hidden="true" />
          Surprise me
        </Button>
      </div>

      {/* Category chips */}
      <section aria-label="Categories" className="mb-6">
        <div className="flex flex-wrap gap-2">
          {categoriesQuery.isLoading
            ? Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="h-7 w-20 animate-pulse rounded-full bg-muted" />
              ))
            : categoriesQuery.data?.categories.map((cat) => (
                <button
                  key={cat.idCategory}
                  onClick={() => handleCategoryClick(cat.strCategory)}
                  aria-pressed={category === cat.strCategory}
                  className="focus-visible:outline-none"
                >
                  <Badge
                    variant={category === cat.strCategory ? "default" : "secondary"}
                    className="cursor-pointer transition-colors hover:bg-primary/80"
                  >
                    {cat.strCategory}
                  </Badge>
                </button>
              ))}
        </div>
      </section>

      {/* Results grid */}
      {!hasActiveFilter ? (
        <div className="rounded-lg border p-12 text-center">
          <p className="text-lg font-medium">Welcome to Recipes</p>
          <p className="mt-1 text-muted-foreground">
            Search for a recipe, pick a category above, or hit "Surprise me" for inspiration.
          </p>
        </div>
      ) : isLoading ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" aria-busy="true">
          {Array.from({ length: 8 }).map((_, i) => (
            <RecipeCardSkeleton key={i} />
          ))}
        </div>
      ) : activeQuery.isError ? (
        <div role="alert" className="rounded-lg border border-destructive/50 bg-destructive/10 p-6 text-center">
          <p className="font-medium text-destructive">Failed to load recipes</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Check your connection or try again later.
          </p>
          <Button variant="outline" className="mt-4" onClick={() => activeQuery.refetch()}>
            Retry
          </Button>
        </div>
      ) : meals.length === 0 ? (
        <div className="rounded-lg border p-12 text-center">
          <p className="text-lg font-medium">No recipes found</p>
          <p className="mt-1 text-muted-foreground">
            Try a different search term or browse by category.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {meals.map((meal) => (
            <RecipeCard
              key={meal.idMeal}
              meal={meal}
              isFavorite={favoriteIds.has(meal.idMeal)}
              onToggleFavorite={handleToggleFavorite}
            />
          ))}
        </div>
      )}
    </main>
  );
}
