import {
  Eye,
  FileText,
  FolderTree,
  Heart,
  MessageCircle,
  RefreshCw,
  Users,
  Video,
} from "lucide-react";
import { useMemo } from "react";
import { Link } from "react-router-dom";
import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import useAdminOverview from "@/hooks/admin/useAdminOverview";
import formatDate from "@/utils/formatDate";


const metricCards = [
  { key: "totalUsers", label: "Total users", icon: Users },
  { key: "totalVideos", label: "Total videos", icon: Video },
  { key: "totalViews", label: "Total views", icon: Eye },
  { key: "comments", label: "Comments", icon: MessageCircle },
  { key: "totalLikes", label: "Likes", icon: Heart },
];

const resolveAssetUrl = (path) => {
  if (!path) return "";
  if (/^https?:\/\//i.test(path)) return path;
  return `${import.meta.env.VITE_API_URL || ""}${path}`;
};

function ActivityChart({ data }) {
  const chartData = useMemo(
    () =>
      data.map((item) => ({
        ...item,
        date: new Date(`${item.date}T00:00:00`).toLocaleDateString(undefined, {
          month: "short",
          day: "numeric",
        }),
      })),
    [data],
  );

  if (!chartData.length) {
    return (
      <div className="flex h-80 items-center justify-center text-sm text-ink-soft">
        No platform activity has been recorded yet.
      </div>
    );
  }

  return (
    <div
      className="h-80 w-full"
      role="img"
      aria-label="Platform activity chart"
    >
      <ResponsiveContainer width="100%" height="100%">
        <LineChart
          data={chartData}
          margin={{ top: 12, right: 16, bottom: 8, left: 0 }}
        >
          <CartesianGrid
            stroke="var(--line)"
            strokeDasharray="4 5"
            vertical={false}
          />
          <XAxis
            dataKey="date"
            axisLine={false}
            tickLine={false}
            tick={{ fill: "var(--ink-soft)", fontSize: 12 }}
            tickMargin={12}
          />
          <YAxis
            yAxisId="activity"
            axisLine={false}
            tickLine={false}
            tick={{ fill: "var(--ink-soft)", fontSize: 12 }}
            allowDecimals={false}
            width={36}
          />
          <YAxis
            yAxisId="views"
            orientation="right"
            axisLine={false}
            tickLine={false}
            tick={{ fill: "var(--ink-soft)", fontSize: 12 }}
            tickFormatter={(value) => value.toLocaleString()}
            allowDecimals={false}
            width={52}
          />
          <Tooltip
            contentStyle={{
              background: "var(--surface)",
              border: "1px solid var(--line)",
              borderRadius: "0.75rem",
              color: "var(--ink)",
              boxShadow: "0 8px 24px rgb(0 0 0 / 0.12)",
            }}
            labelStyle={{ color: "var(--ink-soft)", marginBottom: 4 }}
            formatter={(value, name) => [
              Number(value).toLocaleString(),
              name,
            ]}
          />
          <Legend
            iconType="circle"
            iconSize={8}
            wrapperStyle={{ fontSize: 12, paddingTop: 12 }}
          />
          <Line
            yAxisId="activity"
            type="monotone"
            dataKey="users"
            name="New users"
            stroke="#204BFE"
            strokeWidth={3}
            dot={{ r: 4, fill: "#204BFE", strokeWidth: 0 }}
            activeDot={{ r: 6 }}
            animationDuration={900}
            animationBegin={150}
          />
          <Line
            yAxisId="activity"
            type="monotone"
            dataKey="uploads"
            name="Uploads"
            stroke="#f59e0b"
            strokeWidth={3}
            dot={{ r: 4, fill: "#f59e0b", strokeWidth: 0 }}
            activeDot={{ r: 6 }}
            animationDuration={900}
            animationBegin={250}
          />
          <Line
            yAxisId="views"
            type="monotone"
            dataKey="views"
            name="Views"
            stroke="#10b981"
            strokeWidth={3}
            dot={{ r: 4, fill: "#10b981", strokeWidth: 0 }}
            activeDot={{ r: 6 }}
            animationDuration={900}
            animationBegin={350}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

const Overview = () => {
  const { overview, isLoading, error, refetch } = useAdminOverview();

  if (isLoading) {
    return (
      <div className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 sm:py-10">
        <div className="h-8 w-48 animate-pulse rounded bg-surface-strong" />
        <div className="mt-3 h-4 w-72 animate-pulse rounded bg-surface-strong" />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {Array.from({ length: 5 }).map((_, index) => (
            <div
              key={index}
              className="h-32 animate-pulse rounded-2xl bg-surface-strong"
            />
          ))}
        </div>
        <div className="mt-6 h-96 animate-pulse rounded-2xl bg-surface-strong" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="mx-auto flex min-h-[60vh] w-full max-w-6xl items-center justify-center px-4">
        <div className="text-center">
          <p className="font-medium text-ink">{error}</p>
          <button
            type="button"
            onClick={() => void refetch()}
            className="mt-4 inline-flex items-center gap-2 rounded-xl bg-[#204BFE] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#1B43E5]"
          >
            <RefreshCw className="size-4" />
            Try again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 sm:py-10">
      <div>
        <p className="text-sm font-medium text-[#204BFE]">Admin</p>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
          Overview
        </h1>
        <p className="mt-2 text-sm text-ink-soft">
          Monitor platform performance and manage the platform from one place.
        </p>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {metricCards.map(({ key, label, icon: Icon }) => (
          <div
            key={key}
            className="rounded-2xl border border-line bg-surface p-5 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-ink-soft">{label}</p>
              <div className="flex size-9 items-center justify-center rounded-xl bg-[#204BFE]/10 text-[#204BFE]">
                <Icon className="size-4" />
              </div>
            </div>
            <p className="mt-4 text-2xl font-semibold tracking-tight text-ink">
              {Number(overview[key] ?? 0).toLocaleString()}
            </p>
          </div>
        ))}
      </div>

      <section className="mt-6 rounded-2xl border border-line bg-surface p-5 shadow-sm sm:p-6">
        <div>
          <h2 className="font-semibold text-ink">Platform activity</h2>
          <p className="mt-1 text-sm text-ink-soft">
            Daily users, uploads, and views.
          </p>
        </div>
        <div className="mt-5">
          <ActivityChart data={overview.platformActivity ?? []} />
        </div>
      </section>

      <div className="mt-6 grid gap-6">
        <section className="rounded-2xl border border-line bg-surface p-5 shadow-sm sm:p-6">
          <h2 className="font-semibold text-ink">Recent users</h2>
          <div className="mt-4 divide-y divide-line">
            {overview.recentUsers?.length ? (
              overview.recentUsers.map((user) => (
                <div
                  key={user.id}
                  className="flex items-center gap-3 py-3 first:pt-0 last:pb-0"
                >
                  <div className="relative flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#204BFE]/10 text-sm font-semibold text-[#204BFE]">
                    <span>{user.username?.charAt(0)?.toUpperCase() || "U"}</span>
                    {user.profileUrl && (
                      <img
                        src={resolveAssetUrl(user.profileUrl)}
                        alt={`${user.username}'s profile`}
                        className="absolute inset-0 size-full object-cover"
                        onError={(event) => {
                          event.currentTarget.style.display = "none";
                        }}
                      />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-ink">
                      {user.username}
                    </p>
                    <p className="truncate text-xs text-ink-soft">
                      {user.email}
                    </p>
                  </div>
                  <p className="shrink-0 text-xs text-ink-soft">
                    {formatDate(user.createdAt)}
                  </p>
                </div>
              ))
            ) : (
              <p className="py-8 text-center text-sm text-ink-soft">
                No recent users.
              </p>
            )}
          </div>
        </section>

        <section className="rounded-2xl border border-line bg-surface p-5 shadow-sm sm:p-6">
          <h2 className="font-semibold text-ink">Recent videos</h2>
          <div className="mt-4 divide-y divide-line">
            {overview.recentVideos?.length ? (
              overview.recentVideos.map((video) => (
                <div
                  key={video.id}
                  className="flex items-center gap-3 py-3 first:pt-0 last:pb-0"
                >
                  {video.videoUrl ? (
                    <Link
                      to={`/watch/${video.id}`}
                      aria-label={`Watch ${video.title}`}
                      className="relative flex size-14 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[#204BFE]/10 text-[#204BFE]"
                    >
                      <Video className="size-4" />
                      {video.thumbnailUrl && (
                        <img
                          src={resolveAssetUrl(video.thumbnailUrl)}
                          alt=""
                          className="absolute inset-0 size-full object-cover"
                          onError={(event) => {
                            event.currentTarget.style.display = "none";
                          }}
                        />
                      )}
                    </Link>
                  ) : (
                    <div className="relative flex size-14 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[#204BFE]/10 text-[#204BFE]">
                      <Video className="size-4" />
                    </div>
                  )}
                  <div className="min-w-0 flex-1">
                    {video.videoUrl ? (
                      <Link
                        to={`/watch/${video.id}`}
                        className="block truncate text-sm font-medium text-ink hover:text-[#204BFE]"
                      >
                        {video.title}
                      </Link>
                    ) : (
                      <p className="truncate text-sm font-medium text-ink">
                        {video.title}
                      </p>
                    )}
                    <p className="truncate text-xs text-ink-soft">
                      {video.uploaderUsername} ·{" "}
                      {Number(video.viewCount ?? 0).toLocaleString()} views
                    </p>
                  </div>
                  <p className="shrink-0 text-xs text-ink-soft">
                    {formatDate(video.createdAt)}
                  </p>
                </div>
              ))
            ) : (
              <p className="py-8 text-center text-sm text-ink-soft">
                No recent videos.
              </p>
            )}
          </div>
        </section>
      </div>

     
    </div>
  );
};

export default Overview;
