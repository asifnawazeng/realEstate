import { useState, useEffect } from "react";
import api from "../services/api";
import toast from "react-hot-toast";

export function useFavorites() {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchFavorites = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await api.get("/favorites");
      setFavorites(response.data.favorites || response.data);
    } catch (err) {
      const errorMessage = err.response?.data?.message || err.message;
      setError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const addFavorite = async (propertyId) => {
    try {
      const response = await api.post(`/favorites/${propertyId}`);
      await fetchFavorites();
      toast.success(response.data?.message || "Added to favorites");
      return response.data;
    } catch (err) {
      const errorMessage = err.response?.data?.message || err.message;
      toast.error(errorMessage);
    }
  };

  const removeFavorite = async (propertyId) => {
    try {
      const response = await api.delete(`/favorites/${propertyId}`);
      await fetchFavorites();
      toast.success(response.data?.message || "Removed from favorites");
      return response.data;
    } catch (err) {
      const errorMessage = err.response?.data?.message || err.message;
      toast.error(errorMessage);
    }
  };

  useEffect(() => {
    fetchFavorites();
  }, []);

  return {
    favorites,
    loading,
    error,
    refetch: fetchFavorites,
    addFavorite,
    removeFavorite,
  };
}
