"use client";

import { MoodEntry } from "@/lib/types";
import { format, parseISO } from "date-fns";
import { Smile, Meh, Frown, Heart, Zap, Cloud, Calendar } from "lucide-react";

interface MoodHistoryProps {
  entries: MoodEntry[];
}

const moodConfig: Record<
  string,
  { icon: any; color: string; bgColor: string; label: string }
> = {
  happy: {
    icon: Smile,
    color: "text-green-600",
    bgColor: "bg-green-100 dark:bg-green-900/30",
    label: "Happy",
  },
  neutral: {
    icon: Meh,
    color: "text-gray-600",
    bgColor: "bg-gray-100 dark:bg-gray-900/30",
    label: "Neutral",
  },
  sad: {
    icon: Frown,
    color: "text-blue-600",
    bgColor: "bg-blue-100 dark:bg-blue-900/30",
    label: "Sad",
  },
  anxious: {
    icon: Cloud,
    color: "text-purple-600",
    bgColor: "bg-purple-100 dark:bg-purple-900/30",
    label: "Anxious",
  },
  stressed: {
    icon: Zap,
    color: "text-orange-600",
    bgColor: "bg-orange-100 dark:bg-orange-900/30",
    label: "Stressed",
  },
  grateful: {
    icon: Heart,
    color: "text-pink-600",
    bgColor: "bg-pink-100 dark:bg-pink-900/30",
    label: "Grateful",
  },
};

export function MoodHistory({ entries }: MoodHistoryProps) {
  if (entries.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <Calendar className="mb-3 h-12 w-12 text-muted-foreground/50" />
        <p className="text-muted-foreground">No mood entries yet</p>
        <p className="text-sm text-muted-foreground">
          Start tracking your mood to see your history
        </p>
      </div>
    );
  }

  // Group entries by date
  const groupedEntries = entries.reduce((acc, entry) => {
    const date = format(parseISO(entry.createdAt), "yyyy-MM-dd");
    if (!acc[date]) {
      acc[date] = [];
    }
    acc[date].push(entry);
    return acc;
  }, {} as Record<string, MoodEntry[]>);

  return (
    <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2">
      {Object.entries(groupedEntries)
        .sort(([dateA], [dateB]) => dateB.localeCompare(dateA))
        .map(([date, dayEntries]) => {
          const parsedDate = parseISO(date);
          const isToday = format(new Date(), "yyyy-MM-dd") === date;

          return (
            <div
              key={date}
              className="rounded-lg border border-border bg-card/50 p-4 transition-all hover:shadow-md"
            >
              <div className="mb-3 flex items-center justify-between">
                <div>
                  <h3 className="font-semibold">
                    {format(parsedDate, "EEEE, MMMM d, yyyy")}
                  </h3>
                  {isToday && (
                    <span className="text-xs font-medium text-primary">Today</span>
                  )}
                </div>
                <span className="text-sm text-muted-foreground">
                  {dayEntries.length} {dayEntries.length === 1 ? "entry" : "entries"}
                </span>
              </div>

              <div className="space-y-3">
                {dayEntries.map((entry) => {
                  const config = moodConfig[entry.mood] || moodConfig.neutral;
                  const Icon = config.icon;

                  return (
                    <div
                      key={entry.id}
                      className={`flex items-start gap-3 rounded-lg p-3 ${config.bgColor}`}
                    >
                      <div className={`mt-0.5 ${config.color}`}>
                        <Icon className="h-5 w-5" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <span className={`font-medium ${config.color}`}>
                            {config.label}
                          </span>
                          <span className="text-sm text-muted-foreground">
                            Intensity: {entry.intensity}/10
                          </span>
                        </div>
                        {entry.notes && (
                          <p className="mt-1 text-sm text-muted-foreground">
                            {entry.notes}
                          </p>
                        )}
                        <p className="mt-1 text-xs text-muted-foreground">
                          {format(parseISO(entry.createdAt), "h:mm a")}
                        </p>
                      </div>
                      {/* Intensity Bar */}
                      <div className="flex flex-col items-end gap-1">
                        <div className="h-2 w-20 overflow-hidden rounded-full bg-muted">
                          <div
                            className={`h-full ${config.color.replace("text-", "bg-")}`}
                            style={{ width: `${(entry.intensity / 10) * 100}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
    </div>
  );
}

