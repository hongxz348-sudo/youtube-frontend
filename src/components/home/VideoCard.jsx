import { Link } from "react-router-dom";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { AvatarImage } from "@radix-ui/react-avatar";

export default function VideoCard({ video }) {
  const uploadedDate = new Date(video.createdAt).toLocaleDateString();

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
            {uploadedDate}
          </p>
        </div>
      </div>
    </Link>
  );
}
