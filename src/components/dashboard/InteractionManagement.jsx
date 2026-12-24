import { Loader2, MessageCircle, Users, Heart } from "lucide-react";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";
import useDashboardInteractions from "@/hooks/dashboard/useDashboardInteractions";
import formatDate from "@/utils/formatDate";

const config = {
  comments: {
    title: "Comments",
    description: "Comments received on your uploaded videos.",
    icon: MessageCircle,
    empty: "No comments have been added to your videos.",
  },
  subscriptions: {
    title: "Subscriptions",
    description: "Users subscribed to your channel.",
    icon: Users,
    empty: "No users have subscribed to your channel.",
  },
  "video-likes": {
    title: "Video likes",
    description: "Likes received on your uploaded videos.",
    icon: Heart,
    empty: "No users have liked your videos.",
  },
};

export default function InteractionManagement({ type }) {
  const { items, loading, error } = useDashboardInteractions(type);
  const current = config[type];
  const Icon = current.icon;

  const getProfileUrl = (item) => {
    const path = item.profileUrl;
    if (!path) return undefined;
    if (path.startsWith("http")) return path;
    return `${import.meta.env.VITE_API_URL}${path}`;
  };

  const getDetail = (item) => {
    if (type === "comments") {
      return item.comment || "Comment";
    }

    if (type === "video-likes") {
      return item.videoTitle
        ? `Liked: ${item.videoTitle}`
        : "Liked your video";
    }
    
    return "Subscribed to your channel";
  };

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 sm:py-10">
      <div>
        <p className="text-sm font-medium text-[#204BFE]">Dashboard</p>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
          {current.title}
        </h1>
        <p className="mt-2 text-sm text-ink-soft">{current.description}</p>
      </div>

      <section className="mt-8 overflow-hidden rounded-2xl border border-line bg-surface shadow-sm">
        <div className="border-b border-line px-5 py-4 sm:px-6">
          <h2 className="font-semibold text-ink">{current.title}</h2>
          <p className="mt-1 text-xs text-ink-soft">
            {items.length} {items.length === 1 ? "user" : "users"}
          </p>
        </div>

        {loading ? (
          <div className="flex items-center justify-center gap-2 px-6 py-16 text-sm text-ink-soft">
            <Loader2 className="size-5 animate-spin" />
            Loading...
          </div>
        ) : error ? (
          <p className="m-4 rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-500">
            {error}
          </p>
        ) : items.length > 0 ? (
          <div className="divide-y divide-line">
            {items.map((item, index) => {
              const username = item.username || "Unknown user";

              return (
                <article
                  key={`${item.userId}-${item.videoId ?? index}`}
                  className="flex items-center gap-4 p-4 sm:px-6"
                >
                  <Avatar className="size-11 shrink-0 ring-1 ring-line">
                    <AvatarImage
                      src={getProfileUrl(item)}
                      alt={username}
                    />
                    <AvatarFallback>
                      {username.charAt(0).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-x-2">
                      <p className="font-medium text-ink">{username}</p>
                      {item.createdAt && (
                        <p className="text-xs text-ink-soft">
                          {formatDate(item.createdAt)}
                        </p>
                      )}
                    </div>
                    <p className="mt-1 text-sm text-ink-soft">
                      {getDetail(item)}
                    </p>
                    {item.videoTitle && (
                      <p className="mt-1 text-xs text-ink-soft">
                        Video: {item.videoTitle}
                      </p>
                    )}
                  </div>

                  <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Icon className="size-4" />
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="flex flex-col items-center px-6 py-16 text-center">
            <div className="flex size-12 items-center justify-center rounded-xl bg-surface-strong text-ink-soft">
              <Icon className="size-6" />
            </div>
            <p className="mt-4 text-sm text-ink-soft">{current.empty}</p>
          </div>
        )}
      </section>
    </div>
  );
}
