import { useMemo, useState } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { router } from "expo-router";

import { Screen } from "../../src/components/ui/Screen";
import { Skeleton } from "../../src/components/ui/Skeleton";
import { AppText } from "../../src/components/ui/Text";
import { BreakingNewsStrip } from "../../src/features/home/components/BreakingNewsStrip";
import { CategoryRail } from "../../src/features/home/components/CategoryRail";
import { HeadlineRow } from "../../src/features/home/components/HeadlineRow";
import { HeroStoryCard } from "../../src/features/home/components/HeroStoryCard";
import { HomeTopBar } from "../../src/features/home/components/HomeTopBar";
import { useHomeFeed } from "../../src/features/home/hooks/useHomeFeed";
import { useAppStore } from "../../src/store/useAppStore";
import { colors, spacing } from "../../src/theme";

export default function HomeRoute() {
  const { data, isLoading, error } = useHomeFeed();
  const user = useAppStore((state) => state.user);
  const toggleStoryBookmark = useAppStore((state) => state.toggleStoryBookmark);
  const requireAuth = useAppStore((state) => state.requireAuth);
  const isStoryBookmarked = useAppStore((state) => state.isStoryBookmarked);
  const categories = data?.categories ?? [];
  const stories = data?.stories ?? [];
  const leadStory = stories[0];
  const topStories = stories.slice(1);
  const categoryLabels = useMemo(
    () => ["Top", ...categories.map((category) => category.name)],
    [categories],
  );
  const [selectedCategory, setSelectedCategory] = useState("Top");
  const breakingItems = stories.slice(0, 3).map((story) => story.title);

  const visibleStories = useMemo(() => {
    if (selectedCategory === "Top") {
      return topStories;
    }

    return topStories.filter((story) => story.category === selectedCategory);
  }, [selectedCategory, topStories]);

  return (
    <Screen>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <HomeTopBar />
        {breakingItems.length > 0 ? (
          <BreakingNewsStrip items={breakingItems} />
        ) : null}
        {isLoading ? (
          <View style={styles.loadingBlock}>
            <Skeleton height={420} />
            <Skeleton height={140} />
            <Skeleton height={140} />
          </View>
        ) : null}
        {error ? (
          <View style={styles.errorCard}>
            <AppText variant="title">Could not load news</AppText>
            <AppText style={styles.sectionMeta} variant="body">
              Check your connection and reload the Expo app.
            </AppText>
          </View>
        ) : null}
        {leadStory ? (
          <HeroStoryCard
            bookmarked={isStoryBookmarked(leadStory.id)}
            onBookmark={() => {
              if (!user) {
                requireAuth("Sign in before saving stories to bookmarks.");
                router.push("/(tabs)/profile");
                return;
              }
              toggleStoryBookmark(leadStory);
            }}
            onPress={() => router.push(`/article/${leadStory.slug}`)}
            story={leadStory}
          />
        ) : null}
        <View style={styles.sectionHeader}>
          <AppText variant="title">Coverage</AppText>
          <AppText style={styles.sectionMeta} variant="caption">
            Live from WordPress
          </AppText>
        </View>
        <CategoryRail
          categories={categoryLabels}
          onSelect={setSelectedCategory}
          selected={selectedCategory}
        />
        <View style={styles.storyStack}>
          {visibleStories.map((story) => (
            <HeadlineRow
              key={story.id}
              onPress={() => router.push(`/article/${story.slug}`)}
              story={story}
            />
          ))}
        </View>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    gap: spacing.xl,
    paddingBottom: spacing.xxl,
  },
  sectionHeader: {
    gap: spacing.xs,
  },
  sectionMeta: {
    color: colors.textSecondary,
  },
  loadingBlock: {
    gap: spacing.md,
  },
  errorCard: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderRadius: 24,
    borderWidth: 1,
    gap: spacing.sm,
    padding: spacing.xl,
  },
  storyStack: {
    gap: spacing.md,
  },
});
