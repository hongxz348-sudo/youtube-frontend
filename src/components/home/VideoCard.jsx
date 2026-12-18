import { Link } from "react-router-dom";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

export default function VideoCard({ video }) {
  const uploadedDate = new Date(video.createdAt).toLocaleDateString();

  return (
    <Link to={`/watch/${video.id}`} className="group block min-w-0">
      <div className="overflow-hidden rounded-xl bg-base">
        <img
          src={video.thumbnailUrl}
          alt={video.title}
          loading="lazy"
          className="aspect-video w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      <div className="flex gap-3 pt-3">
        <Avatar className="h-9 w-9 shrink-0">
          <AvatarFallback>
            {video.uploaderName?.charAt(0).toUpperCase() || "U"}
          </AvatarFallback>
        </Avatar>

        <div className="min-w-0">
          <h3 className="line-clamp-2 text-sm font-medium text-ink">
            {video.title}
          </h3>

          <p className="mt-1 truncate text-xs text-ink-soft">
            {video.uploaderName}
          </p>

          <p className="mt-1 text-xs text-ink-soft">{uploadedDate}</p>
        </div>
      </div>
    </Link>
  );
}
