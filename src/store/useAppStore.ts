import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import type { AppUser } from "../types/app";
import type { NewsStory } from "../types/wordpress";
import { isBookmarked, toggleBookmark } from "./bookmarks";
import { signOut as firebaseSignOut } from "../lib/firebase/auth";
import { auth } from "../lib/firebase/config";
import { syncBookmarksToFirestore, syncPreferencesToFirestore } from "../lib/firebase/firestore";

type AppState = {
  user: AppUser | null;
  bookmarks: NewsStory[];
  alertCategories: string[];
  authPromptMessage: string | null;
  isLoading: boolean;
  setUser: (user: AppUser | null) => void;
  signOut: () => Promise<void>;
  toggleStoryBookmark: (story: NewsStory) => Promise<boolean>;
  setAlertCategories: (categories: string[]) => Promise<void>;
  setBookmarks: (bookmarks: NewsStory[]) => void;
  requireAuth: (message: string) => void;
  clearAuthPrompt: () => void;
  isStoryBookmarked: (storyId: string) => boolean;
  setLoading: (loading: boolean) => void;
};

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      user: null,
      bookmarks: [],
      alertCategories: [],
      authPromptMessage: null,
      isLoading: false,
      setUser: (user) =>
        set({
          user,
          authPromptMessage: null,
        }),
      signOut: async () => {
        try {
          await firebaseSignOut();
          set({
            user: null,
            bookmarks: [],
            alertCategories: [],
            authPromptMessage: null,
          });
        } catch (error) {
          console.error("Sign out failed:", error);
        }
      },
      toggleStoryBookmark: async (story) => {
        const currentBookmarks = get().bookmarks;
        const nextBookmarks = toggleBookmark(currentBookmarks, story);
        const bookmarked = nextBookmarks.some((item) => item.id === story.id);
        set({ bookmarks: nextBookmarks });

        const userId = auth.currentUser?.uid;
        if (userId) {
          try {
            await syncBookmarksToFirestore(userId, nextBookmarks);
          } catch (error) {
            console.error("Failed to sync bookmarks to Firestore:", error);
          }
        }
        return bookmarked;
      },
      setAlertCategories: async (categories) => {
        set({ alertCategories: categories });
        const userId = auth.currentUser?.uid;
        if (userId) {
          try {
            await syncPreferencesToFirestore(userId, categories);
          } catch (error) {
            console.error("Failed to sync preferences to Firestore:", error);
          }
        }
      },
      setBookmarks: (bookmarks) => set({ bookmarks }),
      requireAuth: (message) => set({ authPromptMessage: message }),
      clearAuthPrompt: () => set({ authPromptMessage: null }),
      isStoryBookmarked: (storyId) => isBookmarked(get().bookmarks, storyId),
      setLoading: (loading) => set({ isLoading: loading }),
    }),
    {
      name: "sonipat-news-app-store",
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        user: state.user,
        bookmarks: state.bookmarks,
        alertCategories: state.alertCategories,
      }),
    },
  ),
);
