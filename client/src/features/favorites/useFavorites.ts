import { useCallback, useEffect, useState } from "react";
import {
  getAllFavorites,
  getFavorite,
  removeFavorite,
  saveFavorite,
} from "@/features/favorites/db";
import type { Meal } from "@/lib/types";

/** Reactive favorites state backed by IndexedDB */
export function useFavorites() {
  const [favorites, setFavorites] = useState<(Meal & { savedAt: number })[]>([]);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    setLoading(true);
    const all = await getAllFavorites();
    setFavorites(all);
    setLoading(false);
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const add = useCallback(
    async (meal: Meal) => {
      await saveFavorite(meal);
      await refresh();
    },
    [refresh]
  );

  const remove = useCallback(
    async (id: string) => {
      await removeFavorite(id);
      await refresh();
    },
    [refresh]
  );

  const isFav = useCallback(async (id: string) => {
    const fav = await getFavorite(id);
    return fav !== undefined;
  }, []);

  return { favorites, loading, add, remove, isFav, refresh };
}

/** Track favorite status for a single meal ID */
export function useIsFavorite(id: string | undefined) {
  const [isFav, setIsFav] = useState(false);

  useEffect(() => {
    if (!id) return;
    getFavorite(id).then((fav) => setIsFav(fav !== undefined));
  }, [id]);

  return [isFav, setIsFav] as const;
}
