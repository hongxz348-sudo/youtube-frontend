import { useCallback, useEffect, useRef, useState } from "react";

import userService from "@/services/admin/userService";

const PAGE_SIZE = 10;
const SEARCH_DELAY = 400;

const getUsers = (data) => {
  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.content)) return data.content;
  if (Array.isArray(data?.users)) return data.users;
  return [];
};

const getErrorMessage = (error) =>
  error.response?.data?.message ||
  error.response?.data ||
  "Failed to load users";

export default function useAdminUsers() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [totalElements, setTotalElements] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const requestIdRef = useRef(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search.trim());
    }, SEARCH_DELAY);

    return () => clearTimeout(timer);
  }, [search]);

  const loadUsers = useCallback(async () => {
    const requestId = ++requestIdRef.current;
    setIsLoading(true);
    setError(null);

    try {
      const data = await userService.getUsers({
        search: debouncedSearch,
        page,
        size: PAGE_SIZE,
      });

      if (requestId !== requestIdRef.current) return;

      setUsers(getUsers(data));
      setTotalPages(Number(data?.totalPages) || 0);
      setTotalElements(Number(data?.totalElements) || 0);
    } catch (fetchError) {
      if (requestId !== requestIdRef.current) return;
      setError(getErrorMessage(fetchError));
      setUsers([]);
      setTotalPages(0);
      setTotalElements(0);
    } finally {
      if (requestId === requestIdRef.current) setIsLoading(false);
    }
  }, [debouncedSearch, page]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void loadUsers();
  }, [loadUsers]);

  const updateSearch = (value) => {
    setSearch(value);
    setPage(0);
  };

  const createUser = async (request) => {
    const created = await userService.createUser(request);
    setTotalElements((current) => current + 1);
    return created;
  };

  const updateRole = async (id, role) => {
    const updated = await userService.updateRole(id, role);
    setUsers((current) =>
      current.map((user) =>
        String(user.id) === String(id)
          ? { ...user, ...(updated || {}), role }
          : user,
      ),
    );
  };

  const deleteUser = async (id) => {
    await userService.deleteUser(id);
    setUsers((current) =>
      current.filter((user) => String(user.id) !== String(id)),
    );
    setTotalElements((current) => Math.max(0, current - 1));
  };

  return {
    users,
    search,
    page,
    totalPages,
    totalElements,
    isLoading,
    error,
    setSearch: updateSearch,
    setPage,
    refetch: loadUsers,
    createUser,
    updateRole,
    deleteUser,
  };
}
