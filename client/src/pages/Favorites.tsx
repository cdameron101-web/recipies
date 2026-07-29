import { useMemo, useState } from "react";
import { useFavorites } from "@/features/favorites/useFavorites";
import { RecipeCard, RecipeCardSkeleton } from "@/components/RecipeCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { HeartOff, SortAsc } from "lucide-react";

type SortOption = "recent" | "name" | "category";

export function FavoritesPage() {
  const { favorites, loading, remove, refresh } = useFavorites();
  const [filter, setFilter] = useState("");
  const [sort, setSort] = useState<SortOption>("recent");

  const filtered = useMemo(() => {
    let list = [...favorites];

    if (filter.trim()) {
      const q = filter.toLowerCase();
      list = list.filter(
        (m) =>
          m.strMeal.toLowerCase().includes(q) ||
          m.strCategory?.toLowerCase().includes(q) ||
          m.strArea?.toLowerCase().includes(q)
      );
    }

    switch (sort) {
      case "name":
        list.sort((a, b) => a.strMeal.localeCompare(b.strMeal));
        break;
      case "category":
        list.sort((a, b) => (a.strCategory ?? "").localeCompare(b.strCategory ?? ""));
        break;
      // "recent" is default order from IndexedDB (most recent first)
    }

    return list;
  }, [favorites, filter, sort]);

  const handleRemove = async (id: string, name: string) => {
    await remove(id);
    toast.success(`Removed "${name}" from favorites`);
  };

  return (
    <main id="main-content" className="container mx-auto px-4 py-6">
      <header className="mb-6">
        <h1 className="text-2xl font-bold">My Favorites</h1>
        <p className="text-muted-foreground">
          Saved locally — available even when offline ({favorites.length} recipes)
        </p>
      </header>

      {favorites.length > 0 && (
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center">
          <label htmlFor="fav-filter" className="sr-only">
            Filter favorites
          </label>
          <Input
            id="fav-filter"
            placeholder="Filter favorites…"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="sm:max-w-xs"
          />
          <div className="flex items-center gap-2">
            <SortAsc className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
            <label htmlFor="fav-sort" className="sr-only">
              Sort favorites
            </label>
            <select
              id="fav-sort"
              value={sort}
              onChange={(e) => setSort(e.target.value as SortOption)}
              className="h-10 rounded-md border border-input bg-background px-3 text-sm"
            >
              <option value="recent">Most recent</option>
              <option value="name">Name</option>
              <option value="category">Category</option>
            </select>
          </div>
          <Button variant="outline" size="sm" onClick={refresh}>
            Refresh
          </Button>
        </div>
      )}

      {loading ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" aria-busy="true">
          {Array.from({ length: 4 }).map((_, i) => (
            <RecipeCardSkeleton key={i} />
          ))}
        </div>
      ) : favorites.length === 0 ? (
        <div className="rounded-lg border p-12 text-center">
          <HeartOff className="mx-auto h-12 w-12 text-muted-foreground" aria-hidden="true" />
          <p className="mt-4 text-lg font-medium">No favorites yet</p>
          <p className="mt-1 text-muted-foreground">
            Browse recipes and tap the heart icon to save them for offline viewing.
          </p>
        </div>
      ) : filtered.length === 0 ? (
        <div className="rounded-lg border p-8 text-center">
          <p className="text-muted-foreground">No favorites match your filter.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((meal) => (
            <div key={meal.idMeal} className="relative">
              <RecipeCard meal={meal} isFavorite showCategory />
              <Button
                variant="destructive"
                size="sm"
                className="absolute right-2 top-2 opacity-0 transition-opacity group-hover:opacity-100 focus:opacity-100 [.relative:hover_&]:opacity-100"
                aria-label={`Remove ${meal.strMeal} from favorites`}
                onClick={() => handleRemove(meal.idMeal, meal.strMeal)}
              >
                Remove
              </Button>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}
