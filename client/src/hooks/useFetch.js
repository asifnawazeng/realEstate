import { useState, useCallback } from "react";
import api from "../services/api";
import toast from "react-hot-toast";

export function useFetch() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchData = useCallback(async (method, endpoint, data = null, config = {}) => {
    setLoading(true);
    setError(null);

    try {
      let response;

      if (method === "GET") {
        response = await api.get(endpoint, config);
      } else if (method === "POST") {
        response = await api.post(endpoint, data, config);
      } else if (method === "PUT") {
        response = await api.put(endpoint, data, config);
      } else if (method === "DELETE") {
        response = await api.delete(endpoint, config);
      }

      return response.data;
    } catch (err) {
      const errorMessage = err.response?.data?.message || err.message || "An error occurred";
      setError(errorMessage);
      toast.error(errorMessage);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return { fetchData, loading, error };
}
