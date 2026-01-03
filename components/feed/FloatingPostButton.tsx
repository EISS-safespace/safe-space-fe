"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { CreatePostModal } from "./CreatePostModal";
import { useIdentityStore } from "@/lib/store/identityStore";
import { Post } from "@/lib/types";
import toast from "react-hot-toast";

interface FloatingPostButtonProps {
  onPostCreated?: (post: Post) => void;
}

export function FloatingPostButton({ onPostCreated }: FloatingPostButtonProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { mode } = useIdentityStore();

  const handlePostCreated = (newPost: Post) => {
    setIsModalOpen(false);
    toast.success("Post created successfully!");
    if (onPostCreated) {
      onPostCreated(newPost);
    }
  };

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setIsModalOpen(true)}
        className="animate-float animate-pulse-shadow fixed bottom-6 left-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition-all hover:scale-110 hover:shadow-xl md:left-auto md:right-6"
        aria-label="Create post"
      >
        <Plus className="h-6 w-6" />
      </button>

      {/* Create Post Modal */}
      <CreatePostModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onPostCreated={handlePostCreated}
        isAnonymous={mode === "anonymous"}
      />
    </>
  );
}

