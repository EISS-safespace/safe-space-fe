"use client";

import { useState } from "react";
import { Smile, Meh, Frown, Heart, Zap, Cloud } from "lucide-react";

interface MoodSelectorProps {
  onMoodSelect: (mood: string, intensity: number, notes?: string) => void;
  currentMood: string | null;
}

const moods = [
  { name: "happy", icon: Smile, color: "text-green-500", label: "Happy" },
  { name: "neutral", icon: Meh, color: "text-gray-500", label: "Neutral" },
  { name: "sad", icon: Frown, color: "text-blue-500", label: "Sad" },
  { name: "anxious", icon: Cloud, color: "text-purple-500", label: "Anxious" },
  {
    name: "stressed",
    icon: Zap,
    color: "text-orange-500",
    label: "Stressed",
  },
  { name: "grateful", icon: Heart, color: "text-pink-500", label: "Grateful" },
];

export function MoodSelector({
  onMoodSelect,
  currentMood,
}: MoodSelectorProps) {
  const [selectedMood, setSelectedMood] = useState<string | null>(currentMood);
  const [intensity, setIntensity] = useState(5);
  const [notes, setNotes] = useState("");
  const [showIntensity, setShowIntensity] = useState(false);

  const handleMoodClick = (moodName: string) => {
    setSelectedMood(moodName);
    setShowIntensity(true);
  };

  const handleIntensitySelect = () => {
    if (selectedMood) {
      onMoodSelect(selectedMood, intensity, notes || undefined);
      setShowIntensity(false);
      setNotes("");
      setIntensity(5);
    }
  };

  return (
    <div className="rounded-xl border border-border bg-gradient-to-br from-card to-card/50 p-6 shadow-sm">
      <h3 className="mb-4 text-lg font-semibold">How are you feeling today?</h3>

      {!showIntensity ? (
        <div className="grid grid-cols-3 gap-3 sm:grid-cols-6">
          {moods.map((mood) => {
            const Icon = mood.icon;
            const isSelected = selectedMood === mood.name;
            return (
              <button
                key={mood.name}
                onClick={() => handleMoodClick(mood.name)}
                className={`flex flex-col items-center gap-2 rounded-xl p-4 transition-all ${
                  isSelected
                    ? "bg-primary/10 ring-2 ring-primary shadow-md"
                    : "hover:bg-muted hover:shadow-sm"
                }`}
              >
                <Icon className={`h-8 w-8 ${mood.color}`} />
                <span className="text-xs font-medium">{mood.label}</span>
              </button>
            );
          })}
        </div>
      ) : (
        <div className="space-y-4">
          <div>
            <label className="mb-2 block text-sm font-medium">
              Intensity: {intensity}/10
            </label>
            <input
              type="range"
              min="1"
              max="10"
              value={intensity}
              onChange={(e) => setIntensity(Number(e.target.value))}
              className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-muted accent-primary"
            />
            <div className="mt-1 flex justify-between text-xs text-muted-foreground">
              <span>Low</span>
              <span>High</span>
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">
              Notes (optional)
            </label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="What's on your mind?"
              className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              rows={3}
            />
          </div>

          <div className="flex gap-2">
            <button
              onClick={handleIntensitySelect}
              className="flex-1 rounded-lg bg-primary px-4 py-2 font-medium text-primary-foreground shadow-sm transition-all hover:bg-primary/90 hover:shadow-md"
            >
              Save Mood
            </button>
            <button
              onClick={() => {
                setShowIntensity(false);
                setNotes("");
              }}
              className="rounded-lg border border-border px-4 py-2 font-medium transition-all hover:bg-muted"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {currentMood && !showIntensity && (
        <div className="mt-4 rounded-lg bg-primary/10 p-3 text-sm">
          <p className="font-medium capitalize text-primary">
            Current mood: {currentMood}
          </p>
          <p className="text-xs text-muted-foreground">
            Showing posts from people with similar moods
          </p>
        </div>
      )}
    </div>
  );
}

