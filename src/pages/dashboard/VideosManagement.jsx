
import { useState } from "react";
import {
  ExternalLink,
  FileVideo,
  FolderTree,
  Loader2,
  Pencil,
  Search,
  Trash2,
  Upload,
} from "lucide-react";
import { Link } from "react-router-dom";
import { toast } from "@/components/ui/toast";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import DeleteVideoDialog from "@/components/dashboard/DeleteVideoDialog";
import VideoUpdateDiaglog from "@/components/dashboard/VideoUpdateDiaglog";
import VisibleBadge from "@/components/dashboard/VisibleBadge";
import ScrollReveal from "@/components/shared/ScrollReveal";
import useDashboardVideos from "@/hooks/dashboard/useDashboardVideos";
import formatDate from "@/utils/formatDate";
import getCategoryBadgeClass from "@/utils/categoryBadge";
import Pagination from "@/pages/dashboard/Pagination";

const resolveAssetUrl = (path) => {
  if (!path) return "";
  if (/^https?:\/\//i.test(path)) return path;
  return `${import.meta.env.VITE_API_URL || ""}${path}`;
};

const VideosManagement = () => {
  const [query, setQuery] = useState("");
  const [visibility, setVisibility] = useState("ALL");
  const [deletingId, setDeletingId] = useState(null);
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [videoToDelete, setVideoToDelete] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);

  // Server-side search and pagination
  const {
    videos,
    totalPages,
    totalElements,
    isLoading,
    error,
    refetch,
    deleteVideo,
  } = useDashboardVideos({
    keyword: query,
    visibility: visibility === "ALL" ? undefined : visibility,
    currentPage,
  });

  const handleDelete = async (video) => {
    try {
      setDeletingId(video.id);

      await deleteVideo(video.id);
      toast.success("Video deleted successfully.");

      // Refresh current page and pagination metadata
      await refetch();
    } catch (deleteError) {
      toast.error(
        deleteError.response?.data?.message ||
          "Something went wrong while deleting the video.",
      );
    } finally {
      setDeletingId(null);
      setVideoToDelete(null);
    }
  };


  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 sm:py-10">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-medium text-[#204BFE]">Dashboard</p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            Videos management
          </h1>
          <p className="mt-2 text-sm text-ink-soft">
            Read, update, preview, and delete your uploaded videos.
          </p>
        </div>

        <Link
          to="/upload"
          className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-[#204BFE] px-4 text-sm font-semibold text-white transition-colors hover:bg-primary-hover"
        >
          <Upload className="size-4" />
          Upload video
        </Link>
      </div>

      <div className="mt-8 overflow-hidden rounded-2xl border border-line bg-surface shadow-sm">
        <div className="flex flex-col gap-3 border-b border-line p-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div>
            <h2 className="font-semibold text-ink">All videos</h2>
            <p className="mt-1 text-xs text-ink-soft">
              {totalElements}{" "}
              {totalElements === 1 ? "video" : "videos"} total
            </p>
          </div>

          <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row">
            <div className="relative w-full sm:w-56">
              <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-ink-soft" />

              <input
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setCurrentPage(1);
                }}
                placeholder="Search videos..."
                className="h-10 w-full rounded-lg border border-line bg-base pl-9 pr-3 text-sm text-ink outline-none transition-colors placeholder:text-ink-soft focus:border-primary"
              />
            </div>


            <Select
              value={visibility}
              onValueChange={(value) => {
                setVisibility(value);
                setCurrentPage(1);
              }}
            >
              <SelectTrigger className="h-10 w-full rounded-lg sm:w-40">
                <SelectValue placeholder="Visibility" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ALL">All visibility</SelectItem>
                <SelectItem value="PUBLIC">Public</SelectItem>
                <SelectItem value="UNLISTED">Unlisted</SelectItem>
                <SelectItem value="PRIVATE">Private</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {error && (
          <div className="m-4 rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-500">
            {error}
          </div>
        )}

        {isLoading ? (
          <div className="flex items-center justify-center gap-2 px-6 py-16 text-sm text-ink-soft">
            <Loader2 className="size-5 animate-spin" />
            Loading videos...
          </div>
        ) : videos.length > 0 ? (
          <div className="divide-y divide-line">
            {videos.map((video, index) => (
              <ScrollReveal key={video.id} delay={(index % 5) * 60}>
                <div className="flex flex-col gap-4 p-4 transition-colors hover:bg-base/70 sm:flex-row sm:items-center sm:px-6">
                  <div className="h-20 w-full shrink-0 overflow-hidden rounded-xl bg-surface-strong sm:w-32">
                    {video.thumbnailUrl ? (
                      <img
                        key={`${video.id}-${video.thumbnailVersion}`}
                        src={`${resolveAssetUrl(video.thumbnailUrl)}?v=${video.thumbnailVersion}`}
                        alt={video.title}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center">
                        <FileVideo className="size-6 text-ink-soft" />
                      </div>
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="truncate font-medium text-ink">
                      {video.title}
                    </p>

                    <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-ink-soft">
                      <VisibleBadge visibility={video.visibility} />
                      <Badge
                        variant="secondary"
                        className={`gap-1 ${getCategoryBadgeClass(video.category)}`}
                      >
                        <FolderTree className="size-3" />
                        {video.category?.name || "Uncategorized"}
                      </Badge>
                      <span>Uploaded {formatDate(video.createdAt)}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <Button asChild variant="outline" size="sm">
                      <Link to={`/watch/${video.id}`}>
                        <ExternalLink />
                        View
                      </Link>
                    </Button>

                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => setSelectedVideo(video)}
                    >
                      <Pencil />
                      Update
                    </Button>

                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => setVideoToDelete(video)}
                      disabled={deletingId === video.id}
                      className="text-red-500 hover:bg-red-500/10 hover:text-red-500"
                    >
                      {deletingId === video.id ? (
                        <Loader2 className="animate-spin" />
                      ) : (
                        <Trash2 />
                      )}
                      Delete
                    </Button>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center px-6 py-16 text-center">
            <div className="flex size-12 items-center justify-center rounded-xl bg-surface-strong text-ink-soft">
              <FileVideo className="size-6" />
            </div>

            <h3 className="mt-4 font-medium text-ink">
              {query ? "No matching videos" : "No videos yet"}
            </h3>

            <p className="mt-1 text-sm text-ink-soft">
              {query
                ? "Try a different search."
                : "Upload a video to start your channel."}
            </p>
          </div>
        )}

        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
      </div>

      <VideoUpdateDiaglog
        key={selectedVideo?.id || "closed"}
        video={selectedVideo}
        open={Boolean(selectedVideo)}
        onClose={() => setSelectedVideo(null)}
        onUpdated={refetch}
      />

      <DeleteVideoDialog
        video={videoToDelete}
        open={Boolean(videoToDelete)}
        isDeleting={Boolean(
          videoToDelete && deletingId === videoToDelete.id
        )}
        onClose={() => setVideoToDelete(null)}
        onConfirm={() => {
          if (videoToDelete) handleDelete(videoToDelete);
        }}
      />
    </div>
  );
};

export default VideosManagement;
