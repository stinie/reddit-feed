import { create } from "zustand";
import { getCurrentUser } from "../services/authService";
import initialPosts from "../data/posts.json";


// Central store for shared application state.
export const useFeedStore = create(() => ({
  currentUser: getCurrentUser(),

  // Use local JSON as the starting data for shared posts.
  posts: initialPosts,
}));