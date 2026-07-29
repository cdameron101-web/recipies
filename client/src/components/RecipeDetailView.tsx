import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { getIngredients, getTags, type Meal } from "@/lib/types";
import { ExternalLink, Heart, Youtube } from "lucide-react";
import { cn } from "@/lib/utils";

interface RecipeDetailViewProps {
  meal: Meal;
  isFavorite: boolean;
  onToggleFavorite: () => void;
}

export function RecipeDetailView({ meal, isFavorite, onToggleFavorite }: RecipeDetailViewProps) {
  const ingredients = getIngredients(meal);
  const tags = getTags(meal);

  return (
    <article className="container mx-auto max-w-4xl px-4 py-6">
      <div className="grid gap-8 md:grid-cols-2">
        <div>
          <img
            src={meal.strMealThumb}
            alt={meal.strMeal}
            className="w-full rounded-lg shadow-md"
          />
        </div>
        <div className="space-y-4">
          <header>
            <h1 className="text-3xl font-bold">{meal.strMeal}</h1>
            <div className="mt-2 flex flex-wrap gap-2">
              {meal.strCategory && <Badge>{meal.strCategory}</Badge>}
              {meal.strArea && <Badge variant="secondary">{meal.strArea}</Badge>}
            </div>
          </header>

          <Button
            variant={isFavorite ? "default" : "outline"}
            onClick={onToggleFavorite}
            aria-pressed={isFavorite}
            aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
          >
            <Heart className={cn("h-4 w-4", isFavorite && "fill-current")} aria-hidden="true" />
            {isFavorite ? "Saved to favorites" : "Save to favorites"}
          </Button>

          {tags.length > 0 && (
            <div className="flex flex-wrap gap-1" aria-label="Tags">
              {tags.map((tag) => (
                <Badge key={tag} variant="outline">
                  {tag}
                </Badge>
              ))}
            </div>
          )}

          <div className="flex flex-wrap gap-2">
            {meal.strYoutube && (
              <Button variant="outline" size="sm" asChild>
                <a href={meal.strYoutube} target="_blank" rel="noopener noreferrer">
                  <Youtube className="h-4 w-4" aria-hidden="true" />
                  Watch on YouTube
                </a>
              </Button>
            )}
            {meal.strSource && (
              <Button variant="outline" size="sm" asChild>
                <a href={meal.strSource} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  Original recipe
                </a>
              </Button>
            )}
          </div>
        </div>
      </div>

      <section className="mt-8" aria-labelledby="ingredients-heading">
        <h2 id="ingredients-heading" className="mb-4 text-2xl font-semibold">
          Ingredients
        </h2>
        <ul className="grid gap-2 sm:grid-cols-2">
          {ingredients.map(({ ingredient, measure }) => (
            <li
              key={ingredient}
              className="flex justify-between rounded-md border px-4 py-2 text-sm"
            >
              <span>{ingredient}</span>
              <span className="text-muted-foreground">{measure}</span>
            </li>
          ))}
        </ul>
      </section>

      {meal.strInstructions && (
        <section className="mt-8" aria-labelledby="instructions-heading">
          <h2 id="instructions-heading" className="mb-4 text-2xl font-semibold">
            Instructions
          </h2>
          <div className="prose prose-sm dark:prose-invert max-w-none whitespace-pre-line leading-relaxed">
            {meal.strInstructions}
          </div>
        </section>
      )}
    </article>
  );
}

export function RecipeDetailSkeleton() {
  return (
    <div className="container mx-auto max-w-4xl px-4 py-6" aria-busy="true" aria-label="Loading recipe">
      <div className="grid gap-8 md:grid-cols-2">
        <Skeleton className="aspect-square w-full rounded-lg" />
        <div className="space-y-4">
          <Skeleton className="h-10 w-3/4" />
          <Skeleton className="h-6 w-1/2" />
          <Skeleton className="h-10 w-40" />
        </div>
      </div>
      <div className="mt-8 space-y-3">
        <Skeleton className="h-8 w-32" />
        {Array.from({ length: 6 }).map((_, i) => (
          <Skeleton key={i} className="h-10 w-full" />
        ))}
      </div>
    </div>
  );
}
