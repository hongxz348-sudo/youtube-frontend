import { useEffect, useState } from "react";

import categoryService from "@/services/admin/categoryService";

const useCategories = () => {
  const [categories, setCategories] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;

    const loadCategories = async () => {
      try {
        const data = await categoryService.getCategories();
        if (active) {
          setCategories(Array.isArray(data) ? data : []);
          setError(null);
        }
      } catch (fetchError) {
        if (active) {
          setError(
            fetchError.response?.data?.message ||
              "Failed to load categories",
          );
        }
      } finally {
        if (active) setIsLoading(false);
      }
    };

    void loadCategories();

    return () => {
      active = false;
    };
  }, []);

  return { categories, isLoading, error };
};

export default useCategories;
