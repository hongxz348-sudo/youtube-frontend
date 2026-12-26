import { useMemo, useState } from "react";
import {
  Eye,
  FileVideo,
  Loader2,
  Search,
  Trash2,
  X,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { DetailSkeleton, TableSkeleton } from "@/components/admin/AdminSkeleton";
import ScrollReveal from "@/components/shared/ScrollReveal";
import DateTimePicker from "@/components/ui/date-time-picker";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "@/components/ui/toast";
import useAdminVideos from "@/hooks/admin/useAdminVideos";
import Pagination from "@/pages/dashboard/Pagination";
import videoService from "@/services/admin/videoService";
import formatDate from "@/utils/formatDate";
import { formatDuration } from "@/utils/formatDuration";

const getErrorMessage = (error, fallback) =>
  error.response?.data?.message ||
  error.response?.data ||
  fallback;

const resolveAssetUrl = (path) => {
  if (!path) return "";
  if (/^https?:\/\//i.test(path)) return path;

  const apiUrl = import.meta.env.VITE_API_URL || "";
  const baseUrl =
    path.startsWith("/api/") && apiUrl.endsWith("/api")
      ? apiUrl.slice(0, -4)
      : apiUrl;

  return `${baseUrl}${path}`;
};

const toIsoDate = (value) =>
  value ? new Date(value).toISOString() : undefined;

const VideoDetailsDialog = ({ video, isLoading, error, onClose }) => {
  if (!video && !isLoading && !error) return null;

  const uploader = video?.uploader;
  const category = video?.category;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <button
        type="button"
        aria-label="Close video details"
        onClick={onClose}
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
      />
      <div className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-line bg-surface p-5 shadow-2xl sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold text-ink">Video details</h2>
            <p className="mt-1 text-sm text-ink-soft">
              Full platform video information.
            </p>
          </div>
          <button
            type="button"
            aria-label="Close"
            onClick={onClose}
            className="rounded-lg p-2 text-ink-soft hover:bg-surface-strong hover:text-ink"
          >
            <X className="size-4" />
          </button>
        </div>

        {isLoading ? (
          <DetailSkeleton />
        ) : error ? (
          <p className="mt-6 rounded-xl bg-red-500/10 px-4 py-3 text-sm text-red-500">
            {error}
          </p>
        ) : (
          <>
            {video.thumbnailUrl && (
              <img
                src={resolveAssetUrl(video.thumbnailUrl)}
                alt={video.title}
                className="mt-6 aspect-video w-full rounded-xl object-cover"
              />
            )}
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {[
                ["Title", video.title],
                ["Description", video.description],
                ["Visibility", video.visibility],
                ["Status", video.status],
                ["Uploader", uploader?.username || video.uploaderUsername],
                ["Category", category?.name || video.categoryName],
                [
                  "Duration",
                  video.durationSeconds != null
                    ? formatDuration(Number(video.durationSeconds))
                    : video.duration,
                ],
                ["Views", video.viewCount ?? video.views],
                ["Uploaded", formatDate(video.createdAt || video.uploadDate)],
                ["ID", video.id],
                ["Thumbnail URL", video.thumbnailUrl],
                ["Video URL", video.videoUrl],
              ].map(([label, value]) => (
                <div key={label} className="rounded-xl bg-base p-4">
                  <p className="text-xs font-medium uppercase tracking-wide text-ink-soft">
                    {label}
                  </p>
                  <p className="mt-2 break-all text-sm text-ink">
                    {value || "—"}
                  </p>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

const Videos = () => {
  const [search, setSearch] = useState("");
  const [uploaderName, setUploaderName] = useState("");
  const [visibility, setVisibility] = useState("ALL");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [size, setSize] = useState(10);
  const [details, setDetails] = useState(null);
  const [detailsLoading, setDetailsLoading] = useState(false);
  const [detailsError, setDetailsError] = useState("");
  const [videoToDelete, setVideoToDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [updatingId, setUpdatingId] = useState(null);

  const filters = useMemo(
    () => ({
      search,
      uploaderName,
      visibility: visibility === "ALL" ? undefined : visibility,
      fromDate: toIsoDate(fromDate),
      toDate: toIsoDate(toDate),
      currentPage,
      size,
    }),
    [search, uploaderName, visibility, fromDate, toDate, currentPage, size],
  );

  const {
    videos,
    totalPages,
    totalElements,
    isLoading,
    error,
    refetch,
    updateVisibility,
    deleteVideo,
  } = useAdminVideos(filters);

  const resetPage = () => setCurrentPage(1);

  const openDetails = async (id) => {
    setDetails(null);
    setDetailsError("");
    setDetailsLoading(true);

    try {
      setDetails(await videoService.getVideo(id));
    } catch (detailsFetchError) {
      setDetailsError(
        getErrorMessage(detailsFetchError, "Failed to load video details."),
      );
    } finally {
      setDetailsLoading(false);
    }
  };

  const handleVisibility = async (video, nextVisibility) => {
    if (video.visibility === nextVisibility) return;

    try {
      setUpdatingId(video.id);
      await updateVisibility(video.id, nextVisibility);
      toast.success("Video visibility updated.");
    } catch (visibilityError) {
      toast.error(
        getErrorMessage(
          visibilityError,
          "Failed to update video visibility.",
        ),
      );
    } finally {
      setUpdatingId(null);
    }
  };

  const handleDelete = async () => {
    if (!videoToDelete) return;

    try {
      setIsDeleting(true);
      await deleteVideo(videoToDelete.id);
      toast.success("Video deleted successfully.");
      setVideoToDelete(null);
      await refetch();
    } catch (deleteError) {
      toast.error(
        getErrorMessage(deleteError, "Failed to delete video."),
      );
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 sm:py-10">
      <ScrollReveal>
      <div>
        <p className="text-sm font-medium text-[#204BFE]">Admin</p>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
          Videos
        </h1>
        <p className="mt-2 text-sm text-ink-soft">
          Search, review, update visibility, and delete platform videos.
        </p>
      </div>
      </ScrollReveal>

      <ScrollReveal className="mt-8">
      <div className="overflow-hidden rounded-2xl border border-line bg-surface shadow-sm">
        <div className="border-b border-line p-4 sm:px-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-semibold text-ink">All videos</h2>
              <p className="mt-1 text-xs text-ink-soft">
                {totalElements}{" "}
                {totalElements === 1 ? "video" : "videos"} total
              </p>
            </div>
            <div className="flex items-center gap-2">
              <label htmlFor="admin-video-size" className="text-xs text-ink-soft">
                Per page
              </label>
              <Select
                value={String(size)}
                onValueChange={(value) => {
                  setSize(Number(value));
                  resetPage();
                }}
              >
                <SelectTrigger
                  id="admin-video-size"
                  className="h-10 w-24 rounded-lg"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {[10, 20, 50, 100].map((option) => (
                    <SelectItem key={option} value={String(option)}>
                      {option}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-ink-soft" />
              <Input
                value={search}
                onChange={(event) => {
                  setSearch(event.target.value);
                  resetPage();
                }}
                placeholder="Search title..."
                className="pl-9"
              />
            </div>
            <Input
              value={uploaderName}
              onChange={(event) => {
                setUploaderName(event.target.value);
                resetPage();
              }}
              placeholder="Uploader name"
            />
            <Select
              value={visibility}
              onValueChange={(value) => {
                setVisibility(value);
                resetPage();
              }}
            >
              <SelectTrigger className="h-10 w-full rounded-lg">
                <SelectValue placeholder="Visibility" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ALL">All visibility</SelectItem>
                <SelectItem value="PUBLIC">Public</SelectItem>
                <SelectItem value="UNLISTED">Unlisted</SelectItem>
                <SelectItem value="PRIVATE">Private</SelectItem>
              </SelectContent>
            </Select>
            <div className="grid min-w-0 grid-cols-2 gap-2">
              <DateTimePicker
                value={fromDate}
                onChange={(value) => {
                  setFromDate(value);
                  resetPage();
                }}
                label="From date"
                placeholder="From date"
                includeTime
                align="start"
              />
              <DateTimePicker
                value={toDate}
                onChange={(value) => {
                  setToDate(value);
                  resetPage();
                }}
                label="To date"
                placeholder="To date"
                includeTime
                align="end"
              />
            </div>
          </div>
        </div>

        {error && (
          <div className="m-4 flex items-center justify-between gap-3 rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-500">
            <span>{error}</span>
            <Button variant="outline" size="sm" onClick={() => void refetch()}>
              Try again
            </Button>
          </div>
        )}

        {isLoading ? (
          <TableSkeleton rows={5} withThumbnail />
        ) : videos.length ? (
          <div className="divide-y divide-line">
            {videos.map((video) => (
              <div
                key={video.id}
                className="flex flex-col gap-4 p-4 transition-colors hover:bg-base/70 sm:flex-row sm:items-center sm:px-6"
              >
                <div className="relative flex h-20 w-full shrink-0 items-center justify-center overflow-hidden rounded-xl bg-surface-strong sm:w-32">
                  <FileVideo className="size-6 text-ink-soft" />
                  {video.thumbnailUrl && (
                    <img
                      src={resolveAssetUrl(video.thumbnailUrl)}
                      alt={video.title}
                      className="absolute inset-0 size-full object-cover"
                    />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium text-ink">{video.title}</p>
                  <p className="mt-1 text-sm text-ink-soft">
                    {video.uploaderUsername || video.uploader?.username} ·{" "}
                    {Number(video.viewCount ?? video.views ?? 0).toLocaleString()} views
                    {video.durationSeconds != null &&
                      ` · ${formatDuration(Number(video.durationSeconds))}`}
                  </p>
                  <p className="mt-1 text-xs text-ink-soft">
                    Uploaded {formatDate(video.createdAt || video.uploadDate)}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <Select
                    value={video.visibility || "PUBLIC"}
                    disabled={updatingId === video.id}
                    onValueChange={(value) =>
                      void handleVisibility(video, value)
                    }
                  >
                    <SelectTrigger
                      aria-label={`Visibility for ${video.title}`}
                      className="h-8 w-[120px] rounded-lg px-3 py-1 text-xs"
                    >
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="PUBLIC">Public</SelectItem>
                      <SelectItem value="UNLISTED">Unlisted</SelectItem>
                      <SelectItem value="PRIVATE">Private</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => void openDetails(video.id)}
                  >
                    <Eye />
                    Details
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setVideoToDelete(video)}
                    className="text-red-500 hover:bg-red-500/10 hover:text-red-500"
                  >
                    <Trash2 />
                    Delete
                  </Button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center px-6 py-16 text-center">
            <FileVideo className="size-6 text-ink-soft" />
            <h3 className="mt-4 font-medium text-ink">No matching videos</h3>
            <p className="mt-1 text-sm text-ink-soft">
              Try changing your filters.
            </p>
          </div>
        )}

        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
      </div>
      </ScrollReveal>

      <VideoDetailsDialog
        video={details}
        isLoading={detailsLoading}
        error={detailsError}
        onClose={() => {
          setDetails(null);
          setDetailsError("");
        }}
      />

      {videoToDelete && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <button
            type="button"
            aria-label="Close delete dialog"
            onClick={() => setVideoToDelete(null)}
            disabled={isDeleting}
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
          />
          <div className="relative w-full max-w-md rounded-2xl border border-line bg-surface p-5 shadow-2xl sm:p-6">
            <h2 className="text-lg font-semibold text-ink">Delete video?</h2>
            <p className="mt-2 text-sm leading-6 text-ink-soft">
              Delete{" "}
              <span className="font-medium text-ink">
                {videoToDelete.title}
              </span>
              ? This action cannot be undone.
            </p>
            <div className="mt-6 flex justify-end gap-3">
              <Button
                variant="outline"
                onClick={() => setVideoToDelete(null)}
                disabled={isDeleting}
              >
                Cancel
              </Button>
              <Button
                onClick={() => void handleDelete()}
                disabled={isDeleting}
                className="bg-red-600 text-white hover:bg-red-700"
              >
                {isDeleting ? (
                  <Loader2 className="animate-spin" />
                ) : (
                  <Trash2 />
                )}
                Delete video
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Videos;
