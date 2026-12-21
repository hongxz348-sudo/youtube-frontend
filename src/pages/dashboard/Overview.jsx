import {
  Eye,
  EyeOff,
  FileVideo,
  LockKeyhole,
  Upload,
  Users,
} from "lucide-react";
import { Link } from "react-router-dom";

import ScrollReveal from "@/components/shared/ScrollReveal";
import useDashboardStatistics from "@/hooks/useDashboardStatistics";
import useRecentVideos from "@/hooks/useRecentVideos";

const resolveAssetUrl = (path) => {
  if (!path) return "";
  if (/^https?:\/\//i.test(path)) return path;
  return `${import.meta.env.VITE_API_URL || ""}${path}`;
};

const Overview = () => {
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

  const stats = [
    {
      label: "Total videos",
      value: statistics.totalVideos,
      icon: FileVideo,
      color: "bg-blue-500/10 text-blue-600",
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

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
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
                  <p className="truncate text-sm font-medium text-ink">
                    {video.title}
                  </p>
                  <p className="mt-1 text-xs text-ink-soft">
                    {video.visibility || "PUBLIC"}
                  </p>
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
    </div>
  );
};

export default Overview;
