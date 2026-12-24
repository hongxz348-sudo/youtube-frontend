import { useCallback, useEffect, useRef, useState } from "react";
import dashboardCommentService from "@/services/dashboard/commentService";
import videoService from "@/services/public/videoService";

const PAGE_SIZE = 10;
const SEARCH_DELAY = 400;

function getComments(data) {
  return Array.isArray(data?.content) ? data.content : [];
}

export default function useDashboardComments() {
  const [comments, setComments] = useState([]);
  const [videos, setVideos] = useState([]);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [totalElements, setTotalElements] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const requestIdRef = useRef(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search.trim());
    }, SEARCH_DELAY);

    return () => clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    let active = true;

    const loadVideos = async () => {
      try {
        const data = await videoService.getAllVideos("", 0, 10);
        if (active) setVideos(data?.content ?? []);
      } catch {
        if (active) setVideos([]);
      }
    };

    loadVideos();
    return () => {
      active = false;
    };
  }, []);

  const loadComments = useCallback(async () => {
    const requestId = ++requestIdRef.current;
    setLoading(true);
    setError("");

    try {
      const data = await dashboardCommentService.getAll({
        keyword: debouncedSearch,
        page,
        size: PAGE_SIZE,
      });

      if (requestId !== requestIdRef.current) return;

      setComments(getComments(data));
      setTotalPages(Number(data?.totalPages) || 0);
      setTotalElements(Number(data?.totalElements) || 0);
    } catch (err) {
      if (requestId !== requestIdRef.current) return;
      setError(
        err.response?.data?.message ||
          err.response?.data ||
          "Failed to load comments."
      );
      setComments([]);
    } finally {
      if (requestId === requestIdRef.current) setLoading(false);
    }
  }, [debouncedSearch, page]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadComments();
  }, [loadComments]);

  const updateSearch = (value) => {
    setSearch(value);
    setPage(0);
  };

  const replyToComment = async (commentId, content) => {
    const reply = await dashboardCommentService.reply(
      commentId,
      content
    );

    setComments((current) =>
      current.map((comment) =>
        String(comment.id ?? comment.commentId) === String(commentId)
          ? {
              ...comment,
              replyCount: (Number(comment.replyCount) || 0) + 1,
            }
          : comment
      )
    );

    return reply;
  };

  const deleteComment = async (commentId) => {
    await dashboardCommentService.remove(commentId);
    setComments((current) =>
      current.filter(
        (comment) =>
          String(comment.id ?? comment.commentId) !== String(commentId)
      )
    );
    setTotalElements((current) => Math.max(0, current - 1));
  };

  return {
    comments,
    videos,
    search,
    page,
    totalPages,
    totalElements,
    loading,
    error,
    setSearch: updateSearch,
    setPage,
    reload: loadComments,
    replyToComment,
    deleteComment,
  };
}
