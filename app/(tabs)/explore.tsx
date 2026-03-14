import { useMemo, useState } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { router } from "expo-router";

import { Screen } from "../../src/components/ui/Screen";
import { Skeleton } from "../../src/components/ui/Skeleton";
import { AppText } from "../../src/components/ui/Text";
import { CategoryRail } from "../../src/features/home/components/CategoryRail";
import { HeadlineRow } from "../../src/features/home/components/HeadlineRow";
import { useHomeFeed } from "../../src/features/home/hooks/useHomeFeed";
import { SearchInput } from "../../src/features/search/components/SearchInput";
import { useSearch } from "../../src/features/search/hooks/useSearch";
import { colors, spacing } from "../../src/theme";

export default function ExploreRoute() {
  const [query, setQuery] = useState("");
  const { data: feed } = useHomeFeed();
  const { data: searchResults, isLoading } = useSearch(query);
  const categoryLabels = useMemo(
    () => (feed?.categories ?? []).map((category) => category.name),
    [feed?.categories],
  );
  const [selectedCategory, setSelectedCategory] = useState("");
  const visibleStories = useMemo(() => {
    if (query.trim().length > 1) {
      return searchResults ?? [];
    }

    const stories = feed?.stories ?? [];
    if (!selectedCategory) {
      return stories;
    }

    return stories.filter((story) => story.category === selectedCategory);
  }, [feed?.stories, query, searchResults, selectedCategory]);

  return (
    <Screen>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <AppText variant="title">Explore</AppText>
          <AppText style={styles.copy} variant="body">
            Search across WordPress stories or browse by category.
          </AppText>
        </View>
        <SearchInput onChangeText={setQuery} value={query} />
        {query.trim().length <= 1 ? (
          <CategoryRail
            categories={categoryLabels}
            onSelect={setSelectedCategory}
            selected={selectedCategory}
          />
        ) : null}
        {isLoading ? (
          <View style={styles.stack}>
            <Skeleton height={132} />
            <Skeleton height={132} />
          </View>
        ) : null}
        <View style={styles.stack}>
          {visibleStories.map((story) => (
            <HeadlineRow
              key={story.id}
              onPress={() => router.push(`/article/${story.slug}`)}
              story={story}
            />
          ))}
          {!isLoading && visibleStories.length === 0 ? (
            <View style={styles.empty}>
              <AppText variant="title">No stories found</AppText>
              <AppText style={styles.copy} variant="body">
                Try a different keyword or category.
              </AppText>
            </View>
          ) : null}
        </View>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    gap: spacing.lg,
    paddingBottom: spacing.xxl,
  },
  header: {
    gap: spacing.xs,
  },
  copy: {
    color: colors.textSecondary,
  },
  stack: {
    gap: spacing.md,
  },
  empty: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderRadius: 24,
    borderWidth: 1,
    gap: spacing.sm,
    padding: spacing.xl,
  },
});
