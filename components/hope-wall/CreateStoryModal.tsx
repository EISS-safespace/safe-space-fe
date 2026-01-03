"use client";

import { useState } from "react";
import { X, Loader2, Heart } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { TextArea } from "@/components/ui/TextArea";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { hopeWallAPI } from "@/lib/api/endpoints";
import toast from "react-hot-toast";

interface CreateStoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

const STORY_CATEGORIES = [
  { value: "anxiety", label: "Anxiety" },
  { value: "depression", label: "Depression" },
  { value: "ptsd", label: "PTSD" },
  { value: "eating_disorder", label: "Eating Disorder" },
  { value: "addiction", label: "Addiction" },
  { value: "grief", label: "Grief" },
  { value: "trauma", label: "Trauma" },
  { value: "self_harm", label: "Self-Harm" },
  { value: "bipolar", label: "Bipolar" },
  { value: "ocd", label: "OCD" },
  { value: "general", label: "General" },
];

export function CreateStoryModal({ isOpen, onClose, onSuccess }: CreateStoryModalProps) {
  const [formData, setFormData] = useState({
    title: "",
    content: "",
    category: "general",
    isAnonymous: false,
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.title.trim()) {
      toast.error("Please enter a title");
      return;
    }

    if (!formData.content.trim()) {
      toast.error("Please share your story");
      return;
    }

    if (formData.content.length < 50) {
      toast.error("Story must be at least 50 characters");
      return;
    }

    try {
      setIsLoading(true);
      const response = await hopeWallAPI.createStory(formData);
      toast.success(response.data.message || "Story posted successfully!");
      setFormData({ title: "", content: "", category: "general", isAnonymous: false });
      onSuccess();
      onClose();
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Failed to submit story");
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <CardHeader>
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <Heart className="h-6 w-6 text-primary" />
              <div>
                <CardTitle className="text-2xl">Share Your Story</CardTitle>
                <CardDescription>
                  Inspire others with your journey of hope and recovery
                </CardDescription>
              </div>
            </div>
            <button
              onClick={onClose}
              className="rounded-full p-2 hover:bg-muted transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Title */}
            <div className="space-y-2">
              <Label htmlFor="title">Story Title *</Label>
              <Input
                id="title"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="Give your story a meaningful title..."
                maxLength={200}
                required
              />
              <p className="text-xs text-muted-foreground">{formData.title.length}/200 characters</p>
            </div>

            {/* Category */}
            <div className="space-y-2">
              <Label htmlFor="category">Category *</Label>
              <Select
                value={formData.category}
                onValueChange={(value) => setFormData({ ...formData, category: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select a category" />
                </SelectTrigger>
                <SelectContent>
                  {STORY_CATEGORIES.map((cat) => (
                    <SelectItem key={cat.value} value={cat.value}>
                      {cat.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Content */}
            <div className="space-y-2">
              <Label htmlFor="content">Your Story *</Label>
              <TextArea
                id="content"
                value={formData.content}
                onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                placeholder="Share your journey, what helped you, and words of encouragement for others..."
                rows={10}
                maxLength={5000}
                required
              />
              <p className="text-xs text-muted-foreground">{formData.content.length}/5000 characters (minimum 50)</p>
            </div>

            {/* Anonymous Toggle */}
            <div className="flex items-center justify-between rounded-lg border border-border p-4">
              <div className="space-y-0.5">
                <Label htmlFor="anonymous">Post Anonymously</Label>
                <p className="text-sm text-muted-foreground">
                  Your identity will be hidden from other users
                </p>
              </div>
              <Switch
                id="anonymous"
                checked={formData.isAnonymous}
                onCheckedChange={(checked) => setFormData({ ...formData, isAnonymous: checked })}
              />
            </div>

            {/* Submit Buttons */}
            <div className="flex gap-3 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={onClose}
                className="flex-1"
                disabled={isLoading}
              >
                Cancel
              </Button>
              <Button type="submit" className="flex-1" disabled={isLoading}>
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  <>
                    <Heart className="mr-2 h-4 w-4" />
                    Share Story
                  </>
                )}
              </Button>
            </div>

            <p className="text-xs text-muted-foreground text-center">
              All stories are reviewed before being published to ensure a safe and supportive environment.
            </p>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

