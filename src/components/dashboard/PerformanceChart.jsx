import { useMemo } from "react";
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

function getMetricValue(video, metric) {
  const fields = {
    views: ["viewCount", "views"],
    likes: ["likeCount", "likesCount", "likes"],
    comments: ["commentCount", "commentsCount", "comments"],
  };

  for (const field of fields[metric] ?? []) {
    const value = Number(video[field]);
    if (Number.isFinite(value)) return value;
  }

  return 0;
}

function getDateLabels(createdAt) {
  const date = new Date(createdAt);

  if (Number.isNaN(date.getTime())) {
    return { day: "N/A", fullDate: "Upload date unavailable" };
  }

  return {
    day: date.toLocaleDateString(undefined, { weekday: "short" }),
    fullDate: date.toLocaleDateString(undefined, {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    }),
  };
}

export default function PerformanceChart({ videos, metric }) {
  const data = useMemo(
    () =>
      videos.map((video, index) => {
        const dateLabels = getDateLabels(video.createdAt);

        return {
          index: index + 1,
          value: getMetricValue(video, metric),
          title: video.title || `Video ${index + 1}`,
          day: dateLabels.day,
          fullDate: dateLabels.fullDate,
        };
      }),
    [videos, metric]
  );

  if (!data.length) {
    return (
      <div className="flex h-72 items-center justify-center text-sm text-ink-soft">
        Upload a video to see performance data.
      </div>
    );
  }

  const metricLabel = metric.charAt(0).toUpperCase() + metric.slice(1);

  return (
    <div
      className="h-72 w-full"
      role="img"
      aria-label={`${metricLabel} performance by upload day`}
    >
      <ResponsiveContainer width="100%" height="100%">
        <LineChart
          data={data}
          margin={{ top: 12, right: 16, bottom: 8, left: 0 }}
        >
          <CartesianGrid
            stroke="var(--line)"
            strokeDasharray="4 5"
            vertical={false}
          />
          <XAxis
            dataKey="day"
            axisLine={false}
            tickLine={false}
            tick={{ fill: "var(--ink-soft)", fontSize: 12 }}
            tickMargin={12}
            minTickGap={24}
          />
          <YAxis
            axisLine={false}
            tickLine={false}
            tick={{ fill: "var(--ink-soft)", fontSize: 12 }}
            tickFormatter={(value) => value.toLocaleString()}
            allowDecimals={false}
            width={48}
          />
          <Tooltip
            cursor={{ stroke: "var(--line)", strokeDasharray: "4 5" }}
            contentStyle={{
              background: "var(--surface)",
              border: "1px solid var(--line)",
              borderRadius: "0.75rem",
              color: "var(--ink)",
              boxShadow: "0 8px 24px rgb(0 0 0 / 0.12)",
            }}
            labelStyle={{ color: "var(--ink-soft)", marginBottom: 4 }}
            formatter={(value) => [
              Number(value).toLocaleString(),
              metricLabel,
            ]}
            labelFormatter={(label, payload) =>
              payload?.[0]?.payload?.fullDate ?? label
            }
          />
          <Line
            type="monotone"
            dataKey="value"
            name={metricLabel}
            stroke="#204BFE"
            strokeWidth={3}
            dot={{
              r: 4,
              fill: "#204BFE",
              stroke: "var(--surface)",
              strokeWidth: 2,
            }}
            activeDot={{ r: 6 }}
            animationDuration={700}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
