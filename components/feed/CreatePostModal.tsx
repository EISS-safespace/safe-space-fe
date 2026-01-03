"use client";

import { useState } from "react";
import { postAPI } from "@/lib/api/endpoints";
import { Post, PostType } from "@/lib/types";
import { X, Image as ImageIcon, Mic, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { TextArea } from "@/components/ui/TextArea";
import toast from "react-hot-toast";

interface CreatePostModalProps {
  isOpen: boolean;
  onClose: () => void;
  onPostCreated: (post: Post) => void;
  isAnonymous: boolean;
}

const postTypes: { value: PostType; label: string; color: string }[] = [
  { value: "general", label: "General", color: "bg-gray-500" },
  { value: "vent", label: "Vent", color: "bg-red-500" },
  { value: "success", label: "Success", color: "bg-green-500" },
  { value: "question", label: "Question", color: "bg-blue-500" },
];

const triggerWarningOptions = [
  "Anxiety",
  "Depression",
  "Eating disorders",
  "Substance abuse",
  "Trauma",
  "Violence",
];

export function CreatePostModal({
  isOpen,
  onClose,
  onPostCreated,
  isAnonymous,
}: CreatePostModalProps) {
  const [content, setContent] = useState("");
  const [postType, setPostType] = useState<PostType>("general");
  const [triggerWarnings, setTriggerWarnings] = useState<string[]>([]);
  const [mood, setMood] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [selectedImages, setSelectedImages] = useState<File[]>([]);
  const [selectedAudio, setSelectedAudio] = useState<File | null>(null);
  const [imagePreviews, setImagePreviews] = useState<string[]>([]);

  if (!isOpen) return null;

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);

    // Validate number of images
    if (files.length + selectedImages.length > 5) {
      toast.error("You can upload up to 5 images");
      return;
    }

    // Validate file types and sizes
    const validFiles = files.filter((file) => {
      if (!file.type.startsWith("image/")) {
        toast.error(`${file.name} is not an image`);
        return false;
      }
      if (file.size > 5 * 1024 * 1024) {
        toast.error(`${file.name} is larger than 5MB`);
        return false;
      }
      return true;
    });

    setSelectedImages([...selectedImages, ...validFiles]);

    // Generate previews
    validFiles.forEach((file) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreviews((prev) => [...prev, reader.result as string]);
      };
      reader.readAsDataURL(file);
    });
  };

  const handleAudioSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith("audio/")) {
      toast.error("Please upload an audio file");
      return;
    }

    // Validate file size (10MB)
    if (file.size > 10 * 1024 * 1024) {
      toast.error("Audio file must be less than 10MB");
      return;
    }

    setSelectedAudio(file);
  };

  const removeImage = (index: number) => {
    setSelectedImages(selectedImages.filter((_, i) => i !== index));
    setImagePreviews(imagePreviews.filter((_, i) => i !== index));
  };

  const handleSubmit = async () => {
    if (!content.trim()) {
      toast.error("Please write something");
      return;
    }

    try {
      setIsLoading(true);

      // Create post first
      const response = await postAPI.createPost({
        content,
        postType,
        isAnonymous,
        triggerWarnings,
        mood: mood || undefined,
      });

      const postId = response.data.post.id;

      // Upload images if any
      if (selectedImages.length > 0) {
        await postAPI.uploadPostImages(postId, selectedImages);
      }

      // Upload audio if any
      if (selectedAudio) {
        await postAPI.uploadPostAudio(postId, selectedAudio);
      }

      onPostCreated(response.data.post);

      // Reset form
      setContent("");
      setPostType("general");
      setTriggerWarnings([]);
      setMood("");
      setSelectedImages([]);
      setSelectedAudio(null);
      setImagePreviews([]);

      toast.success("Post created successfully!");
    } catch (error: any) {
      if (
        error.response?.data?.errors &&
        Array.isArray(error.response.data.errors)
      ) {
        const firstError = error.response.data.errors[0];
        toast.error(firstError.msg || "Failed to create post");
      } else {
        toast.error(error.response?.data?.message || "Failed to create post");
      }
    } finally {
      setIsLoading(false);
    }
  };

  const toggleTriggerWarning = (warning: string) => {
    setTriggerWarnings((prev) =>
      prev.includes(warning)
        ? prev.filter((w) => w !== warning)
        : [...prev, warning],
    );
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-2xl rounded-lg bg-card shadow-xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border p-4">
          <h2 className="text-xl font-bold">Create Post</h2>
          <button
            onClick={onClose}
            className="rounded-full p-2 hover:bg-muted"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Content */}
        <div className="max-h-[70vh] overflow-y-auto p-4">
          {/* Anonymous Badge */}
          {isAnonymous && (
            <div className="mb-4 rounded-md bg-purple-500/10 p-3">
              <p className="text-sm font-medium text-purple-500">
                🎭 Posting anonymously
              </p>
            </div>
          )}

          {/* Post Type */}
          <div className="mb-4">
            <label className="mb-2 block text-sm font-medium">Post Type</label>
            <div className="flex flex-wrap gap-2">
              {postTypes.map((type) => (
                <button
                  key={type.value}
                  onClick={() => setPostType(type.value)}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                    postType === type.value
                      ? `${type.color} text-white`
                      : "bg-muted text-muted-foreground hover:bg-muted/80"
                  }`}
                >
                  {type.label}
                </button>
              ))}
            </div>
          </div>

          {/* Content */}
          <div className="mb-4">
            <TextArea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="What's on your mind?"
              rows={6}
              className="w-full"
            />
          </div>

          {/* Image Previews */}
          {imagePreviews.length > 0 && (
            <div className="mb-4 grid grid-cols-3 gap-2">
              {imagePreviews.map((preview, index) => (
                <div key={index} className="relative">
                  <img
                    src={preview}
                    alt={`Preview ${index + 1}`}
                    className="h-24 w-full rounded-lg object-cover"
                  />
                  <button
                    onClick={() => removeImage(index)}
                    className="absolute right-1 top-1 rounded-full bg-red-500 p-1 text-white hover:bg-red-600"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* Audio Preview */}
          {selectedAudio && (
            <div className="mb-4 flex items-center gap-2 rounded-lg border border-border bg-muted p-3">
              <Mic className="h-5 w-5 text-primary" />
              <span className="flex-1 text-sm">{selectedAudio.name}</span>
              <button
                onClick={() => setSelectedAudio(null)}
                className="rounded-full p-1 hover:bg-background"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          )}

          {/* Mood */}
          <div className="mb-4">
            <label className="mb-2 block text-sm font-medium">
              Mood (optional)
            </label>
            <input
              type="text"
              value={mood}
              onChange={(e) => setMood(e.target.value)}
              placeholder="e.g., happy, sad, anxious"
              className="w-full rounded-lg border border-border bg-background px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          {/* Trigger Warnings */}
          <div className="mb-4">
            <label className="mb-2 flex items-center gap-2 text-sm font-medium">
              <AlertTriangle className="h-4 w-4 text-yellow-500" />
              Trigger Warnings (optional)
            </label>
            <div className="flex flex-wrap gap-2">
              {triggerWarningOptions.map((warning) => (
                <button
                  key={warning}
                  onClick={() => toggleTriggerWarning(warning)}
                  className={`rounded-full px-3 py-1 text-sm transition-colors ${
                    triggerWarnings.includes(warning)
                      ? "bg-yellow-500 text-white"
                      : "bg-muted text-muted-foreground hover:bg-muted/80"
                  }`}
                >
                  {warning}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between border-t border-border p-4">
          <div className="flex gap-2">
            <label className="cursor-pointer rounded-full p-2 hover:bg-muted">
              <ImageIcon className="h-5 w-5 text-primary" />
              <input
                type="file"
                accept="image/*"
                multiple
                className="hidden"
                onChange={handleImageSelect}
                disabled={isLoading || selectedImages.length >= 5}
              />
            </label>
            <label className="cursor-pointer rounded-full p-2 hover:bg-muted">
              <Mic className="h-5 w-5 text-primary" />
              <input
                type="file"
                accept="audio/*"
                className="hidden"
                onChange={handleAudioSelect}
                disabled={isLoading || !!selectedAudio}
              />
            </label>
          </div>

          <div className="flex gap-2">
            <Button variant="outline" onClick={onClose} disabled={isLoading}>
              Cancel
            </Button>
            <Button onClick={handleSubmit} disabled={isLoading}>
              {isLoading ? "Posting..." : "Post"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

