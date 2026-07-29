import { openDB, type DBSchema, type IDBPDatabase } from "idb";
import type { Meal } from "@/lib/types";

const DB_NAME = "recipes-favorites";
const DB_VERSION = 1;
const STORE_NAME = "favorites";

interface FavoritesDB extends DBSchema {
  favorites: {
    key: string;
    value: Meal & { savedAt: number };
    indexes: { "by-savedAt": number };
  };
}

let dbPromise: Promise<IDBPDatabase<FavoritesDB>> | null = null;

function getDB(): Promise<IDBPDatabase<FavoritesDB>> {
  if (!dbPromise) {
    dbPromise = openDB<FavoritesDB>(DB_NAME, DB_VERSION, {
      upgrade(db) {
        const store = db.createObjectStore(STORE_NAME, { keyPath: "idMeal" });
        store.createIndex("by-savedAt", "savedAt");
      },
    });
  }
  return dbPromise;
}

/** Persist a full meal object for offline viewing */
export async function saveFavorite(meal: Meal): Promise<void> {
  const db = await getDB();
  await db.put(STORE_NAME, { ...meal, savedAt: Date.now() });
}

export async function removeFavorite(id: string): Promise<void> {
  const db = await getDB();
  await db.delete(STORE_NAME, id);
}

export async function getFavorite(id: string): Promise<(Meal & { savedAt: number }) | undefined> {
  const db = await getDB();
  return db.get(STORE_NAME, id);
}

export async function getAllFavorites(): Promise<(Meal & { savedAt: number })[]> {
  const db = await getDB();
  const all = await db.getAllFromIndex(STORE_NAME, "by-savedAt");
  // Most recently saved first
  return all.reverse();
}

export async function isFavorite(id: string): Promise<boolean> {
  const fav = await getFavorite(id);
  return fav !== undefined;
}

export async function toggleFavorite(meal: Meal): Promise<boolean> {
  const existing = await getFavorite(meal.idMeal);
  if (existing) {
    await removeFavorite(meal.idMeal);
    return false;
  }
  await saveFavorite(meal);
  return true;
}
