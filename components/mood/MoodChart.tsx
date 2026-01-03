"use client";

import { MoodEntry } from "@/lib/types";
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { format, parseISO, subDays, eachDayOfInterval } from "date-fns";

interface MoodChartProps {
  entries: MoodEntry[];
  period: number;
}

const moodColors: Record<string, string> = {
  happy: "#22c55e",
  neutral: "#6b7280",
  sad: "#3b82f6",
  anxious: "#a855f7",
  stressed: "#f97316",
  grateful: "#ec4899",
};

export function MoodChart({ entries, period }: MoodChartProps) {
  // Prepare data for the chart
  const endDate = new Date();
  const startDate = subDays(endDate, period);
  const dateRange = eachDayOfInterval({ start: startDate, end: endDate });

  const chartData = dateRange.map((date) => {
    const dateStr = format(date, "yyyy-MM-dd");
    const dayEntries = entries.filter((entry) =>
      entry.createdAt.startsWith(dateStr)
    );

    // Calculate average intensity for the day
    const avgIntensity =
      dayEntries.length > 0
        ? dayEntries.reduce((sum, e) => sum + e.intensity, 0) / dayEntries.length
        : null;

    return {
      date: format(date, "MMM dd"),
      fullDate: dateStr,
      intensity: avgIntensity,
      mood: dayEntries[0]?.mood || null,
      count: dayEntries.length,
    };
  });

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="rounded-lg border border-border bg-card p-3 shadow-lg">
          <p className="font-semibold">{data.date}</p>
          {data.intensity !== null ? (
            <>
              <p className="text-sm text-muted-foreground">
                Intensity: {data.intensity.toFixed(1)}/10
              </p>
              {data.mood && (
                <p className="text-sm capitalize" style={{ color: moodColors[data.mood] }}>
                  Mood: {data.mood}
                </p>
              )}
              <p className="text-xs text-muted-foreground">
                {data.count} {data.count === 1 ? "entry" : "entries"}
              </p>
            </>
          ) : (
            <p className="text-sm text-muted-foreground">No data</p>
          )}
        </div>
      );
    }
    return null;
  };

  if (entries.length === 0) {
    return (
      <div className="flex h-64 items-center justify-center rounded-lg bg-muted/30">
        <p className="text-muted-foreground">No mood data yet. Start tracking your mood!</p>
      </div>
    );
  }

  return (
    <div className="w-full">
      <ResponsiveContainer width="100%" height={300}>
        <AreaChart data={chartData}>
          <defs>
            <linearGradient id="colorIntensity" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
          <XAxis
            dataKey="date"
            className="text-xs text-muted-foreground"
            tick={{ fill: "currentColor" }}
          />
          <YAxis
            domain={[0, 10]}
            className="text-xs text-muted-foreground"
            tick={{ fill: "currentColor" }}
          />
          <Tooltip content={<CustomTooltip />} />
          <Area
            type="monotone"
            dataKey="intensity"
            stroke="#8b5cf6"
            strokeWidth={2}
            fill="url(#colorIntensity)"
            connectNulls
          />
        </AreaChart>
      </ResponsiveContainer>

      {/* Mood Legend */}
      <div className="mt-4 flex flex-wrap gap-3 justify-center">
        {Object.entries(moodColors).map(([mood, color]) => (
          <div key={mood} className="flex items-center gap-2">
            <div
              className="h-3 w-3 rounded-full"
              style={{ backgroundColor: color }}
            />
            <span className="text-xs capitalize text-muted-foreground">{mood}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

