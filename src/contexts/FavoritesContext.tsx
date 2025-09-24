
import { createContext, useContext, useState, type ReactNode } from "react";
import { type Task } from "../types/dataTypes";

interface FavoritesContextType {
  favorites: Task[];
  addFavorite: (task: Task) => void;
  removeFavorite: (id: string) => void;
  isFavorite: (id: string) => boolean;
}

const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined);

export function FavoritesProvider({ children }: { children: ReactNode }) {
    const [favorites, setFavorites] = useState<Task[]>([]);

    const addFavorite = (task: Task) => {
        if (!favorites.some(fav => fav.id === task.id)) {
        setFavorites(prevFavorites => [...prevFavorites, task]);
        }
    };

    const removeFavorite = (id: string) => {
        setFavorites(prevFavorites => prevFavorites.filter(item => item.id !== id));
    };

    const isFavorite = (id: string) => {
        return favorites.some(item => item.id === id);
    };

    return (
        <FavoritesContext.Provider value={{ favorites, addFavorite, removeFavorite, isFavorite }}>
            {children}
        </FavoritesContext.Provider>
        );
    }

export function useFavorites() {
    const context = useContext(FavoritesContext);
    if (context === undefined) {
        throw new Error("useFavorites deve ser usado dentro de um FavoritesProvider");
    }
    return context;
}