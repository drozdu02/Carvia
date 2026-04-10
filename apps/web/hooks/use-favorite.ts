import { useAtom } from "jotai";
import { atomWithStorage } from "jotai/utils";

const favoriteAtom = atomWithStorage<number[]>("favorite", []);

export const useFavorite = () => {
  const [favorites, setFavorites] = useAtom(favoriteAtom);

  const toggleFavorite = (id: number) => {
    setFavorites((prev) => {
      if (prev.includes(id)) {
        return prev.filter((favId) => favId !== id);
      } else {
        return [...prev, id];
      }
    });
  };

  const isFavorite = (id: number) => favorites.includes(id);

  return {
    favorites,
    toggleFavorite,
    isFavorite
  };
};