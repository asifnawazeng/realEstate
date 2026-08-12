import { createContext, useContext, useEffect, useState } from "react";
import api from "../services/api";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const [token, setToken] = useState(() => {
    return localStorage.getItem("token") || null;
  });

  const [favorites, setFavorites] = useState([]);
  const [favoritesLoading, setFavoritesLoading] = useState(false);

  // Login
  const login = (userData, userToken) => {
    setUser(userData);
    setToken(userToken);

    localStorage.setItem("user", JSON.stringify(userData));
    localStorage.setItem("token", userToken);
  };

  // Logout
  const logout = () => {
    setUser(null);
    setToken(null);
    setFavorites([]);

    localStorage.removeItem("user");
    localStorage.removeItem("token");
  };

  // Load favorites once when user logs in
  useEffect(() => {
    const fetchFavorites = async () => {
      if (!user || !token) {
        setFavorites([]);
        return;
      }

      try {
        setFavoritesLoading(true);

        const response = await api.get("/favorites");

        setFavorites(response.data.favorites || []);
      } catch (error) {
        console.error(
          "Failed to load favorites:",
          error
        );

        setFavorites([]);
      } finally {
        setFavoritesLoading(false);
      }
    };

    fetchFavorites();
  }, [user, token]);

  // Add favorite
  const addFavorite = async (propertyId) => {
    try {
      await api.post(`/favorites/${propertyId}`);

      setFavorites((current) => {
        if (
          current.some(
            (favorite) =>
              favorite._id === propertyId ||
              favorite === propertyId
          )
        ) {
          return current;
        }

        return [...current, propertyId];
      });

      return true;
    } catch (error) {
      console.error(
        "Failed to add favorite:",
        error
      );

      return false;
    }
  };

  // Remove favorite
  const removeFavorite = async (propertyId) => {
    try {
      await api.delete(`/favorites/${propertyId}`);

      setFavorites((current) =>
        current.filter(
          (favorite) =>
            favorite._id !== propertyId &&
            favorite !== propertyId
        )
      );

      return true;
    } catch (error) {
      console.error(
        "Failed to remove favorite:",
        error
      );

      return false;
    }
  };

  // Check if property is favorite
  const isFavorite = (propertyId) => {
    return favorites.some(
      (favorite) =>
        favorite._id === propertyId ||
        favorite === propertyId
    );
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        login,
        logout,

        favorites,
        favoritesLoading,
        addFavorite,
        removeFavorite,
        isFavorite,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}