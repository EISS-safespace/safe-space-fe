"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Post } from "@/lib/types";
import { Heart, MessageCircle, Share2, MoreHorizontal, Trash2, Image as ImageIcon } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { postAPI, reactionAPI } from "@/lib/api/endpoints";
import { useAuthStore } from "@/lib/store/authStore";
import toast from "react-hot-toast";

interface PostCardProps {
  post: Post;
  onLike?: () => void;
  onComment?: () => void;
  onShare?: () => void;
  onDelete?: () => void;
}

export function PostCard({ post, onLike, onComment, onShare, onDelete }: PostCardProps) {
  const router = useRouter();
  const { user } = useAuthStore();
  const [isLiked, setIsLiked] = useState(post.hasUserReacted || false);
  const [likesCount, setLikesCount] = useState(post.reactionCount || 0);
  const [commentsCount, setCommentsCount] = useState(post.commentCount || 0);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Check if current user owns this post
  const isOwnPost = user?.id === post.userId;

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Update counts and like state when post prop changes
  useEffect(() => {
    setLikesCount(post.reactionCount || 0);
    setCommentsCount(post.commentCount || 0);
    setIsLiked(post.hasUserReacted || false);
  }, [post.reactionCount, post.commentCount, post.hasUserReacted]);

  const handleLike = async () => {
    if (!user) {
      toast.error("Please log in to react to posts");
      return;
    }

    try {
      if (isLiked) {
        // Remove reaction
        await reactionAPI.removeReaction("post", post.id, "heart");
        setIsLiked(false);
        setLikesCount(likesCount - 1);
        toast.success("Reaction removed");
      } else {
        // Add reaction
        await reactionAPI.addReaction("post", post.id, "heart");
        setIsLiked(true);
        setLikesCount(likesCount + 1);
        toast.success("Reaction added");
      }
      onLike?.();
    } catch (error: any) {
      // If reaction already exists, just toggle the UI
      if (error.response?.data?.message?.includes("already exists")) {
        setIsLiked(true);
      } else {
        toast.error(error.response?.data?.message || "Failed to react");
      }
    }
  };

  const handleDelete = async () => {
    if (!confirm("Are you sure you want to delete this post?")) {
      return;
    }

    try {
      setIsDeleting(true);
      await postAPI.deletePost(post.id);
      toast.success("Post deleted successfully");
      onDelete?.();
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Failed to delete post");
    } finally {
      setIsDeleting(false);
      setIsDropdownOpen(false);
    }
  };

  const handleCommentClick = () => {
    router.push(`/post/${post.id}`);
  };

  const getPostTypeColor = (type: string) => {
    switch (type) {
      case "vent":
        return "bg-red-500/10 text-red-500";
      case "success":
        return "bg-green-500/10 text-green-500";
      case "question":
        return "bg-blue-500/10 text-blue-500";
      default:
        return "bg-gray-500/10 text-gray-500";
    }
  };

  return (
    <div className="rounded-lg border border-border bg-card p-6 shadow-sm transition-shadow hover:shadow-md">
      {/* Header */}
      <div className="mb-4 flex items-start justify-between">
        <div className="flex items-start gap-3">
          {/* Avatar */}
          <div className="h-12 w-12 overflow-hidden rounded-full bg-muted">
            {post.user?.avatarUrl ? (
              <img
                src={
                  post.user.avatarUrl.startsWith("http")
                    ? post.user.avatarUrl
                    : `http://localhost:3001${post.user.avatarUrl}`
                }
                alt={post.user.displayName}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-primary/10 text-lg font-bold text-primary">
                {post.user?.displayName?.[0]?.toUpperCase() || "A"}
              </div>
            )}
          </div>

          {/* User Info */}
          <div>
            <div className="flex items-center gap-2">
              <span className="font-semibold">
                {post.isAnonymous ? "Anonymous" : post.user?.displayName}
              </span>
              {post.isAnonymous && (
                <span className="rounded-full bg-purple-500/10 px-2 py-0.5 text-xs text-purple-500">
                  Anonymous
                </span>
              )}
              {post.media && post.media.length > 0 && (
                <span className="rounded-full bg-blue-500/10 px-2 py-0.5 text-xs text-blue-500 flex items-center gap-1">
                  <ImageIcon className="h-3 w-3" />
                  Image
                </span>
              )}
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <span>
                @{post.isAnonymous ? "anonymous" : post.user?.username}
              </span>
              <span>·</span>
              <span>{formatDistanceToNow(new Date(post.createdAt))} ago</span>
            </div>
          </div>
        </div>

        {/* More Options */}
        {isOwnPost && (
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="rounded-full p-2 hover:bg-muted"
            >
              <MoreHorizontal className="h-5 w-5 text-muted-foreground" />
            </button>

            {isDropdownOpen && (
              <div className="absolute right-0 top-10 z-10 w-48 rounded-lg border border-border bg-card shadow-lg">
                <button
                  onClick={handleDelete}
                  disabled={isDeleting}
                  className="flex w-full items-center gap-2 rounded-lg px-4 py-2.5 text-left text-sm text-red-500 transition-colors hover:bg-red-500/10 disabled:opacity-50"
                >
                  <Trash2 className="h-4 w-4" />
                  {isDeleting ? "Deleting..." : "Delete Post"}
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Post Type & Mood */}
      <div className="mb-3 flex gap-2">
        <span
          className={`rounded-full px-3 py-1 text-xs font-medium ${getPostTypeColor(post.postType)}`}
        >
          {post.postType}
        </span>
        {post.mood && (
          <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
            {post.mood}
          </span>
        )}
      </div>

      {/* Trigger Warnings */}
      {post.triggerWarnings && post.triggerWarnings.length > 0 && (
        <div className="mb-3 rounded-md bg-yellow-500/10 p-3">
          <p className="text-sm font-medium text-yellow-600 dark:text-yellow-500">
            ⚠️ Trigger Warning: {post.triggerWarnings.join(", ")}
          </p>
        </div>
      )}

      {/* Content */}
      <div className="mb-4">
        <p className="whitespace-pre-wrap text-foreground">{post.content}</p>
      </div>

      {/* Media Gallery */}
      {post.media && post.media.length > 0 && (
        <div className="mb-4">
          {/* Images */}
          {post.media.filter((m: any) => m.mediaType === "image").length >
            0 && (
            <div
              className={`grid gap-2 ${
                post.media.filter((m: any) => m.mediaType === "image")
                  .length === 1
                  ? "grid-cols-1"
                  : post.media.filter((m: any) => m.mediaType === "image")
                        .length === 2
                    ? "grid-cols-2"
                    : "grid-cols-2 md:grid-cols-3"
              }`}
            >
              {post.media
                .filter((m: any) => m.mediaType === "image")
                .map((media: any) => (
                  <img
                    key={media.id}
                    src={`http://localhost:3001${media.originalUrl}`}
                    alt={media.altText || "Post image"}
                    className="h-48 w-full rounded-lg object-cover"
                  />
                ))}
            </div>
          )}

          {/* Audio */}
          {post.media.filter((m: any) => m.mediaType === "audio").length >
            0 && (
            <div className="mt-2">
              {post.media
                .filter((m: any) => m.mediaType === "audio")
                .map((media: any) => (
                  <audio
                    key={media.id}
                    controls
                    className="w-full"
                    src={`http://localhost:3001${media.originalUrl}`}
                  >
                    Your browser does not support the audio element.
                  </audio>
                ))}
            </div>
          )}
        </div>
      )}

      {/* Actions */}
      <div className="flex items-center gap-6 border-t border-border pt-4">
        <button
          onClick={handleLike}
          className={`flex items-center gap-2 transition-colors ${
            isLiked
              ? "text-red-500"
              : "text-muted-foreground hover:text-red-500"
          }`}
        >
          <Heart className={`h-5 w-5 ${isLiked ? "fill-current" : ""}`} />
          <span className="text-sm">{likesCount}</span>
        </button>

        <button
          onClick={handleCommentClick}
          className="flex items-center gap-2 text-muted-foreground transition-colors hover:text-primary"
        >
          <MessageCircle className="h-5 w-5" />
          <span className="text-sm">{commentsCount}</span>
        </button>

        <button
          onClick={onShare}
          className="flex items-center gap-2 text-muted-foreground transition-colors hover:text-primary"
        >
          <Share2 className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}

