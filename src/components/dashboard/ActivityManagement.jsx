import { History, Heart, Loader2 } from "lucide-react";
import { Link } from "react-router-dom";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";
import useDashboardActivity from "@/hooks/dashboard/useDashboardActivity";
import formatDate from "@/utils/formatDate";

function getAssetUrl(path) {
  if (!path) return "";
  if (path.startsWith("http")) return path;
  return `${import.meta.env.VITE_API_URL}${path}`;
}

function getChannelProfileUrl(path, channelId) {
  if (!path) {
    return channelId
      ? `${import.meta.env.VITE_API_URL}/users/${channelId}/profile`
      : undefined;
  }
  if (path.startsWith("http")) return path;
  return `${import.meta.env.VITE_API_URL}${path}`;
}

export default function ActivityManagement({ type, inDashboard = true }) {
  const { videos, loading, error } = useDashboardActivity(type);
  const liked = type === "liked-videos";
  const title = liked ? "Liked video history" : "Watch history";
  const description = liked
    ? "Videos you have liked."
    : "Videos you have watched.";
  const Icon = liked ? Heart : History;

  return (
    <div
      className={`mx-auto w-full px-3 py-5 sm:px-6 sm:py-7 ${
        inDashboard ? "max-w-6xl" : "max-w-[1600px]"
      }`}
    >
      <div>
        {inDashboard && (
          <p className="text-sm font-medium text-[#204BFE]">Dashboard</p>
        )}
        <h1 className="mt-1 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
          {title}
        </h1>
        <p className="mt-2 text-sm text-ink-soft">{description}</p>
      </div>

      <section className="mt-8 overflow-hidden rounded-2xl border border-line bg-surface shadow-sm">
        <div className="border-b border-line px-5 py-4 sm:px-6">
          <h2 className="font-semibold text-ink">{title}</h2>
          <p className="mt-1 text-xs text-ink-soft">
            {videos.length} {videos.length === 1 ? "video" : "videos"}
          </p>
        </div>

        {loading ? (
          <div className="flex items-center justify-center gap-2 px-6 py-16 text-sm text-ink-soft">
            <Loader2 className="size-5 animate-spin" />
            Loading history...
          </div>
        ) : error ? (
          <p className="m-4 rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-500">
            {error}
          </p>
        ) : videos.length > 0 ? (
          <div className="divide-y divide-line">
            {videos.map((video) => (
              <Link
                key={video.videoId}
                to={`/watch/${video.videoId}`}
                className="group flex items-center gap-4 p-4 transition-colors hover:bg-base/70 sm:px-6"
              >
                <div className="aspect-video w-32 shrink-0 overflow-hidden rounded-xl bg-surface-strong">
                  {video.thumbnailUrl ? (
                    <img
                      src={getAssetUrl(video.thumbnailUrl)}
                      alt={video.title}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center">
                      <Icon className="size-6 text-ink-soft" />
                    </div>
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium text-ink">
                    {video.title}
                  </p>
                  <div className="mt-2 flex items-center gap-2">
                    <Avatar className="size-7 shrink-0 ring-1 ring-line">
                      <AvatarImage
                        src={getChannelProfileUrl(
                          video.channelProfileUrl,
                          video.channelId
                        )}
                        alt={video.channelName || "Channel"}
                      />
                      <AvatarFallback className="text-xs">
                        {video.channelName?.charAt(0).toUpperCase() || "C"}
                      </AvatarFallback>
                    </Avatar>
                    <p className="truncate text-xs text-ink-soft">
                      {video.channelName || "Unknown channel"}
                    </p>
                  </div>
                  <div className="mt-1.5">
                    {video.interactionAt && (
                      <span className="text-xs text-ink-soft">
                        {liked ? "Liked" : "Watched"}{" "}
                        {formatDate(video.interactionAt)}
                      </span>
                    )}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center px-6 py-16 text-center">
            <div className="flex size-12 items-center justify-center rounded-xl bg-surface-strong text-ink-soft">
              <Icon className="size-6" />
            </div>
            <p className="mt-4 text-sm text-ink-soft">
              {liked
                ? "You have not liked any videos yet."
                : "Your watch history is empty."}
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
