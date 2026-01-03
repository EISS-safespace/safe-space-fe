"use client";

import { useEffect, useState } from "react";
import { moodAPI } from "@/lib/api/endpoints";
import { MoodEntry } from "@/lib/types";
import { MoodSelector } from "@/components/mood/MoodSelector";
import { MoodChart } from "@/components/mood/MoodChart";
import { MoodHistory } from "@/components/mood/MoodHistory";
import { MoodStats } from "@/components/mood/MoodStats";
import { Smile, TrendingUp, Calendar, BarChart3 } from "lucide-react";
import toast from "react-hot-toast";
import { format } from "date-fns";

export default function MoodTrackerPage() {
  const [moodEntries, setMoodEntries] = useState<MoodEntry[]>([]);
  const [stats, setStats] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [currentMood, setCurrentMood] = useState<string | null>(null);
  const [selectedPeriod, setSelectedPeriod] = useState<number>(30);

  useEffect(() => {
    loadMoodData();
  }, [selectedPeriod]);

  const loadMoodData = async () => {
    try {
      setIsLoading(true);
      const [entriesRes, statsRes] = await Promise.all([
        moodAPI.getMoodEntries(),
        moodAPI.getMoodStats({ days: selectedPeriod }),
      ]);
      setMoodEntries(entriesRes.data.moodEntries || []);
      setStats(statsRes.data);

      // Set current mood if there's an entry today
      const today = format(new Date(), "yyyy-MM-dd");
      const todayEntry = entriesRes.data.moodEntries?.find(
        (entry: MoodEntry) => entry.createdAt.startsWith(today)
      );
      if (todayEntry) {
        setCurrentMood(todayEntry.mood);
      }
    } catch (error: any) {
      toast.error("Failed to load mood data");
    } finally {
      setIsLoading(false);
    }
  };

  const handleMoodSelect = async (mood: string, intensity: number, notes?: string) => {
    try {
      await moodAPI.createMoodEntry({ mood, intensity, notes });
      setCurrentMood(mood);
      toast.success(`Mood recorded: ${mood}`);
      loadMoodData();
    } catch (error: any) {
      toast.error("Failed to save mood");
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-purple-500 to-pink-500">
              <Smile className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold sm:text-4xl">Mood Tracker</h1>
              <p className="text-muted-foreground">Track and understand your emotional journey</p>
            </div>
          </div>
        </div>

        {/* Mood Selector */}
        <div className="mb-6">
          <MoodSelector
            onMoodSelect={handleMoodSelect}
            currentMood={currentMood}
          />
        </div>

        {/* Period Selector */}
        <div className="mb-6 flex flex-wrap gap-2">
          {[7, 14, 30, 90].map((days) => (
            <button
              key={days}
              onClick={() => setSelectedPeriod(days)}
              className={`rounded-lg px-4 py-2 text-sm font-medium transition-all ${
                selectedPeriod === days
                  ? "bg-primary text-primary-foreground shadow-md"
                  : "bg-card text-muted-foreground hover:bg-muted"
              }`}
            >
              {days} Days
            </button>
          ))}
        </div>

        {isLoading ? (
          <div className="flex items-center justify-center py-20">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent"></div>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Stats Cards */}
            <MoodStats stats={stats} entries={moodEntries} />

            {/* Mood Chart */}
            <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
              <div className="mb-4 flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-primary" />
                <h2 className="text-xl font-bold">Mood Trends</h2>
              </div>
              <MoodChart entries={moodEntries} period={selectedPeriod} />
            </div>

            {/* Mood History */}
            <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
              <div className="mb-4 flex items-center gap-2">
                <Calendar className="h-5 w-5 text-primary" />
                <h2 className="text-xl font-bold">Mood History</h2>
              </div>
              <MoodHistory entries={moodEntries} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

