import { createContext, useState, useEffect } from "react";
import { toast } from "react-toastify";

export const FavoritesContext = createContext();

export default function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState(() => {
    const savedFavorites = localStorage.getItem("favorites");

    return savedFavorites ? JSON.parse(savedFavorites) : [];
  });

  useEffect(() => {
    localStorage.setItem(
      "favorites",
      JSON.stringify(favorites)
    );
  }, [favorites]);

  const toggleFavorite = (restaurant) => {
    const exists = favorites.find(
      (item) => item.id === restaurant.id
    );

    if (exists) {
      setFavorites(
        favorites.filter(
          (item) => item.id !== restaurant.id
        )
      );

      toast.error(
        `${restaurant.name} removed from favorites 💔`
      );
    } else {
      setFavorites([...favorites, restaurant]);

      toast.success(
        `${restaurant.name} added to favorites ❤️`
      );
    }
  };

  return (
    <FavoritesContext.Provider
      value={{
        favorites,
        toggleFavorite,
      }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}