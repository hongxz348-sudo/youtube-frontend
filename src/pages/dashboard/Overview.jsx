import {
  Heart,
  MessageCircle,
  Eye,
  EyeOff,
  FileVideo,
  FolderTree,
  LockKeyhole,
  Upload,
  Users,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";

import VisibleBadge from "@/components/dashboard/VisibleBadge";
import { Badge } from "@/components/ui/badge";
import ScrollReveal from "@/components/shared/ScrollReveal";
import useDashboardStatistics from "@/hooks/dashboard/useDashboardStatistics";
import useRecentVideos from "@/hooks/dashboard/useRecentVideos";
import PerformanceChart from "@/components/dashboard/PerformanceChart";
import getCategoryBadgeClass from "@/utils/categoryBadge";
import formatDate from "@/utils/formatDate";

const resolveAssetUrl = (path) => {
  if (!path) return "";
  if (/^https?:\/\//i.test(path)) return path;
  return `${import.meta.env.VITE_API_URL || ""}${path}`;
};

const Overview = () => {
  const [metric, setMetric] = useState("views");
  const {
    statistics,
    isLoading: isStatisticsLoading,
    error: statisticsError,
  } = useDashboardStatistics();
  const {
    recentVideos,
    isLoading: isRecentVideosLoading,
    error: recentVideosError,
  } = useRecentVideos();
  const topVideos = [...recentVideos]
    .sort(
      (left, right) =>
        Number(right.viewCount ?? 0) - Number(left.viewCount ?? 0)
    )
    .slice(0, 3);
  const stats = [
    {
      label: "Total videos",
      value: statistics.totalVideos,
      icon: FileVideo,
      color: "bg-blue-500/10 text-blue-600",
    },
    {
      label: "Total views",
      value: statistics.totalViews,
      icon: Eye,
      color: "bg-indigo-500/10 text-indigo-600",
    },
    {
      label: "Public videos",
      value: statistics.publicVideos,
      icon: Eye,
      color: "bg-emerald-500/10 text-emerald-600",
    },
    {
      label: "Unlisted videos",
      value: statistics.unlistedVideos,
      icon: EyeOff,
      color: "bg-amber-500/10 text-amber-600",
    },
    {
      label: "Private videos",
      value: statistics.privateVideos,
      icon: LockKeyhole,
      color: "bg-violet-500/10 text-violet-600",
    },
  ];

  const engagementStats = [
    {
      label: "Total Video likes",
      value: statistics.totalLikes ?? 0,
      icon: Heart,
      color: "bg-pink-500/10 text-pink-600",
    },
    {
      label: "Total Comments",
      value: statistics.totalComments ?? 0,
      icon: MessageCircle,
      color: "bg-cyan-500/10 text-cyan-600",
    },
    {
      label: "Total Subscribers",
      value: statistics.subscriberCount ?? 0,
      icon: Users,
      color: "bg-violet-500/10 text-violet-600",
    },
  ];

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 sm:py-10">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-medium text-[#204BFE]">Dashboard</p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            Overview
          </h1>
          <p className="mt-2 text-sm text-ink-soft">
            Keep track of your channel videos and content.
          </p>
        </div>

        <Link
          to="/upload"
          className="inline-flex h-10 items-center justify-center gap-2 rounded-md bg-[#204BFE] px-4 text-sm font-semibold text-white transition-colors hover:bg-primary-hover"
        >
          <Upload className="size-4" />
          Upload video
        </Link>
      </div>

      {(statisticsError || recentVideosError) && (
        <div className="mt-6 rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-500">
          {statisticsError || recentVideosError}
        </div>
      )}

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {stats.map(({ label, value, icon: Icon, color }, index) => (
          <ScrollReveal key={label} delay={index * 80}>
            <div className="rounded-xl border border-line bg-surface p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-ink-soft">{label}</p>
                  <p className="mt-2 text-3xl font-semibold tracking-tight text-ink">
                    {isStatisticsLoading ? "—" : value}
                  </p>
                </div>
                <div
                  className={`flex size-11 items-center justify-center rounded-xl ${color}`}
                >
                  <Icon className="size-5" />
                </div>
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>

      <ScrollReveal className="mt-8">
        <section className="overflow-hidden rounded-2xl border border-line bg-surface shadow-sm">
          <div className="flex flex-col gap-4 border-b border-line px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <div>
              <h2 className="font-semibold text-ink">Video performance</h2>
              <p className="mt-1 text-xs text-ink-soft">
                Performance across your owned videos over time
              </p>
            </div>

            <div className="flex rounded-lg border border-line bg-base p-1">
              {[
                { value: "views", label: "Views" },
                { value: "likes", label: "Likes" },
                { value: "comments", label: "Comments" },
              ].map((item) => (
                <button
                  key={item.value}
                  type="button"
                  onClick={() => setMetric(item.value)}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                    metric === item.value
                      ? "bg-[#204BFE] text-white"
                      : "text-ink-soft hover:bg-surface-strong hover:text-ink"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div className="p-5 sm:p-6">
            {isStatisticsLoading ? (
              <div className="h-72 animate-pulse rounded-xl bg-surface-strong" />
            ) : (
              <PerformanceChart
                videos={statistics.videoPerformance ?? []}
                metric={metric}
              />
            )}
          </div>
        </section>
      </ScrollReveal>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {engagementStats.map(({ label, value, icon: Icon, color }) => (
          <div
            key={label}
            className="rounded-xl border border-line bg-surface p-5 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-ink-soft">{label}</p>
                <p className="mt-2 text-2xl font-semibold text-ink">
                  {isStatisticsLoading
                    ? "—"
                    : Number(value).toLocaleString()}
                </p>
              </div>
              <div
                className={`flex size-10 items-center justify-center rounded-xl ${color}`}
              >
                <Icon className="size-5" />
              </div>
            </div>
          </div>
        ))}
      </div>

      <ScrollReveal className="mt-8">
        <section className="rounded-2xl border border-line bg-surface shadow-sm">
        <div className="flex items-center justify-between border-b border-line px-5 py-4 sm:px-6">
          <div>
            <h2 className="font-semibold text-ink">Recent videos</h2>
            <p className="mt-1 text-xs text-ink-soft">
              Your latest uploaded content
            </p>
          </div>
          <Link
            to="/dashboard/videos"
            className="text-sm font-medium text-[#204BFE] hover:underline"
          >
            View all
          </Link>
        </div>

        {isRecentVideosLoading ? (
          <div className="grid gap-4 p-5 sm:grid-cols-2 sm:p-6 lg:grid-cols-3">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="h-36 animate-pulse rounded-xl bg-surface-strong"
              />
            ))}
          </div>
        ) : recentVideos.length ? (
          <div className="grid gap-4 p-5 sm:grid-cols-2 sm:p-6 lg:grid-cols-3">
            {recentVideos.map((video) => (
              <Link
                key={video.id}
                to={`/watch/${video.id}`}
                className="group overflow-hidden rounded-xl border border-line bg-base transition-all hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="aspect-video overflow-hidden bg-surface-strong">
                  {video.thumbnailUrl ? (
                    <img
                      src={resolveAssetUrl(video.thumbnailUrl)}
                      alt=""
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center">
                      <FileVideo className="size-8 text-ink-soft" />
                    </div>
                  )}
                </div>
                <div className="p-3">
                  <Badge
                    variant="secondary"
                    className={`mb-2 gap-1 ${getCategoryBadgeClass(video.category)}`}
                  >
                    <FolderTree className="size-3" />
                    {video.category?.name || "Uncategorized"}
                  </Badge>
                  <p className="truncate text-sm font-medium text-ink">
                    {video.title}
                  </p>
                  <div className="mt-2 flex items-center justify-between gap-2">
                    <VisibleBadge visibility={video.visibility} />
                    <span className="flex shrink-0 items-center gap-1 text-xs text-ink-soft">
                      <Eye className="size-3.5" />
                      {Number(video.viewCount ?? 0).toLocaleString()}{" "}
                      {Number(video.viewCount ?? 0) === 1 ? "view" : "views"}
                    </span>
                  </div>
                  <div className="mt-2 text-xs text-ink-soft">
                    Created {formatDate(video.createdAt)}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center px-6 py-14 text-center">
            <div className="flex size-12 items-center justify-center rounded-xl bg-surface-strong text-ink-soft">
              <Users className="size-6" />
            </div>
            <h3 className="mt-4 font-medium text-ink">No videos yet</h3>
            <p className="mt-1 text-sm text-ink-soft">
              Upload your first video to get started.
            </p>
          </div>
        )}
        </section>
      </ScrollReveal>

      {!isRecentVideosLoading && topVideos.length > 0 && (
        <ScrollReveal className="mt-8">
          <section className="rounded-2xl border border-line bg-surface shadow-sm">
            <div className="border-b border-line px-5 py-4 sm:px-6">
              <h2 className="font-semibold text-ink">Top video</h2>
              <p className="mt-1 text-xs text-ink-soft">
                Your three most viewed recent videos
              </p>
            </div>

            <div className="grid gap-4 p-5 sm:grid-cols-2 sm:p-6 lg:grid-cols-3">
              {topVideos.map((video, index) => (
                <Link
                  key={video.id}
                  to={`/watch/${video.id}`}
                  className="group overflow-hidden rounded-xl border border-line bg-base transition-all hover:-translate-y-0.5 hover:shadow-md"
                >
                  <div className="aspect-video overflow-hidden bg-surface-strong">
                    {video.thumbnailUrl ? (
                      <img
                        src={resolveAssetUrl(video.thumbnailUrl)}
                        alt=""
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center">
                        <FileVideo className="size-8 text-ink-soft" />
                      </div>
                    )}
                  </div>

                  <div className="p-3">
                    <Badge
                      variant="secondary"
                      className={`mb-2 gap-1 ${getCategoryBadgeClass(video.category)}`}
                    >
                      <FolderTree className="size-3" />
                      {video.category?.name || "Uncategorized"}
                    </Badge>
                    <div className="flex items-center justify-between gap-2">
                      <p className="truncate text-sm font-medium text-ink">
                        {video.title}
                      </p>
                      <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
                        {index + 1}
                      </span>
                    </div>
                    <div className="mt-2 flex items-center justify-between gap-2">
                      <VisibleBadge visibility={video.visibility} />
                      <span className="flex shrink-0 items-center gap-1 text-xs text-ink-soft">
                        <Eye className="size-3.5" />
                        {Number(video.viewCount ?? 0).toLocaleString()}{" "}
                        {Number(video.viewCount ?? 0) === 1
                          ? "view"
                          : "views"}
                      </span>
                    </div>
                    <p className="mt-2 text-xs text-ink-soft">
                      Created {formatDate(video.createdAt)}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        </ScrollReveal>
      )}
    </div>
  );
};

export default Overview;
