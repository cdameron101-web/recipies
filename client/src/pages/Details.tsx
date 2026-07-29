import { useParams, Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { getMeal } from "@/lib/api";
import { RecipeDetailView, RecipeDetailSkeleton } from "@/components/RecipeDetailView";
import { Button } from "@/components/ui/button";
import { getFavorite, saveFavorite, removeFavorite } from "@/features/favorites/db";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { ArrowLeft } from "lucide-react";
import { useOnlineStatus } from "@/hooks/useOnlineStatus";

export function DetailsPage() {
  const { id } = useParams<{ id: string }>();
  const [isFavorite, setIsFavorite] = useState(false);
  const isOnline = useOnlineStatus();

  const mealQuery = useQuery({
    queryKey: ["meal", id],
    queryFn: () => getMeal(id!),
    enabled: !!id,
  });

  // Load favorite status from IndexedDB
  useEffect(() => {
    if (!id) return;
    getFavorite(id).then((fav) => setIsFavorite(fav !== undefined));
  }, [id]);

  const handleToggleFavorite = async () => {
    const meal = mealQuery.data?.meals?.[0];
    if (!meal) return;

    if (isFavorite) {
      await removeFavorite(meal.idMeal);
      setIsFavorite(false);
      toast.success("Removed from favorites");
    } else {
      await saveFavorite(meal);
      setIsFavorite(true);
      toast.success("Saved to favorites — available offline");
    }
  };

  // Offline fallback: try IndexedDB if network fetch failed
  const [offlineMeal, setOfflineMeal] = useState<Awaited<ReturnType<typeof getFavorite>>>(undefined);

  useEffect(() => {
    if (!id || mealQuery.isSuccess) return;
    if (mealQuery.isError || !isOnline) {
      getFavorite(id).then(setOfflineMeal);
    }
  }, [id, mealQuery.isError, mealQuery.isSuccess, isOnline]);

  const meal = mealQuery.data?.meals?.[0] ?? offlineMeal ?? null;
  const isLoading = mealQuery.isLoading && !offlineMeal;

  return (
    <main id="main-content">
      <div className="container mx-auto px-4 pt-4">
        <Button variant="ghost" size="sm" asChild>
          <Link to="/">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back
          </Link>
        </Button>
      </div>

      {isLoading ? (
        <RecipeDetailSkeleton />
      ) : !meal ? (
        <div role="alert" className="container mx-auto px-4 py-12 text-center">
          <p className="text-lg font-medium">Recipe not found</p>
          {!isOnline && (
            <p className="mt-2 text-muted-foreground">
              You're offline and this recipe isn't in your favorites.
            </p>
          )}
          <Button variant="outline" className="mt-4" asChild>
            <Link to="/">Go home</Link>
          </Button>
        </div>
      ) : (
        <>
          {!isOnline && (
            <p className="container mx-auto px-4 text-sm text-muted-foreground" role="status">
              Viewing cached recipe (offline)
            </p>
          )}
          <RecipeDetailView
            meal={meal}
            isFavorite={isFavorite}
            onToggleFavorite={handleToggleFavorite}
          />
        </>
      )}
    </main>
  );
}
