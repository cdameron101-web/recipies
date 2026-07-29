import { Link } from "react-router-dom";
import { Heart } from "lucide-react";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { MealSummary } from "@/lib/types";
import { cn } from "@/lib/utils";

interface RecipeCardProps {
  meal: MealSummary & { strCategory?: string | null; strArea?: string | null };
  isFavorite?: boolean;
  onToggleFavorite?: (meal: MealSummary) => void;
  showCategory?: boolean;
}

export function RecipeCard({
  meal,
  isFavorite = false,
  onToggleFavorite,
  showCategory = true,
}: RecipeCardProps) {
  return (
    <Card className="group overflow-hidden transition-shadow hover:shadow-md">
      <Link to={`/recipe/${meal.idMeal}`} className="block">
        <div className="relative aspect-[4/3] overflow-hidden bg-muted">
          <img
            src={meal.strMealThumb}
            alt={meal.strMeal}
            loading="lazy"
            className="h-full w-full object-cover transition-transform group-hover:scale-105"
          />
        </div>
        <CardContent className="p-4">
          <h3 className="line-clamp-2 font-semibold leading-tight">{meal.strMeal}</h3>
          {showCategory && (meal.strCategory || meal.strArea) && (
            <div className="mt-2 flex flex-wrap gap-1">
              {meal.strCategory && (
                <Badge variant="secondary">{meal.strCategory}</Badge>
              )}
              {meal.strArea && <Badge variant="outline">{meal.strArea}</Badge>}
            </div>
          )}
        </CardContent>
      </Link>
      {onToggleFavorite && (
        <CardFooter className="p-4 pt-0">
          <Button
            variant="ghost"
            size="sm"
            className="w-full"
            aria-pressed={isFavorite}
            aria-label={isFavorite ? `Remove ${meal.strMeal} from favorites` : `Add ${meal.strMeal} to favorites`}
            onClick={(e) => {
              e.preventDefault();
              onToggleFavorite(meal);
            }}
          >
            <Heart
              className={cn("h-4 w-4", isFavorite && "fill-primary text-primary")}
              aria-hidden="true"
            />
            {isFavorite ? "Saved" : "Save"}
          </Button>
        </CardFooter>
      )}
    </Card>
  );
}

export function RecipeCardSkeleton() {
  return (
    <Card className="overflow-hidden">
      <div className="aspect-[4/3] bg-muted animate-pulse" aria-hidden="true" />
      <CardContent className="space-y-2 p-4">
        <div className="h-5 w-3/4 rounded bg-muted animate-pulse" />
        <div className="h-4 w-1/2 rounded bg-muted animate-pulse" />
      </CardContent>
    </Card>
  );
}
