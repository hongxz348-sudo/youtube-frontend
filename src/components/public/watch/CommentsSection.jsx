import { useState } from "react";
import { Link } from "react-router-dom";
import { Loader2, MessageCircle, Pencil, Trash2 } from "lucide-react";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";
import { useAuthContext } from "@/contexts/AuthContext";
import useComments from "@/hooks/user/useComments";

function getErrorMessage(error, fallback) {
  return (
    error.response?.data?.message ||
    error.response?.data ||
    fallback
  );
}

function getCommentId(comment) {
  return comment.id ?? comment.commentId;
}

function isOwner(comment, user) {
  if (comment.owner === true || comment.isOwner === true) return true;

  const userId = user?.id ?? user?.userId;
  const ownerId =
    comment.userId ??
    comment.ownerId ??
    comment.authorId ??
    comment.user?.id ??
    comment.author?.id;

  return userId != null && ownerId != null &&
    String(userId) === String(ownerId);
}

function getAuthorName(comment) {
  return (
    comment.authorName ||
    comment.username ||
    comment.userName ||
    comment.user?.username ||
    comment.author?.username ||
    "Unknown user"
  );
}

function getAuthorProfileUrl(comment) {
  const path =
    comment.profileUrl ??
    comment.userProfileUrl ??
    comment.authorProfileUrl ??
    comment.user?.profileUrl ??
    comment.author?.profileUrl;

  if (!path) {
    const userId = comment.userId ?? comment.authorId;
    if (!userId) return undefined;

    return `${import.meta.env.VITE_API_URL}/users/${userId}/profile`;
  }
  if (path.startsWith("http")) return path;

  return `${import.meta.env.VITE_API_URL}${path}`;
}

export default function CommentsSection({ videoId }) {
  const { user } = useAuthContext();
  const {
    comments,
    loading,
    error,
    createComment,
    getReplies,
    updateComment,
    deleteComment,
  } = useComments(videoId);
  const [content, setContent] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [editContent, setEditContent] = useState("");
  const [replyingTo, setReplyingTo] = useState(null);
  const [replyContent, setReplyContent] = useState("");
  const [replies, setReplies] = useState({});
  const [openReplies, setOpenReplies] = useState({});
  const [replyLoading, setReplyLoading] = useState({});

  const submitComment = async (event) => {
    event.preventDefault();
    const trimmed = content.trim();
    if (!trimmed) return;

    try {
      setSubmitting(true);
      await createComment(trimmed);
      setContent("");
      toast.success("Comment added.");
    } catch (err) {
      toast.error(getErrorMessage(err, "Failed to add comment."));
    } finally {
      setSubmitting(false);
    }
  };

  const submitReply = async (event, parentCommentId) => {
    event.preventDefault();
    const trimmed = replyContent.trim();
    if (!trimmed) return;

    try {
      setSubmitting(true);
      const created = await createComment(trimmed, parentCommentId);
      setReplies((current) => ({
        ...current,
        [parentCommentId]: [
          ...(current[parentCommentId] ?? []),
          created,
        ],
      }));
      setOpenReplies((current) => ({
        ...current,
        [parentCommentId]: true,
      }));
      setReplyingTo(null);
      setReplyContent("");
      toast.success("Reply added.");
    } catch (err) {
      toast.error(getErrorMessage(err, "Failed to add reply."));
    } finally {
      setSubmitting(false);
    }
  };

  const loadReplies = async (commentId) => {
    if (openReplies[commentId]) {
      setOpenReplies((current) => ({
        ...current,
        [commentId]: false,
      }));
      return;
    }

    try {
      setReplyLoading((current) => ({
        ...current,
        [commentId]: true,
      }));
      const data = await getReplies(commentId);
      setReplies((current) => ({
        ...current,
        [commentId]: data,
      }));
      setOpenReplies((current) => ({
        ...current,
        [commentId]: true,
      }));
    } catch (err) {
      toast.error(getErrorMessage(err, "Failed to load replies."));
    } finally {
      setReplyLoading((current) => ({
        ...current,
        [commentId]: false,
      }));
    }
  };

  const saveEdit = async (commentId) => {
    const trimmed = editContent.trim();
    if (!trimmed) return;

    try {
      await updateComment(commentId, trimmed);
      setEditingId(null);
      setEditContent("");
      toast.success("Comment updated.");
    } catch (err) {
      toast.error(getErrorMessage(err, "Failed to update comment."));
    }
  };

  const removeComment = async (commentId) => {
    if (!window.confirm("Delete this comment?")) return;

    try {
      await deleteComment(commentId);
      toast.success("Comment deleted.");
    } catch (err) {
      toast.error(getErrorMessage(err, "Failed to delete comment."));
    }
  };

  return (
    <section className="mt-7 border-t border-line pt-6">
      <h2 className="text-lg font-semibold text-ink">
        Comments ({comments.length})
      </h2>

      {user ? (
        <form onSubmit={submitComment} className="mt-4">
          <textarea
            value={content}
            onChange={(event) => setContent(event.target.value)}
            placeholder="Add a comment..."
            rows={3}
            className="w-full resize-y rounded-xl border border-line bg-base px-3.5 py-2.5 text-sm text-ink outline-none transition-colors placeholder:text-ink-soft focus:border-ink focus:ring-2 focus:ring-primary/15"
          />
          <div className="mt-2 flex justify-end">
            <Button
              type="submit"
              size="sm"
              disabled={submitting || !content.trim()}
              className="rounded-full"
            >
              {submitting && <Loader2 className="animate-spin" />}
              Comment
            </Button>
          </div>
        </form>
      ) : (
        <p className="mt-4 text-sm text-ink-soft">
          <Link to="/login" className="font-semibold text-ink hover:underline">
            Sign in
          </Link>{" "}
          to add a comment.
        </p>
      )}

      {loading ? (
        <div className="mt-5 flex items-center gap-2 text-sm text-ink-soft">
          <Loader2 className="animate-spin" />
          Loading comments...
        </div>
      ) : error ? (
        <p className="mt-5 text-sm text-red-500">{error}</p>
      ) : comments.length === 0 ? (
        <p className="mt-5 text-sm text-ink-soft">No comments yet.</p>
      ) : (
        <div className="mt-5 space-y-5">
          {comments.map((comment, index) => {
            const commentId = getCommentId(comment);
            const owner = isOwner(comment, user);
            const authorName = getAuthorName(comment);
            const profileUrl = getAuthorProfileUrl(comment);
            const contentValue =
              comment.content ?? comment.comment ?? "";

            return (
              <article
                key={commentId ?? index}
                className="flex gap-3 rounded-xl border border-line/70 bg-surface p-4"
              >
                <Avatar className="h-9 w-9 shrink-0">
                  <AvatarImage
                    src={profileUrl}
                    alt={authorName}
                  />
                  <AvatarFallback>
                    {authorName.charAt(0).toUpperCase()}
                  </AvatarFallback>
                </Avatar>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-semibold text-ink">
                      {authorName}
                    </p>
                    {comment.createdAt && (
                      <p className="text-xs text-ink-soft">
                        {new Date(comment.createdAt).toLocaleDateString()}
                      </p>
                    )}
                  </div>

                  {editingId === commentId ? (
                    <div className="mt-2">
                      <textarea
                        value={editContent}
                        onChange={(event) =>
                          setEditContent(event.target.value)
                        }
                        rows={3}
                        className="w-full resize-y rounded-lg border border-line bg-base px-3 py-2 text-sm text-ink outline-none focus:border-ink"
                      />
                      <div className="mt-2 flex gap-2">
                        <Button
                          type="button"
                          size="sm"
                          onClick={() => saveEdit(commentId)}
                          disabled={!editContent.trim()}
                        >
                          Save
                        </Button>
                        <Button
                          type="button"
                          size="sm"
                          variant="ghost"
                          onClick={() => setEditingId(null)}
                        >
                          Cancel
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <p className="mt-1 whitespace-pre-line text-sm leading-5 text-ink">
                      {contentValue}
                    </p>
                  )}

                  {owner && editingId !== commentId && (
                    <div className="mt-2 flex gap-1">
                      <Button
                        type="button"
                        size="iconSm"
                        variant="ghost"
                        aria-label="Edit comment"
                        onClick={() => {
                          setEditingId(commentId);
                          setEditContent(contentValue);
                        }}
                      >
                        <Pencil />
                      </Button>
                      <Button
                        type="button"
                        size="iconSm"
                        variant="ghost"
                        aria-label="Delete comment"
                        onClick={() => removeComment(commentId)}
                      >
                        <Trash2 />
                      </Button>
                    </div>
                  )}

                  <div className="mt-3 flex items-center gap-2">
                    {user && (
                      <Button
                        type="button"
                        size="sm"
                        variant="ghost"
                        onClick={() => {
                          setReplyingTo(commentId);
                          setReplyContent("");
                        }}
                      >
                        <MessageCircle />
                        Reply
                      </Button>
                    )}

                    {(Number(comment.replyCount) || 0) > 0 && (
                      <Button
                        type="button"
                        size="sm"
                        variant="ghost"
                        onClick={() => loadReplies(commentId)}
                      >
                        {replyLoading[commentId] && (
                          <Loader2 className="animate-spin" />
                        )}
                        {openReplies[commentId]
                          ? "Hide replies"
                          : "View replies"}{" "}
                        ({comment.replyCount})
                      </Button>
                    )}
                  </div>

                  {replyingTo === commentId && (
                    <form
                      onSubmit={(event) =>
                        submitReply(event, commentId)
                      }
                      className="mt-3"
                    >
                      <textarea
                        value={replyContent}
                        onChange={(event) =>
                          setReplyContent(event.target.value)
                        }
                        rows={2}
                        placeholder={`Reply to ${authorName}...`}
                        className="w-full resize-y rounded-lg border border-line bg-base px-3 py-2 text-sm text-ink outline-none focus:border-ink"
                      />
                      <div className="mt-2 flex gap-2">
                        <Button
                          type="submit"
                          size="sm"
                          disabled={submitting || !replyContent.trim()}
                        >
                          {submitting && <Loader2 className="animate-spin" />}
                          Reply
                        </Button>
                        <Button
                          type="button"
                          size="sm"
                          variant="ghost"
                          onClick={() => setReplyingTo(null)}
                        >
                          Cancel
                        </Button>
                      </div>
                    </form>
                  )}

                  {openReplies[commentId] &&
                    (replies[commentId] ?? []).map((reply, replyIndex) => (
                      <div
                        key={
                          getCommentId(reply) ??
                          `${commentId}-reply-${replyIndex}`
                        }
                        className="mt-4 flex gap-3 border-l-2 border-line pl-4"
                      >
                        <Avatar className="h-8 w-8 shrink-0">
                          <AvatarImage
                            src={getAuthorProfileUrl(reply)}
                            alt={getAuthorName(reply)}
                          />
                          <AvatarFallback>
                            {getAuthorName(reply).charAt(0).toUpperCase()}
                          </AvatarFallback>
                        </Avatar>
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-ink">
                            {getAuthorName(reply)}
                          </p>
                          <p className="mt-1 whitespace-pre-line text-sm text-ink">
                            {reply.content ?? reply.comment ?? ""}
                          </p>
                        </div>
                      </div>
                    ))}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
