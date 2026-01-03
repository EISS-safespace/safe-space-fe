"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { userAPI, postAPI } from "@/lib/api/endpoints";
import { User, Post } from "@/lib/types";
import { useAuthStore } from "@/lib/store/authStore";
import { Camera, MapPin, Calendar, Link as LinkIcon } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { PostCard } from "@/components/feed/PostCard";
import toast from "react-hot-toast";

export default function ProfilePage() {
  const params = useParams();
  const username = params.username as string;
  const currentUser = useAuthStore((state) => state.user);

  const [profileUser, setProfileUser] = useState<User | null>(null);
  const [posts, setPosts] = useState<Post[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isOwnProfile, setIsOwnProfile] = useState(false);
  const [isUploadingAvatar, setIsUploadingAvatar] = useState(false);
  const [isUploadingCover, setIsUploadingCover] = useState(false);

  useEffect(() => {
    loadProfile();
  }, [username]);

  const loadProfile = async () => {
    try {
      setIsLoading(true);
      const response = await userAPI.getUserProfile(username);
      setProfileUser(response.data.user);
      setPosts(response.data.posts || []);
      setIsOwnProfile(response.data.isOwnProfile);
    } catch (error: any) {
      toast.error("Failed to load profile");
    } finally {
      setIsLoading(false);
    }
  };

  const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith("image/")) {
      toast.error("Please upload an image file");
      return;
    }

    // Validate file size (5MB)
    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image size must be less than 5MB");
      return;
    }

    try {
      setIsUploadingAvatar(true);
      const response = await userAPI.uploadAvatar(file);
      const newAvatarUrl = response.data.avatarUrl;

      // Update profile user state
      setProfileUser({
        ...profileUser!,
        avatarUrl: newAvatarUrl,
      });

      // Update global user state if viewing own profile
      if (isOwnProfile && currentUser) {
        useAuthStore.setState({
          user: {
            ...currentUser,
            avatarUrl: newAvatarUrl,
          },
        });
      }

      toast.success("Avatar updated successfully!");
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Failed to upload avatar");
    } finally {
      setIsUploadingAvatar(false);
    }
  };

  const handleCoverUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith("image/")) {
      toast.error("Please upload an image file");
      return;
    }

    // Validate file size (5MB)
    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image size must be less than 5MB");
      return;
    }

    try {
      setIsUploadingCover(true);
      const response = await userAPI.uploadCoverPhoto(file);
      const newCoverPhotoUrl = response.data.coverPhotoUrl;

      // Update profile user state
      setProfileUser({
        ...profileUser!,
        coverPhotoUrl: newCoverPhotoUrl,
      });

      // Update global user state if viewing own profile
      if (isOwnProfile && currentUser) {
        useAuthStore.setState({
          user: {
            ...currentUser,
            coverPhotoUrl: newCoverPhotoUrl,
          },
        });
      }

      toast.success("Cover photo updated successfully!");
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Failed to upload cover photo");
    } finally {
      setIsUploadingCover(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-lg">Loading profile...</div>
      </div>
    );
  }

  if (!profileUser) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold">User not found</h1>
          <p className="mt-2 text-muted-foreground">
            The user you&apos;re looking for doesn&apos;t exist.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Cover Photo */}
      <div className="relative h-48 w-full bg-gradient-to-r from-primary/20 to-primary/10 sm:h-56 md:h-64 lg:h-72">
        {profileUser.coverPhotoUrl ? (
          <img
            src={
              profileUser.coverPhotoUrl.startsWith("http")
                ? profileUser.coverPhotoUrl
                : `http://localhost:3001${profileUser.coverPhotoUrl}`
            }
            alt="Cover"
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="h-full w-full bg-gradient-to-br from-primary/30 via-primary/20 to-primary/10" />
        )}
        {isOwnProfile && (
          <label className="absolute bottom-4 right-4 cursor-pointer rounded-full bg-background/80 p-2 backdrop-blur-sm transition-colors hover:bg-background">
            <Camera className="h-5 w-5" />
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleCoverUpload}
              disabled={isUploadingCover}
            />
          </label>
        )}
      </div>

      {/* Profile Info */}
      <div className="mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="relative -mt-16 mb-4 sm:-mt-20">
          {/* Avatar */}
          <div className="relative inline-block">
            <div className="h-24 w-24 overflow-hidden rounded-full border-4 border-background bg-muted sm:h-32 sm:w-32 md:h-40 md:w-40">
              {profileUser.avatarUrl ? (
                <img
                  src={
                    profileUser.avatarUrl.startsWith("http")
                      ? profileUser.avatarUrl
                      : `http://localhost:3001${profileUser.avatarUrl}`
                  }
                  alt={profileUser.displayName}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-primary/10 text-2xl font-bold text-primary sm:text-3xl md:text-4xl">
                  {profileUser.displayName?.[0]?.toUpperCase() || "U"}
                </div>
              )}
            </div>
            {isOwnProfile && (
              <label className="absolute bottom-1 right-1 cursor-pointer rounded-full bg-background p-1.5 shadow-lg transition-colors hover:bg-muted sm:bottom-2 sm:right-2 sm:p-2">
                <Camera className="h-3 w-3 sm:h-4 sm:w-4" />
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleAvatarUpload}
                  disabled={isUploadingAvatar}
                />
              </label>
            )}
          </div>

          {/* Edit Profile Button */}
          {isOwnProfile && (
            <div className="absolute right-0 top-16 sm:top-20 md:top-24">
              <Button variant="outline" size="sm" className="sm:size-default">
                Edit Profile
              </Button>
            </div>
          )}
        </div>

        {/* User Info */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold sm:text-3xl">
            {profileUser.displayName}
          </h1>
          <p className="text-sm text-muted-foreground sm:text-base">
            @{profileUser.username}
          </p>

          {profileUser.bio && (
            <p className="mt-3 text-sm text-foreground sm:mt-4 sm:text-base">
              {profileUser.bio}
            </p>
          )}

          <div className="mt-3 flex flex-wrap gap-3 text-xs text-muted-foreground sm:mt-4 sm:gap-4 sm:text-sm">
            <div className="flex items-center gap-1">
              <Calendar className="h-3 w-3 sm:h-4 sm:w-4" />
              <span>
                Joined {new Date(profileUser.createdAt).toLocaleDateString()}
              </span>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="border-b border-border">
          <div className="flex gap-4 overflow-x-auto sm:gap-8">
            <button className="whitespace-nowrap border-b-2 border-primary px-3 py-2.5 text-sm font-semibold text-primary sm:px-4 sm:py-3 sm:text-base">
              Posts
            </button>
            <button className="whitespace-nowrap px-3 py-2.5 text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground sm:px-4 sm:py-3 sm:text-base">
              Replies
            </button>
            <button className="whitespace-nowrap px-3 py-2.5 text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground sm:px-4 sm:py-3 sm:text-base">
              Media
            </button>
          </div>
        </div>

        {/* Posts Grid */}
        <div className="mt-4 space-y-4 pb-8 sm:mt-6">
          {posts.length === 0 ? (
            <div className="rounded-lg border border-border bg-card p-12 text-center">
              <div className="mx-auto max-w-sm">
                <div className="mb-4 text-4xl">📝</div>
                <h3 className="mb-2 text-lg font-semibold">No posts yet</h3>
                <p className="text-sm text-muted-foreground">
                  {isOwnProfile
                    ? "Share your thoughts with the community!"
                    : `${profileUser.displayName} hasn't posted anything yet.`}
                </p>
              </div>
            </div>
          ) : (
            posts.map((post) => <PostCard key={post.id} post={post} />)
          )}
        </div>
      </div>
    </div>
  );
}

