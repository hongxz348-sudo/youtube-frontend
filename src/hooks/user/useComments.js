import { useCallback, useEffect, useState } from "react";
import commentService from "@/services/public/commentService";

function getComments(data) {
  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.content)) return data.content;
  return [];
}

export default function useComments(videoId) {
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadComments = useCallback(async () => {
    if (!videoId) return;

    try {
      setLoading(true);
      setError("");
      const data = await commentService.getByVideo(videoId);
      setComments(getComments(data));
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.response?.data ||
          "Failed to load comments."
      );
    } finally {
      setLoading(false);
    }
  }, [videoId]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadComments();
  }, [loadComments]);

  const createComment = async (content, parentCommentId) => {
    const created = await commentService.create({
      videoId,
      content,
      parentCommentId,
    });

    if (parentCommentId) {
      setComments((current) =>
        current.map((comment) =>
          String(comment.id ?? comment.commentId) ===
          String(parentCommentId)
            ? {
                ...comment,
                replyCount: (Number(comment.replyCount) || 0) + 1,
              }
            : comment
        )
      );
    } else {
      setComments((current) => [created, ...current]);
    }

    return created;
  };

  const getReplies = async (commentId) => {
    const data = await commentService.getReplies(commentId);
    return getComments(data);
  };

  const updateComment = async (commentId, content) => {
    const updated = await commentService.update(commentId, content);
    setComments((current) =>
      current.map((comment) =>
        String(comment.id) === String(commentId)
          ? { ...comment, ...updated }
          : comment
      )
    );
    return updated;
  };

  const deleteComment = async (commentId) => {
    await commentService.remove(commentId);
    setComments((current) =>
      current.filter(
        (comment) => String(comment.id) !== String(commentId)
      )
    );
  };

  return {
    comments,
    loading,
    error,
    reload: loadComments,
    createComment,
    getReplies,
    updateComment,
    deleteComment,
  };
}
