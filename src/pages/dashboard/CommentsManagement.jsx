import { useState } from "react";
import {
  Loader2,
  MessageCircle,
  Reply,
  Search,
  Trash2,
  X,
} from "lucide-react";

import DeleteCommentDialog from "@/components/dashboard/DeleteCommentDialog";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "@/components/ui/toast";
import useDashboardComments from "@/hooks/dashboard/useDashboardComments";
import Pagination from "@/pages/dashboard/Pagination";
import formatDate from "@/utils/formatDate";

function getProfileUrl(comment) {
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

  if (/^https?:\/\//i.test(path)) return path;
  return `${import.meta.env.VITE_API_URL}${path}`;
}

export default function CommentsManagement() {
  const {
    comments,
    search,
    page,
    totalPages,
    totalElements,
    loading,
    error,
    setSearch,
    setPage,
    replyToComment,
    deleteComment,
  } = useDashboardComments();
  const [replyingTo, setReplyingTo] = useState(null);
  const [replyText, setReplyText] = useState("");
  const [isReplying, setIsReplying] = useState(false);
  const [selectedComment, setSelectedComment] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const openReply = (commentId) => {
    setReplyingTo(commentId);
    setReplyText("");
  };

  const submitReply = async (event) => {
    event.preventDefault();
    const content = replyText.trim();
    if (!replyingTo || !content) return;

    setIsReplying(true);
    try {
      await replyToComment(replyingTo, content);
      toast.success("Reply added");
      setReplyingTo(null);
      setReplyText("");
    } catch (err) {
      toast.error(
        err.response?.data?.message ||
          err.response?.data ||
          "Failed to add reply"
      );
    } finally {
      setIsReplying(false);
    }
  };

  const confirmDelete = async () => {
    if (!selectedComment) return;

    setIsDeleting(true);
    try {
      await deleteComment(
        selectedComment.id ?? selectedComment.commentId
      );
      toast.success("Comment deleted");
      setSelectedComment(null);
    } catch (err) {
      toast.error(
        err.response?.data?.message ||
          err.response?.data ||
          "Failed to delete comment"
      );
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 sm:py-10">
      <div>
        <p className="text-sm font-medium text-[#204BFE]">Dashboard</p>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
          Comments
        </h1>
        <p className="mt-2 text-sm text-ink-soft">
          Search, reply to, and remove comments from your videos.
        </p>
      </div>

      <section className="mt-8 overflow-hidden rounded-2xl border border-line bg-surface shadow-sm">
        <div className="border-b border-line px-5 py-4 sm:px-6">
          <div className="relative">
              <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-ink-soft" />
              <Input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search comments..."
                className="pl-9 pr-9"
                aria-label="Search comments"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  className="absolute right-2 top-1/2 -translate-y-1/2 rounded-md p-1 text-ink-soft hover:bg-surface-strong hover:text-ink"
                  aria-label="Clear search"
                >
                  <X className="size-4" />
                </button>
              )}
          </div>

          <p className="mt-3 text-xs text-ink-soft">
            {loading
              ? "Loading comments..."
              : `${totalElements} ${totalElements === 1 ? "comment" : "comments"}`}
          </p>
        </div>

        {loading ? (
          <div className="flex items-center justify-center gap-2 px-6 py-16 text-sm text-ink-soft">
            <Loader2 className="size-5 animate-spin" />
            Loading comments...
          </div>
        ) : error ? (
          <p className="m-4 rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-500">
            {error}
          </p>
        ) : comments.length ? (
          <div className="divide-y divide-line">
            {comments.map((comment, index) => {
              const commentId = comment.id ?? comment.commentId;
              const username = comment.username || "Unknown user";
              const profileUrl = getProfileUrl(comment);
              const isReply = Boolean(comment.parentCommentId);

              return (
                <article
                  key={`${commentId}-${index}`}
                  className="p-4 sm:px-6"
                >
                  <div className="flex items-start gap-3">
                    <Avatar className="size-10 shrink-0 ring-1 ring-line">
                      <AvatarImage
                        src={profileUrl}
                        alt={username}
                      />
                      <AvatarFallback>
                        {username.charAt(0).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                        <p className="font-medium text-ink">{username}</p>
                        {isReply && (
                          <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide text-primary">
                            Reply
                          </span>
                        )}
                        {comment.createdAt && (
                          <p className="text-xs text-ink-soft">
                            {formatDate(comment.createdAt)}
                          </p>
                        )}
                      </div>

                      <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-ink">
                        {comment.content}
                      </p>

                      <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink-soft">
                        <span>Video {comment.videoId || "—"}</span>
                        {!isReply && Number(comment.replyCount) > 0 && (
                          <span>
                            {comment.replyCount}{" "}
                            {Number(comment.replyCount) === 1
                              ? "reply"
                              : "replies"}
                          </span>
                        )}
                      </div>

                      {replyingTo === commentId && (
                        <form
                          onSubmit={submitReply}
                          className="mt-4 flex flex-col gap-2 sm:flex-row"
                        >
                          <Input
                            value={replyText}
                            onChange={(event) =>
                              setReplyText(event.target.value)
                            }
                            placeholder="Write a reply..."
                            autoFocus
                            disabled={isReplying}
                          />
                          <div className="flex gap-2">
                            <Button
                              type="submit"
                              disabled={!replyText.trim() || isReplying}
                            >
                              {isReplying ? (
                                <Loader2 className="animate-spin" />
                              ) : (
                                <Reply />
                              )}
                              Reply
                            </Button>
                            <Button
                              type="button"
                              variant="outline"
                              onClick={() => setReplyingTo(null)}
                              disabled={isReplying}
                            >
                              Cancel
                            </Button>
                          </div>
                        </form>
                      )}
                    </div>

                    <div className="flex shrink-0 gap-1">
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        onClick={() => openReply(commentId)}
                        aria-label={`Reply to ${username}`}
                      >
                        <Reply />
                      </Button>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        onClick={() => setSelectedComment(comment)}
                        aria-label={`Delete comment by ${username}`}
                        className="text-red-500 hover:bg-red-500/10 hover:text-red-600"
                      >
                        <Trash2 />
                      </Button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="flex flex-col items-center px-6 py-16 text-center">
            <div className="flex size-12 items-center justify-center rounded-xl bg-surface-strong text-ink-soft">
              <MessageCircle className="size-6" />
            </div>
            <p className="mt-4 text-sm text-ink-soft">
              No comments match your filters.
            </p>
          </div>
        )}

        <Pagination
          currentPage={page + 1}
          totalPages={totalPages}
          onPageChange={(nextPage) => setPage(nextPage - 1)}
        />
      </section>

      <DeleteCommentDialog
        open={Boolean(selectedComment)}
        isDeleting={isDeleting}
        onClose={() => setSelectedComment(null)}
        onConfirm={confirmDelete}
      />
    </div>
  );
}
