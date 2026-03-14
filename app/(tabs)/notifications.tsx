import { useMemo } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { router } from "expo-router";

import { AuthGateCard } from "../../src/components/AuthGateCard";
import { Screen } from "../../src/components/ui/Screen";
import { AppText } from "../../src/components/ui/Text";
import { CategoryRail } from "../../src/features/home/components/CategoryRail";
import { HeadlineRow } from "../../src/features/home/components/HeadlineRow";
import { useHomeFeed } from "../../src/features/home/hooks/useHomeFeed";
import { useAppStore } from "../../src/store/useAppStore";
import { colors, spacing } from "../../src/theme";

export default function NotificationsRoute() {
  const user = useAppStore((state) => state.user);
  const alertCategories = useAppStore((state) => state.alertCategories);
  const setAlertCategories = useAppStore((state) => state.setAlertCategories);
  const { data } = useHomeFeed();
  const categories = useMemo(
    () => (data?.categories ?? []).map((category) => category.name),
    [data?.categories],
  );
  const inboxStories = useMemo(() => {
    const stories = data?.stories ?? [];
    if (alertCategories.length === 0) {
      return stories.slice(0, 4);
    }
    return stories.filter((story) => alertCategories.includes(story.category)).slice(0, 4);
  }, [alertCategories, data?.stories]);

  const selectedValue = alertCategories[0] ?? "";

  return (
    <Screen>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <AppText variant="title">Notifications</AppText>
          <AppText style={styles.copy} variant="body">
            Pick categories you want alerts for and preview the latest headlines.
          </AppText>
        </View>
        {!user ? (
          <AuthGateCard
            description="Sign in to manage alert preferences. Guest readers can still browse all stories."
            title="Sign in for alerts"
          />
        ) : (
          <View style={styles.section}>
            <AppText variant="title">Alert Categories</AppText>
            <CategoryRail
              categories={categories}
              onSelect={(category) => {
                if (alertCategories.includes(category)) {
                  setAlertCategories(alertCategories.filter((item) => item !== category));
                } else {
                  setAlertCategories([...alertCategories, category]);
                }
              }}
              selected={selectedValue}
            />
            <AppText style={styles.copy} variant="caption">
              Tap categories to build your alert mix. Multiple selections are saved.
            </AppText>
          </View>
        )}
        <View style={styles.stack}>
          {inboxStories.map((story) => (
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
    gap: spacing.lg,
    paddingBottom: spacing.xxl,
  },
  header: {
    gap: spacing.xs,
  },
  copy: {
    color: colors.textSecondary,
  },
  section: {
    gap: spacing.md,
  },
  stack: {
    gap: spacing.md,
  },
});
