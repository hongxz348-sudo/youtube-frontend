
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { X } from "lucide-react";
import {
  Avatar,
  AvatarFallback,
  AvatarImage
} from "@/components/ui/avatar";
import videoService from "@/services/videoService";

// Convert backend path to full URL
function getMediaUrl(path) {
  if (!path) return "";

  if (path.startsWith("http")) {
    return path;
  }

  return `${import.meta.env.VITE_API_URL}${path}`;
}

export default function Watch() {
  const { id } = useParams();

  const [video, setVideo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    const fetchVideo = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await videoService.getVideoById(id);

        if (active) {
          setVideo(data);
        }
      } catch (err) {
        if (active) {
          setError(
            err.response?.data?.message || "Failed to load video."
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    fetchVideo();

    return () => {
      active = false;
    };
  }, [id]);

  if (loading) {
    return (
      <div className="mx-auto w-full max-w-[1100px] px-4 py-5">
        <div className="animate-pulse">
          <div className="aspect-video rounded-xl bg-surface-strong" />
          <div className="mt-5 h-6 w-2/3 rounded bg-surface-strong" />
          <div className="mt-3 h-4 w-1/3 rounded bg-surface-strong" />
        </div>
      </div>
    );
  }

  if (error || !video) {
    return (
      <div className="mx-auto max-w-[1100px] px-4 py-10">
        <p className="text-center text-red-500">
          {error || "Video not found."}
        </p>
      </div>
    );
  }

  const videoUrl = getMediaUrl(video.videoUrl);
  const thumbnailUrl = getMediaUrl(video.thumbnailUrl);
  const profileUrl = getMediaUrl(video.uploaderProfileUrl);

  return (
    <div className="mx-auto w-full max-w-[1180px] px-4 py-5 sm:px-6 sm:py-7">

      {/* Video Player */}
      <div className="relative overflow-hidden rounded-2xl bg-black shadow-lg ring-1 ring-line/70">
        <video
          key={video.id}
          src={videoUrl}
          poster={thumbnailUrl || undefined}
          controls
          playsInline
          preload="metadata"
          className="aspect-video w-full bg-black object-contain"
        />

        <Link
          to="/"
          aria-label="Exit video and go to home"
          className="absolute right-3 top-3 z-10 inline-flex items-center gap-2 rounded-full bg-black/75 px-3 py-2 text-sm font-medium text-white shadow-md backdrop-blur-sm transition-colors hover:bg-black/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          <X className="size-4" aria-hidden="true" />
          <span>Exit</span>
        </Link>
      </div>

      {/* Video Information */}
      <div className="px-1 pt-5 sm:px-0">

        <h1 className="text-xl font-semibold leading-snug text-ink sm:text-2xl">
          {video.title}
        </h1>

        {/* Channel Information */}
        <div className="mt-4 flex items-center gap-3">

          <Avatar className="h-11 w-11 ring-1 ring-line">
            <AvatarImage
              src={profileUrl || undefined}
              alt={video.uploaderName || "Channel"}
            />

            <AvatarFallback className="bg-surface-strong text-sm">
              {video.uploaderName?.charAt(0).toUpperCase() || "U"}
            </AvatarFallback>
          </Avatar>

          <div className="min-w-0">
            <p className="text-xs font-medium uppercase tracking-wide text-ink-soft">
              Channel
            </p>

            <p className="truncate text-sm font-semibold text-ink">
              {video.uploaderName || "Unknown uploader"}
            </p>
          </div>

          {video.createdAt && (
            <p className="ml-auto shrink-0 text-xs text-ink-soft">
              {new Date(video.createdAt).toLocaleDateString()}
            </p>
          )}

        </div>

        {/* Video Description */}
        {video.description && (
          <div className="mt-5 rounded-2xl border border-line/70 bg-surface p-4 text-sm leading-relaxed text-ink whitespace-pre-line sm:p-5">
            {video.description}
          </div>
        )}

      </div>
    </div>
  );
}
