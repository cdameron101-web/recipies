import { Link, useNavigate } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Heart, Search, ChefHat } from "lucide-react";
import { FormEvent, useState } from "react";

interface HeaderProps {
  onSearch?: (query: string) => void;
  initialQuery?: string;
}

export function Header({ onSearch, initialQuery = "" }: HeaderProps) {
  const [query, setQuery] = useState(initialQuery);
  const navigate = useNavigate();

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (trimmed) {
      onSearch?.(trimmed);
      navigate(`/?q=${encodeURIComponent(trimmed)}`);
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        Skip to main content
      </a>
      <div className="container mx-auto flex flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
        <Link
          to="/"
          className="flex items-center gap-2 text-xl font-bold text-primary"
          aria-label="Recipes home"
        >
          <ChefHat className="h-6 w-6" aria-hidden="true" />
          Recipes
        </Link>

        <form onSubmit={handleSubmit} className="flex flex-1 items-center gap-2 sm:max-w-md" role="search">
          <label htmlFor="search-input" className="sr-only">
            Search recipes
          </label>
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
            <Input
              id="search-input"
              type="search"
              placeholder="Search recipes…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="pl-9"
            />
          </div>
          <Button type="submit" size="sm" aria-label="Submit search">
            Search
          </Button>
        </form>

        <nav className="flex items-center gap-1" aria-label="Main navigation">
          <Button variant="ghost" size="sm" asChild>
            <Link to="/favorites">
              <Heart className="h-4 w-4" aria-hidden="true" />
              Favorites
            </Link>
          </Button>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
