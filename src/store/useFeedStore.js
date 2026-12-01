import { create } from "zustand";
import { getCurrentUser } from "../services/authService";
import initialPosts from "../data/posts.json";


// Central store for shared application state.
export const useFeedStore = create((set, get) => ({
  currentUser: getCurrentUser(),

  // Use local JSON as the starting data for shared posts.
  posts: initialPosts,

  // Create a post using the latest shared state.
  addPost: (content) => {
    set((state) => {
      const trimmedContent = content.trim();
      const user = state.currentUser;

      if (!user || !trimmedContent) {
        return state;
      }


      const newPost = {
        id: Math.max(0, ...state.posts.map((post) => post.id)) + 1,
        userId: user.id,
        content: trimmedContent,
        upvotes: 0,
        createdAt: new Date().toISOString(),
      };

      // Replace the array without changing existing posts.
      return {
        posts: [...state.posts, newPost],
      };
    });
  },

  // Only allow voting on another user's post.
  upvotePost: (postId) => {
    const { currentUser, posts } = get();
    const selectedPost = posts.find((post) => post.id === postId);

    if (
      !currentUser ||
      !selectedPost ||
      selectedPost.userId === currentUser.id
    ) {
      return false;
    }

    set((state) => ({
      posts: state.posts.map((post) =>
        post.id === postId
          ? { ...post, upvotes: post.upvotes + 1 }
          : post
      ),
    }));

    return true;
  },

}));