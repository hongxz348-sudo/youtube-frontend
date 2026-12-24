
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { X } from "lucide-react";
import {
  Avatar,
  AvatarFallback,
  AvatarImage
} from "@/components/ui/avatar";
import CommentsSection from "@/components/public/watch/CommentsSection";
import UpNextCard from "@/components/public/watch/UpNextCard";
import VideoActions from "@/components/public/watch/VideoActions";
import videoService from "@/services/public/videoService";
import { usePersistentPlayer } from "@/contexts/PersistentPlayerContext";

// Convert backend path to full URL
function getMediaUrl(path) {
  if (!path) return "";

  if (path.startsWith("http")) {
    return path;
  }

  return `${import.meta.env.VITE_API_URL}${path}`;
}

function getChannelId(video) {
  if (video.uploaderId ?? video.channelId) {
    return video.uploaderId ?? video.channelId;
  }

  const profileUrl = video.uploaderProfileUrl;
  if (!profileUrl) return null;

  const match = profileUrl.match(/\/users\/([^/?#]+)\/profile(?:[/?#]|$)/);
  return match?.[1] ? decodeURIComponent(match[1]) : null;
}

export default function Watch() {
  const { id } = useParams();
  const navigate = useNavigate(); 
  const {
    activateVideo,
  } = usePersistentPlayer();
  
  const [video, setVideo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [upNextVideos, setUpNextVideos] = useState([]);
  const [upNextLoading, setUpNextLoading] = useState(true);
  const [upNextError, setUpNextError] = useState("");
  const videoUrl = getMediaUrl(video?.videoUrl);
  const thumbnailUrl = getMediaUrl(video?.thumbnailUrl);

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

  useEffect(() => {
    if (!video) return;

    activateVideo({
      id: video.id,
      src: videoUrl,
      poster: thumbnailUrl,
      title: video.title,
    });
  }, [video, videoUrl, thumbnailUrl, activateVideo]);

  useEffect(() => {
    let active = true;

    const fetchUpNextVideos = async () => {
      try {
        setUpNextLoading(true);
        setUpNextError("");

        const data = await videoService.getAllVideos("", 0, 10);

        if (active) {
          setUpNextVideos(
            data.content.filter(
              (item) => String(item.id) !== String(id)
            )
          );
        }
      } catch (err) {
        if (active) {
          setUpNextError(
            err.response?.data?.message ||
              "Failed to load up next videos."
          );
        }
      } finally {
        if (active) {
          setUpNextLoading(false);
        }
      }
    };

    fetchUpNextVideos();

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
    return navigate("/Unauthorized");
  }

  const profileUrl = getMediaUrl(video.uploaderProfileUrl);
  const channelId = getChannelId(video);
  const likeCount =
    video.likeCount ?? video.likesCount ?? video.likes ?? 0;
  const viewCount = video.viewCount ?? video.views ?? 0;

  return (
    <div className="mx-auto w-full max-w-[1600px] px-3 py-5 sm:px-6 sm:py-7">
      <div className="grid gap-7 lg:grid-cols-[minmax(0,1fr)_420px]">
        <div className="min-w-0">

          <div className="relative overflow-hidden rounded-2xl bg-black shadow-lg ring-1 ring-line/70">
           
            <div
              id="watch-player-target"
              className="aspect-video w-full bg-black"
              style={{ position: "relative" }}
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

            </div>

            <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm text-ink-soft">
                {Number(viewCount).toLocaleString()} views
              </p>

              <VideoActions
                videoId={video.id}
                channelId={channelId}
                likeCount={likeCount}
              />
            </div>

            {/* Video Description */}
            {video.description && (
              <div className="mt-5 rounded-2xl border border-line/70 bg-surface p-4 text-sm leading-4 text-ink whitespace-pre-line sm:p-5">
                {video.description}
              </div>
            )}

            <CommentsSection videoId={video.id} />

          </div>
        </div>

          
        <aside className="min-w-0">
          <h2 className="mb-3 px-1.5 text-base font-semibold text-ink">
            Up next
          </h2>

          {upNextLoading ? (
            <div className="space-y-3">
              {Array.from({ length: 4 }).map((_, index) => (
                <div key={index} className="flex gap-2.5 animate-pulse">
                  <div className="aspect-video w-40 shrink-0 rounded-lg bg-surface-strong sm:w-44" />
                  <div className="flex-1 space-y-2 py-1">
                    <div className="h-4 w-full rounded bg-surface-strong" />
                    <div className="h-3 w-2/3 rounded bg-surface-strong" />
                  </div>
                </div>
              ))}
            </div>
          ) : upNextError ? (
            <p className="px-1.5 text-sm text-red-500">{upNextError}</p>
          ) : upNextVideos.length > 0 ? (
            <div className="space-y-1">
              {upNextVideos.map((item) => (
                <UpNextCard key={item.id} video={item} />
              ))}
            </div>
          ) : (
            <p className="px-1.5 text-sm text-ink-soft">
              No other videos available.
            </p>
          )}
        </aside>
      </div>
    </div>
  );
}
