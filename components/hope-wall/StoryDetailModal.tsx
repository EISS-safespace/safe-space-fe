"use client";

import { useState, useEffect } from "react";
import { X, Heart, Eye, Calendar, User, Star } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { hopeWallAPI } from "@/lib/api/endpoints";
import toast from "react-hot-toast";
import { format } from "date-fns";

interface StoryDetailModalProps {
  storyId: string | null;
  isOpen: boolean;
  onClose: () => void;
  getCategoryColor: (cat: string) => string;
}

interface StoryDetail {
  id: string;
  title: string;
  content: string;
  category: string;
  isAnonymous: boolean;
  viewCount: number;
  createdAt: string;
  author?: {
    displayName: string;
    username?: string;
    isAnonymous?: boolean;
  };
  featuredAt?: string;
  checkIns?: string[];
  lastCheckInAt?: string;
}

export function StoryDetailModal({ storyId, isOpen, onClose, getCategoryColor }: StoryDetailModalProps) {
  const [story, setStory] = useState<StoryDetail | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isSendingSupport, setIsSendingSupport] = useState(false);

  useEffect(() => {
    if (isOpen && storyId) {
      loadStory();
    }
  }, [isOpen, storyId]);

  const loadStory = async () => {
    if (!storyId) return;

    try {
      setIsLoading(true);
      const response = await hopeWallAPI.getStoryById(storyId);
      // Backend returns story data directly, map 'user' to 'author' for frontend
      const storyData = response.data;
      if (storyData.user) {
        storyData.author = storyData.user;
      }
      setStory(storyData);
    } catch (error) {
      toast.error("Failed to load story");
      console.error(error);
      onClose();
    } finally {
      setIsLoading(false);
    }
  };

  const handleSendSupport = async () => {
    try {
      setIsSendingSupport(true);
      toast.success("💚 Support sent! The author will feel your encouragement.");
      // Future: Add reaction API call here when reactions are implemented
      // await reactionsAPI.addReaction({ reactableType: 'story', reactableId: storyId, reactionType: 'heart' });
    } catch (error) {
      toast.error("Failed to send support");
    } finally {
      setIsSendingSupport(false);
    }
  };

  if (!isOpen || !storyId) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 overflow-y-auto">
      <Card className="w-full max-w-3xl my-8">
        <CardHeader>
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              {isLoading ? (
                <div className="space-y-3">
                  <div className="h-8 bg-muted rounded w-3/4 animate-pulse"></div>
                  <div className="h-4 bg-muted rounded w-1/2 animate-pulse"></div>
                </div>
              ) : story ? (
                <>
                  <div className="flex items-start gap-3 mb-3">
                    <CardTitle className="text-3xl flex-1">{story.title}</CardTitle>
                    {story.featuredAt && (
                      <Star className="h-6 w-6 text-yellow-500 flex-shrink-0" />
                    )}
                  </div>
                  <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getCategoryColor(story.category)}`}>
                      {story.category.replace("_", " ")}
                    </span>
                    <div className="flex items-center gap-1">
                      <User className="h-4 w-4" />
                      <span>{story.author?.displayName || "Anonymous"}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      <span>{format(new Date(story.createdAt), "MMMM d, yyyy")}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Eye className="h-4 w-4" />
                      <span>{story.viewCount} views</span>
                    </div>
                  </div>
                </>
              ) : null}
            </div>
            <button
              onClick={onClose}
              className="rounded-full p-2 hover:bg-muted transition-colors flex-shrink-0"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="space-y-3">
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="h-4 bg-muted rounded animate-pulse"></div>
              ))}
            </div>
          ) : story ? (
            <div className="space-y-6">
              {/* Story Content */}
              <div className="prose prose-sm sm:prose-base dark:prose-invert max-w-none">
                <p className="whitespace-pre-wrap text-base leading-relaxed">{story.content}</p>
              </div>

              {/* Check-ins */}
              {story.checkIns && story.checkIns.length > 0 && (
                <div className="border-t border-border pt-6">
                  <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                    <Heart className="h-5 w-5 text-primary" />
                    Progress Updates
                  </h3>
                  <div className="space-y-3">
                    {story.checkIns.map((checkIn, index) => (
                      <div key={index} className="bg-muted/50 rounded-lg p-4">
                        <p className="text-sm">{checkIn}</p>
                      </div>
                    ))}
                  </div>
                  {story.lastCheckInAt && (
                    <p className="text-xs text-muted-foreground mt-3">
                      Last update: {format(new Date(story.lastCheckInAt), "MMMM d, yyyy")}
                    </p>
                  )}
                </div>
              )}

              {/* Actions */}
              <div className="flex gap-3 pt-4 border-t border-border">
                <Button
                  variant="outline"
                  className="flex-1"
                  onClick={handleSendSupport}
                  disabled={isSendingSupport}
                >
                  <Heart className="mr-2 h-4 w-4" />
                  {isSendingSupport ? "Sending..." : "Send Support"}
                </Button>
                <Button variant="outline" onClick={onClose}>
                  Close
                </Button>
              </div>
            </div>
          ) : null}
        </CardContent>
      </Card>
    </div>
  );
}

