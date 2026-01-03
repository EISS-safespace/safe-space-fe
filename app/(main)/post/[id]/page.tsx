"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Post, Comment } from "@/lib/types";
import { postAPI, commentAPI } from "@/lib/api/endpoints";
import { PostCard } from "@/components/feed/PostCard";
import { useAuthStore } from "@/lib/store/authStore";
import { formatDistanceToNow } from "date-fns";
import { ArrowLeft, Send } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { TextArea } from "@/components/ui/TextArea";
import toast from "react-hot-toast";

export default function PostDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { user } = useAuthStore();
  const postId = params.id as string;

  const [post, setPost] = useState<Post | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [commentContent, setCommentContent] = useState("");
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    fetchPostAndComments();
  }, [postId]);

  const fetchPostAndComments = async () => {
    try {
      setIsLoading(true);
      const [postResponse, commentsResponse] = await Promise.all([
        postAPI.getPostById(postId),
        commentAPI.getComments(postId),
      ]);
      setPost(postResponse.data.post);
      setComments(commentsResponse.data.comments || []);
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Failed to load post");
      router.push("/dashboard");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmitComment = async () => {
    if (!commentContent.trim()) {
      toast.error("Please write a comment");
      return;
    }

    try {
      setIsSubmitting(true);
      const response = await commentAPI.createComment(postId, {
        content: commentContent,
        isAnonymous,
      });
      setComments([response.data.comment, ...comments]);
      setCommentContent("");

      // Update post comment count
      if (post) {
        setPost({
          ...post,
          commentCount: (post.commentCount || 0) + 1,
        });
      }

      toast.success("Comment posted!");
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Failed to post comment");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeletePost = () => {
    router.push("/dashboard");
  };

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-lg text-muted-foreground">Loading...</div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-lg text-muted-foreground">Post not found</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background p-4 sm:p-6">
      <div className="mx-auto w-full max-w-2xl">
        {/* Back Button */}
        <button
          onClick={() => router.back()}
          className="mb-4 flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </button>

        {/* Post */}
        <div className="mb-6">
          <PostCard post={post} onDelete={handleDeletePost} />
        </div>

        {/* Comment Input */}
        <div className="mb-6 rounded-lg border border-border bg-card p-4 shadow-sm">
          <h3 className="mb-3 text-base font-semibold">Add a Comment</h3>
          
          <TextArea
            value={commentContent}
            onChange={(e) => setCommentContent(e.target.value)}
            placeholder="Share your thoughts..."
            rows={3}
            className="mb-3"
          />

          <div className="flex items-center justify-between">
            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={isAnonymous}
                onChange={(e) => setIsAnonymous(e.target.checked)}
                className="h-4 w-4 rounded border-border"
              />
              <span className="text-muted-foreground">Post anonymously</span>
            </label>

            <Button
              onClick={handleSubmitComment}
              disabled={isSubmitting || !commentContent.trim()}
              size="sm"
            >
              <Send className="mr-2 h-4 w-4" />
              {isSubmitting ? "Posting..." : "Comment"}
            </Button>
          </div>
        </div>

        {/* Comments List */}
        <div className="space-y-4">
          <h3 className="text-base font-semibold">
            Comments ({comments.length})
          </h3>

          {comments.length === 0 ? (
            <div className="rounded-lg border border-border bg-card p-8 text-center">
              <p className="text-sm text-muted-foreground">
                No comments yet. Be the first to comment!
              </p>
            </div>
          ) : (
            comments.map((comment) => (
              <CommentCard key={comment.id} comment={comment} />
            ))
          )}
        </div>
      </div>
    </div>
  );
}

function CommentCard({ comment }: { comment: Comment }) {
  return (
    <div className="rounded-lg border border-border bg-card p-4 shadow-sm">
      <div className="mb-3 flex items-start gap-3">
        {/* Avatar */}
        <div className="h-9 w-9 flex-shrink-0 overflow-hidden rounded-full bg-muted">
          {comment.user?.avatarUrl && !comment.isAnonymous ? (
            <img
              src={comment.user.avatarUrl}
              alt={comment.user.displayName}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-primary/10 text-sm font-bold text-primary">
              {comment.isAnonymous
                ? "A"
                : comment.user?.displayName?.[0]?.toUpperCase() || "U"}
            </div>
          )}
        </div>

        {/* User Info */}
        <div className="flex-1">
          <div className="mb-1 flex items-center gap-2">
            <span className="text-sm font-semibold">
              {comment.isAnonymous ? "Anonymous" : comment.user?.displayName}
            </span>
            {comment.isAnonymous && (
              <span className="rounded-full bg-purple-500/10 px-2 py-0.5 text-xs text-purple-500">
                Anonymous
              </span>
            )}
            <span className="text-xs text-muted-foreground">
              · {formatDistanceToNow(new Date(comment.createdAt))} ago
            </span>
          </div>

          {/* Comment Content */}
          <p className="whitespace-pre-wrap text-sm text-foreground">
            {comment.content}
          </p>
        </div>
      </div>
    </div>
  );
}

