"use client";

import { MoodEntry } from "@/lib/types";
import { TrendingUp, TrendingDown, Activity, Smile } from "lucide-react";

interface MoodStatsProps {
  stats: any;
  entries: MoodEntry[];
}

export function MoodStats({ stats, entries }: MoodStatsProps) {
  if (!stats || entries.length === 0) {
    return (
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="rounded-xl border border-border bg-card p-6 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <div className="h-12 w-12 animate-pulse rounded-full bg-muted" />
              <div className="h-8 w-16 animate-pulse rounded bg-muted" />
            </div>
            <div className="mt-4 h-4 w-24 animate-pulse rounded bg-muted" />
          </div>
        ))}
      </div>
    );
  }

  const totalEntries = entries.length;
  const averageIntensity = stats.averageIntensity || 0;
  const mostCommonMood = stats.mostCommonMood || "N/A";
  const moodCounts = stats.moodCounts || {};

  // Calculate trend (comparing first half vs second half)
  const midpoint = Math.floor(entries.length / 2);
  const firstHalf = entries.slice(0, midpoint);
  const secondHalf = entries.slice(midpoint);

  const firstHalfAvg =
    firstHalf.length > 0
      ? firstHalf.reduce((sum, e) => sum + e.intensity, 0) / firstHalf.length
      : 0;
  const secondHalfAvg =
    secondHalf.length > 0
      ? secondHalf.reduce((sum, e) => sum + e.intensity, 0) / secondHalf.length
      : 0;

  const trend = secondHalfAvg - firstHalfAvg;
  const trendPercentage = firstHalfAvg > 0 ? ((trend / firstHalfAvg) * 100).toFixed(1) : 0;

  const statCards = [
    {
      title: "Total Entries",
      value: totalEntries,
      icon: Activity,
      color: "from-blue-500 to-cyan-500",
      textColor: "text-blue-600 dark:text-blue-400",
      bgColor: "bg-blue-100 dark:bg-blue-900/30",
    },
    {
      title: "Average Intensity",
      value: averageIntensity.toFixed(1),
      suffix: "/10",
      icon: TrendingUp,
      color: "from-purple-500 to-pink-500",
      textColor: "text-purple-600 dark:text-purple-400",
      bgColor: "bg-purple-100 dark:bg-purple-900/30",
    },
    {
      title: "Most Common",
      value: mostCommonMood,
      icon: Smile,
      color: "from-green-500 to-emerald-500",
      textColor: "text-green-600 dark:text-green-400",
      bgColor: "bg-green-100 dark:bg-green-900/30",
      capitalize: true,
    },
    {
      title: "Mood Trend",
      value: trend >= 0 ? `+${trendPercentage}` : trendPercentage,
      suffix: "%",
      icon: trend >= 0 ? TrendingUp : TrendingDown,
      color: trend >= 0 ? "from-green-500 to-emerald-500" : "from-red-500 to-orange-500",
      textColor:
        trend >= 0
          ? "text-green-600 dark:text-green-400"
          : "text-red-600 dark:text-red-400",
      bgColor:
        trend >= 0
          ? "bg-green-100 dark:bg-green-900/30"
          : "bg-red-100 dark:bg-red-900/30",
    },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {statCards.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <div
            key={index}
            className="group relative overflow-hidden rounded-xl border border-border bg-card p-6 shadow-sm transition-all hover:shadow-md"
          >
            {/* Gradient Background */}
            <div
              className={`absolute -right-6 -top-6 h-24 w-24 rounded-full bg-gradient-to-br ${stat.color} opacity-10 blur-2xl transition-all group-hover:opacity-20`}
            />

            <div className="relative">
              <div className="flex items-center justify-between">
                <div className={`rounded-lg p-3 ${stat.bgColor}`}>
                  <Icon className={`h-6 w-6 ${stat.textColor}`} />
                </div>
              </div>

              <div className="mt-4">
                <p className="text-sm font-medium text-muted-foreground">
                  {stat.title}
                </p>
                <div className="mt-1 flex items-baseline gap-1">
                  <h3
                    className={`text-3xl font-bold ${stat.textColor} ${
                      stat.capitalize ? "capitalize" : ""
                    }`}
                  >
                    {stat.value}
                  </h3>
                  {stat.suffix && (
                    <span className="text-lg text-muted-foreground">
                      {stat.suffix}
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

