"use client";

import { useEffect, useState } from "react";
import { postAPI, moodAPI } from "@/lib/api/endpoints";
import { Post } from "@/lib/types";
import { useAuthStore } from "@/lib/store/authStore";
import { useIdentityStore } from "@/lib/store/identityStore";
import { PostCard } from "@/components/feed/PostCard";
import { CreatePostModal } from "@/components/feed/CreatePostModal";
import { MoodSelector } from "@/components/mood/MoodSelector";
import { Plus, Filter } from "lucide-react";
import { Button } from "@/components/ui/Button";
import toast from "react-hot-toast";

export default function DashboardPage() {
  const user = useAuthStore((state) => state.user);
  const { mode, toggleMode } = useIdentityStore();

  const [posts, setPosts] = useState<Post[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [currentMood, setCurrentMood] = useState<string | null>(null);
  const [selectedFilter, setSelectedFilter] = useState<string>("all");
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  useEffect(() => {
    loadPosts();
  }, [selectedFilter, currentMood]);

  const loadPosts = async (pageNum = 1) => {
    try {
      setIsLoading(true);
      const params: any = { page: pageNum, limit: 20 };
      if (currentMood) params.mood = currentMood;
      if (selectedFilter !== "all") params.postType = selectedFilter;

      const response = await postAPI.getPosts(params);
      if (pageNum === 1) {
        setPosts(response.data.posts);
      } else {
        setPosts([...posts, ...response.data.posts]);
      }
      setHasMore(response.data.page < response.data.totalPages);
      setPage(pageNum);
    } catch (error: any) {
      toast.error("Failed to load posts");
    } finally {
      setIsLoading(false);
    }
  };

  const handleMoodSelect = async (mood: string, intensity: number, notes?: string) => {
    try {
      await moodAPI.createMoodEntry({ mood, intensity, notes });
      setCurrentMood(mood);
      toast.success(`Mood set to ${mood}`);
      loadPosts(1);
    } catch (error: any) {
      toast.error("Failed to save mood");
    }
  };

  const handlePostCreated = (newPost: Post) => {
    setPosts([newPost, ...posts]);
    setIsCreateModalOpen(false);
    toast.success("Post created successfully!");
  };

  const handlePostDeleted = (postId: string) => {
    setPosts(posts.filter((p) => p.id !== postId));
  };

  const loadMore = () => {
    if (!isLoading && hasMore) {
      loadPosts(page + 1);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto w-full max-w-2xl px-4 py-6 lg:px-8">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold">Home</h1>
          <p className="text-muted-foreground">
            Welcome back, {user?.displayName}!
          </p>
        </div>

        {/* Mood Selector */}
        <div className="mb-6">
          <MoodSelector
            onMoodSelect={handleMoodSelect}
            currentMood={currentMood}
          />
        </div>

        {/* Identity Toggle */}
        <div className="mb-6 rounded-lg border border-border bg-card p-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-semibold">Posting as</h3>
              <p className="text-sm text-muted-foreground">
                {mode === "public"
                  ? `${user?.displayName} (Public)`
                  : "Anonymous"}
              </p>
            </div>
            <Button variant="outline" onClick={toggleMode}>
              Switch to {mode === "public" ? "Anonymous" : "Public"}
            </Button>
          </div>
        </div>

        {/* Create Post - Facebook/Twitter Style */}
        <div className="mb-6 rounded-lg border border-border bg-card p-4 shadow-sm">
          <div className="flex items-start gap-3">
            <div className="h-10 w-10 flex-shrink-0 overflow-hidden rounded-full bg-muted">
              {user?.avatarUrl && mode === "public" ? (
                <img
                  src={
                    user.avatarUrl.startsWith("http")
                      ? user.avatarUrl
                      : `http://localhost:3001${user.avatarUrl}`
                  }
                  alt={user.displayName}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-primary/10 text-sm font-bold text-primary">
                  {mode === "public"
                    ? user?.displayName?.[0]?.toUpperCase()
                    : "A"}
                </div>
              )}
            </div>
            <button
              onClick={() => setIsCreateModalOpen(true)}
              className="flex-1 rounded-full border border-border bg-muted/50 px-4 py-2.5 text-left text-muted-foreground transition-colors hover:bg-muted"
            >
              What&apos;s on your mind, {mode === "public" ? user?.displayName?.split(" ")[0] : "friend"}?
            </button>
          </div>
          <div className="mt-3 flex items-center gap-2 border-t border-border pt-3">
            <button
              onClick={() => setIsCreateModalOpen(true)}
              className="flex flex-1 items-center justify-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-muted"
            >
              <Plus className="h-4 w-4 text-primary" />
              <span>Create Post</span>
            </button>
          </div>
        </div>

        {/* Filters */}
        <div className="mb-6 flex gap-2 overflow-x-auto">
          {["all", "vent", "success", "question", "general"].map((filter) => (
            <button
              key={filter}
              onClick={() => setSelectedFilter(filter)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                selectedFilter === filter
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              }`}
            >
              {filter.charAt(0).toUpperCase() + filter.slice(1)}
            </button>
          ))}
        </div>

        {/* Posts Feed */}
        <div className="space-y-4">
          {isLoading && page === 1 ? (
            <div className="py-12 text-center">Loading posts...</div>
          ) : posts.length === 0 ? (
            <div className="py-12 text-center text-muted-foreground">
              No posts yet. Be the first to share!
            </div>
          ) : (
            <>
              {posts.map((post) => (
                <PostCard
                  key={post.id}
                  post={post}
                  onDelete={() => handlePostDeleted(post.id)}
                />
              ))}
              {hasMore && (
                <div className="py-4 text-center">
                  <Button onClick={loadMore} disabled={isLoading}>
                    {isLoading ? "Loading..." : "Load More"}
                  </Button>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* Create Post Modal */}
      <CreatePostModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onPostCreated={handlePostCreated}
        isAnonymous={mode === "anonymous"}
      />
    </div>
  );
}

