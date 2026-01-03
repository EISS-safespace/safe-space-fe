// ============================================
// USER TYPES
// ============================================
export interface User {
  id: string;
  email: string;
  username: string;
  displayName: string;
  avatarUrl?: string;
  coverPhotoUrl?: string;
  bio?: string;
  isVerified: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface UserProfile {
  userId: string;
  bio?: string;
  location?: string;
  website?: string;
  birthDate?: string;
  pronouns?: string;
}

// ============================================
// POST TYPES
// ============================================
export type PostType = "vent" | "success" | "question" | "general";

export interface Post {
  id: string;
  userId: string;
  content: string;
  isAnonymous: boolean;
  postType: PostType;
  triggerWarnings: string[];
  mood?: string;
  imageUrls?: string[];
  audioUrl?: string;
  isDraft: boolean;
  scheduledFor?: string;
  isEdited: boolean;
  editedAt?: string;
  deletedAt?: string;
  viewCount: number;
  createdAt: string;
  updatedAt: string;
  user?: User;
  media?: PostMedia[];
  reactions?: ReactionCount;
  commentCount?: number;
  reactionCount?: number;
  hasUserReacted?: boolean;
}

export interface PostMedia {
  id: string;
  postId: string;
  mediaType: "image" | "audio" | "video";
  originalUrl: string;
  thumbnailUrl?: string;
  fileName: string;
  fileSize: number;
  mimeType: string;
  width?: number;
  height?: number;
  duration?: number;
  altText?: string;
  uploadedAt: string;
}

// ============================================
// COMMENT TYPES
// ============================================
export interface Comment {
  id: string;
  postId: string;
  userId: string;
  content: string;
  isAnonymous: boolean;
  parentId?: string;
  isEdited: boolean;
  editedAt?: string;
  deletedAt?: string;
  createdAt: string;
  updatedAt: string;
  user?: User;
  replies?: Comment[];
  reactions?: ReactionCount;
}

// ============================================
// REACTION TYPES
// ============================================
export type ReactionType = "ME_TOO" | "HEART" | "HUG" | "CELEBRATE" | "SUPPORT";

export interface Reaction {
  id: string;
  userId: string;
  reactableType: "post" | "comment";
  reactableId: string;
  reactionType: ReactionType;
  createdAt: string;
}

export interface ReactionCount {
  ME_TOO?: number;
  HEART?: number;
  HUG?: number;
  CELEBRATE?: number;
  SUPPORT?: number;
  total: number;
}

// ============================================
// HOPE WALL TYPES
// ============================================
export type StoryCategory =
  | "anxiety"
  | "depression"
  | "ptsd"
  | "eating_disorder"
  | "addiction"
  | "grief"
  | "trauma"
  | "self_harm"
  | "bipolar"
  | "ocd"
  | "general";

export type StoryStatus = "PENDING" | "APPROVED" | "REJECTED";

export interface HopeStory {
  id: string;
  userId: string;
  title: string;
  content: string;
  category: StoryCategory;
  status: StoryStatus;
  isAnonymous: boolean;
  checkIns: string[];
  viewCount: number;
  createdAt: string;
  updatedAt: string;
  user?: User;
}

export interface Quote {
  id: string;
  text: string;
  author?: string;
  category: string;
  isFeatured: boolean;
  submittedBy?: string;
  createdAt: string;
}

// ============================================
// MOOD TYPES
// ============================================
export interface MoodEntry {
  id: string;
  userId: string;
  mood: string;
  intensity: number;
  notes?: string;
  activities?: string[];
  createdAt: string;
}
