import { Link } from "react-router-dom";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { formatDuration } from "@/utils/formatDuration";
import formatDate from "@/utils/formatDate";

export default function VideoCard({ video }) {
  const uploadedDate = formatDate(video.createdAt);
  const viewCount = Number(video.viewCount ?? video.views ?? 0);

  return (
    <Link
      to={`/watch/${video.id}`}
      className="group block min-w-0 rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-base"
    >
      <div className="relative overflow-hidden rounded-xl bg-surface-strong ring-1 ring-line/70 shadow-sm transition-all duration-300 group-hover:-translate-y-0.5 group-hover:shadow-md">
        <img
          src={`${import.meta.env.VITE_API_URL}${video.thumbnailUrl}`}
          alt={video.title}
          loading="lazy"
          className="aspect-video w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
        {video.durationSeconds != null && (
          <Badge className="absolute bottom-2 right-2 text-[11px]">
            {formatDuration(video.durationSeconds)}
          </Badge>
        )}
      </div>

      <div className="flex gap-3 px-1 pt-3">
        <Avatar className="h-10 w-10 shrink-0 ring-1 ring-line">
          <AvatarImage
            src={
              video.uploaderProfileUrl
                ? `${import.meta.env.VITE_API_URL}${video.uploaderProfileUrl}`
                : undefined
            }
            alt={video.uploaderName || "Channel"}
          />

          <AvatarFallback className="bg-surface-strong text-xs">
            {video.uploaderName?.charAt(0).toUpperCase() || "U"}
          </AvatarFallback>
        </Avatar>

        <div className="min-w-0">
          <h3 className="line-clamp-2 text-[15px] font-semibold leading-5 text-ink transition-colors duration-200 group-hover:text-primary">
            {video.title}
          </h3>

          <p className="mt-1.5 truncate text-xs leading-4 text-ink-soft">
            {video.uploaderName}
          </p>

          <p className="mt-0.5 text-xs leading-4 text-ink-soft">
            {viewCount.toLocaleString()} views · {uploadedDate}
          </p>
        </div>
      </div>
    </Link>
  );
}
