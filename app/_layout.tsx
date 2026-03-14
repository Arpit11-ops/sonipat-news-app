import { useEffect, useState } from "react";
import { Stack } from "expo-router";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

import { initializeFirebase } from "../src/lib/firebase/bootstrap";
import { subscribeToAuthChanges } from "../src/lib/firebase/auth";
import { useAppStore } from "../src/store/useAppStore";
import { getBookmarksFromFirestore, getPreferencesFromFirestore } from "../src/lib/firebase/firestore";
import { registerForPushNotificationsAsync } from "../src/lib/firebase/notifications";

// Define QueryClient centrally to avoid instance mismatches
const rootQueryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      staleTime: 60_000,
    },
  },
});

initializeFirebase();

function AppInner() {
  const setUser = useAppStore((state) => state.setUser);
  const setBookmarks = useAppStore((state) => state.setBookmarks);
  const setAlertCategories = useAppStore((state) => state.setAlertCategories);
  const setLoading = useAppStore((state) => state.setLoading);

  useEffect(() => {
    console.log("AppInner: Subscribing to auth changes...");
    const unsubscribe = subscribeToAuthChanges(async (firebaseUser) => {
      setLoading(true);
      if (firebaseUser) {
        console.log("AppInner: User signed in:", firebaseUser.email);
        const appUser = {
          name: firebaseUser.displayName || firebaseUser.email?.split("@")[0] || "User",
          email: firebaseUser.email || "",
        };
        setUser(appUser);

        try {
          const [bookmarks, preferences] = await Promise.all([
            getBookmarksFromFirestore(firebaseUser.uid),
            getPreferencesFromFirestore(firebaseUser.uid),
          ]);
          setBookmarks(bookmarks || []);
          setAlertCategories(preferences || []);
          void registerForPushNotificationsAsync(firebaseUser.uid);
        } catch (error) {
          console.error("AppInner: Error syncing Firestore data:", error);
        }
      } else {
        console.log("AppInner: User signed out");
        setUser(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, [setUser, setBookmarks, setAlertCategories, setLoading]);

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="(tabs)" />
      <Stack.Screen
        name="article/[slug]"
        options={{ presentation: "card" }}
      />
    </Stack>
  );
}

export default function RootLayout() {
  console.log("RootLayout: Rendering absolute root...");

  return (
    <QueryClientProvider client={rootQueryClient}>
      <GestureHandlerRootView style={{ flex: 1 }}>
        <SafeAreaProvider>
          <AppInner />
        </SafeAreaProvider>
      </GestureHandlerRootView>
    </QueryClientProvider>
  );
}
