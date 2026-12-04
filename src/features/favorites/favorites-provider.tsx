import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type PropsWithChildren,
} from "react";

import { loadFavorites, saveFavorites } from "./favorites-storage";

export interface FavoritesContextValue {
  /** Favorite breed names, in the order they were added. */
  favorites: string[];
  /** False until the saved favorites have been read from storage. */
  isLoaded: boolean;
  isFavorite: (name: string) => boolean;
  /** Adds or removes a breed. Resolves to `true` if it is now a favorite. */
  toggleFavorite: (name: string) => Promise<boolean>;
  removeFavorite: (name: string) => Promise<void>;
}

const FavoritesContext = createContext<FavoritesContextValue | null>(null);

/**
 * Single source of truth for favorite breeds. Changes show immediately and
 * persist to AsyncStorage; if saving fails the change is rolled back and the
 * returned promise rejects.
 */
export function FavoritesProvider({ children }: PropsWithChildren) {
  const [favorites, setFavorites] = useState<string[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  // Latest list, so rapid successive updates never build on stale state.
  const favoritesRef = useRef<string[]>([]);

  useEffect(() => {
    let isActive = true;

    loadFavorites()
      .then((names) => {
        if (isActive) {
          favoritesRef.current = names;
          setFavorites(names);
        }
      })
      .catch((error: unknown) => {
        console.error("Failed to load favorites", error);
      })
      .finally(() => {
        if (isActive) {
          setIsLoaded(true);
        }
      });

    return () => {
      isActive = false;
    };
  }, []);

  const update = useCallback(
    async (compute: (current: string[]) => string[]) => {
      const previous = favoritesRef.current;
      const next = compute(previous);

      favoritesRef.current = next;
      setFavorites(next);

      try {
        await saveFavorites(next);
      } catch (error) {
        favoritesRef.current = previous;
        setFavorites(previous);
        throw error;
      }
    },
    [],
  );

  const toggleFavorite = useCallback(
    async (name: string) => {
      const willBeFavorite = !favoritesRef.current.includes(name);
      await update((current) =>
        willBeFavorite
          ? [...current, name]
          : current.filter((item) => item !== name),
      );
      return willBeFavorite;
    },
    [update],
  );

  const removeFavorite = useCallback(
    (name: string) =>
      update((current) => current.filter((item) => item !== name)),
    [update],
  );

  const isFavorite = useCallback(
    (name: string) => favorites.includes(name),
    [favorites],
  );

  const value = useMemo<FavoritesContextValue>(
    () => ({ favorites, isLoaded, isFavorite, toggleFavorite, removeFavorite }),
    [favorites, isLoaded, isFavorite, toggleFavorite, removeFavorite],
  );

  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites(): FavoritesContextValue {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error("useFavorites must be used within a FavoritesProvider");
  }
  return context;
}
