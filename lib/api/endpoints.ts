import apiClient from "./client";

// ============================================
// AUTH ENDPOINTS
// ============================================
export const authAPI = {
  register: (data: {
    email: string;
    username: string;
    password: string;
    displayName: string;
  }) => apiClient.post("/auth/register", data),

  login: (data: { email: string; password: string }) =>
    apiClient.post("/auth/login", data),

  logout: () => apiClient.post("/auth/logout"),

  verifyEmail: (token: string) =>
    apiClient.post("/auth/verify-email", { token }),

  forgotPassword: (email: string) =>
    apiClient.post("/auth/forgot-password", { email }),

  resetPassword: (token: string, password: string) =>
    apiClient.post("/auth/reset-password", { token, password }),

  refreshToken: (refreshToken: string) =>
    apiClient.post("/auth/refresh", { refreshToken }),

  getMe: () => apiClient.get("/auth/me"),
};

// ============================================
// USER ENDPOINTS
// ============================================
export const userAPI = {
  getUserProfile: (username: string) => apiClient.get(`/users/${username}`),

  getUserPosts: (username: string, params?: { page?: number; limit?: number }) =>
    apiClient.get(`/users/${username}/posts`, { params }),

  updateProfile: (data: {
    displayName?: string;
    bio?: string;
    avatarUrl?: string;
    coverPhotoUrl?: string;
  }) => apiClient.put("/users/profile", data),

  updateProfileDetails: (data: {
    interests?: string[];
    location?: string;
    website?: string;
    socialLinks?: { twitter?: string; instagram?: string; linkedin?: string };
    pronouns?: string;
  }) => apiClient.put("/users/profile/details", data),

  uploadAvatar: (file: File) => {
    const formData = new FormData();
    formData.append("image", file);
    return apiClient.post("/users/profile/avatar", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
  },

  uploadCoverPhoto: (file: File) => {
    const formData = new FormData();
    formData.append("image", file);
    return apiClient.post("/users/profile/cover", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
  },
};

// ============================================
// MOOD ENDPOINTS
// ============================================
export const moodAPI = {
  createMoodEntry: (data: {
    mood: string;
    intensity: number;
    notes?: string;
    date?: string;
  }) => apiClient.post("/mood", data),

  getMoodEntries: (params?: { startDate?: string; endDate?: string }) =>
    apiClient.get("/mood", { params }),

  getMoodStats: (params?: { days?: number }) =>
    apiClient.get("/mood/stats", { params }),
};

// ============================================
// POST ENDPOINTS
// ============================================
export const postAPI = {
  getPosts: (params?: {
    page?: number;
    limit?: number;
    mood?: string;
    postType?: string;
  }) => apiClient.get("/posts", { params }),

  getPostById: (id: string) => apiClient.get(`/posts/${id}`),

  createPost: (data: {
    content: string;
    isAnonymous?: boolean;
    postType: string;
    triggerWarnings?: string[];
    mood?: string;
    isDraft?: boolean;
    scheduledFor?: string;
  }) => apiClient.post("/posts", data),

  updatePost: (
    id: string,
    data: Partial<{
      content: string;
      triggerWarnings: string[];
      postType: string;
      mood: string;
    }>,
  ) => apiClient.put(`/posts/${id}`, data),

  deletePost: (id: string, permanent?: boolean) =>
    apiClient.delete(`/posts/${id}`, { params: { permanent } }),

  uploadPostImages: (postId: string, files: File[]) => {
    const formData = new FormData();
    files.forEach((file) => formData.append("images", file));
    return apiClient.post(`/media/posts/${postId}/images`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
  },

  uploadPostAudio: (postId: string, file: File) => {
    const formData = new FormData();
    formData.append("audio", file);
    return apiClient.post(`/media/posts/${postId}/audio`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
  },
};

// ============================================
// COMMENT ENDPOINTS
// ============================================
export const commentAPI = {
  getComments: (postId: string, params?: { page?: number; limit?: number }) =>
    apiClient.get(`/comments/posts/${postId}/comments`, { params }),

  createComment: (
    postId: string,
    data: {
      content: string;
      isAnonymous?: boolean;
      parentId?: string;
    },
  ) => apiClient.post(`/comments/posts/${postId}/comments`, data),

  updateComment: (id: string, content: string) =>
    apiClient.put(`/comments/${id}`, { content }),

  deleteComment: (id: string) => apiClient.delete(`/comments/${id}`),
};

// ============================================
// REACTION ENDPOINTS
// ============================================
export const reactionAPI = {
  addReaction: (
    reactableType: "post" | "comment",
    reactableId: string,
    reactionType: string,
  ) =>
    apiClient.post(`/reactions/${reactableType}/${reactableId}`, {
      reactionType,
    }),

  removeReaction: (
    reactableType: "post" | "comment",
    reactableId: string,
    reactionType: string,
  ) =>
    apiClient.delete(
      `/reactions/${reactableType}/${reactableId}/${reactionType}`,
    ),

  getReactions: (reactableType: "post" | "comment", reactableId: string) =>
    apiClient.get(`/reactions/${reactableType}/${reactableId}`),
};

// ============================================
// HOPE WALL ENDPOINTS
// ============================================
export const hopeWallAPI = {
  getStories: (params?: { category?: string; page?: number; limit?: number }) =>
    apiClient.get("/hope-wall/stories", { params }),

  getStoryById: (id: string) => apiClient.get(`/hope-wall/stories/${id}`),

  createStory: (data: {
    title: string;
    content: string;
    category: string;
    isAnonymous?: boolean;
  }) => apiClient.post("/hope-wall/stories", data),

  addCheckIn: (id: string, checkInText: string) =>
    apiClient.post(`/hope-wall/stories/${id}/checkin`, { checkInText }),

  getQuotes: (params?: { category?: string }) =>
    apiClient.get("/hope-wall/quotes", { params }),

  createQuote: (data: { text: string; author?: string; category: string }) =>
    apiClient.post("/hope-wall/quotes", data),

  getCategories: () => apiClient.get("/hope-wall/categories"),
};

// ============================================
// MEDIA ENDPOINTS
// ============================================
export const mediaAPI = {
  uploadImages: (postId: string, files: File[]) => {
    const formData = new FormData();
    files.forEach((file) => formData.append("images", file));
    return apiClient.post(`/media/posts/${postId}/images`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
  },

  uploadAudio: (postId: string, file: File) => {
    const formData = new FormData();
    formData.append("audio", file);
    return apiClient.post(`/media/posts/${postId}/audio`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
  },

  getPostMedia: (postId: string) => apiClient.get(`/media/posts/${postId}`),

  deleteMedia: (postId: string, mediaId: string) =>
    apiClient.delete(`/media/posts/${postId}/${mediaId}`),
};
