import { createContext, useContext, useMemo } from "react";
import useLocalStorage from "../hooks/useLocalStorage";

const FavoritesContext = createContext(null);

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useLocalStorage(
    "quoteverse-favorites",
    []
  );

  const addFavorite = (quote) => {
    setFavorites((previousFavorites) => {
      const alreadySaved = previousFavorites.some(
        (favorite) => favorite.id === quote.id
      );

      if (alreadySaved) return previousFavorites;

      return [...previousFavorites, quote];
    });
  };

  const removeFavorite = (quoteId) => {
    setFavorites((previousFavorites) =>
      previousFavorites.filter(
        (quote) => quote.id !== quoteId
      )
    );
  };

  const isFavorite = (quoteId) =>
    favorites.some((quote) => quote.id === quoteId);

  const value = useMemo(
    () => ({
      favorites,
      addFavorite,
      removeFavorite,
      isFavorite,
    }),
    [favorites]
  );

  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const context = useContext(FavoritesContext);

  if (!context) {
    throw new Error(
      "useFavorites must be used inside FavoritesProvider"
    );
  }

  return context;
}
