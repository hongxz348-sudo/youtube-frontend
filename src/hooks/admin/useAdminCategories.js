import { useCallback, useEffect, useState } from "react";

import categoryService from "@/services/admin/categoryService";

const getErrorMessage = (error, fallback) =>
  error.response?.data?.message || fallback;

export default function useAdminCategories() {
  const [categories, setCategories] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const refetch = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const data = await categoryService.getCategories();
      setCategories(Array.isArray(data) ? data : []);
      return data;
    } catch (fetchError) {
      setError(
        getErrorMessage(fetchError, "Failed to load categories"),
      );
      return null;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const createCategory = async (request) => {
    setError(null);

    try {
      const category = await categoryService.createCategory(request);
      setCategories((current) =>
        [...current, category].sort((left, right) =>
          left.name.localeCompare(right.name),
        ),
      );
      return category;
    } catch (createError) {
      const message = getErrorMessage(
        createError,
        "Failed to create category",
      );
      setError(message);
      throw createError;
    }
  };

  const updateCategory = async (id, request) => {
    setError(null);

    try {
      const category = await categoryService.updateCategory(id, request);
      setCategories((current) =>
        current
          .map((item) => (item.id === id ? category : item))
          .sort((left, right) => left.name.localeCompare(right.name)),
      );
      return category;
    } catch (updateError) {
      const message = getErrorMessage(
        updateError,
        "Failed to update category",
      );
      setError(message);
      throw updateError;
    }
  };

  const deleteCategory = async (id) => {
    setError(null);

    try {
      await categoryService.deleteCategory(id);
      setCategories((current) =>
        current.filter((category) => category.id !== id),
      );
      return true;
    } catch (deleteError) {
      const message = getErrorMessage(
        deleteError,
        "Failed to delete category",
      );
      setError(message);
      throw deleteError;
    }
  };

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
            getErrorMessage(fetchError, "Failed to load categories"),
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

  return {
    categories,
    isLoading,
    error,
    refetch,
    createCategory,
    updateCategory,
    deleteCategory,
  };
}
