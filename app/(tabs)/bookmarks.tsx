import { ScrollView, StyleSheet, View } from "react-native";
import { router } from "expo-router";

import { AuthGateCard } from "../../src/components/AuthGateCard";
import { Screen } from "../../src/components/ui/Screen";
import { AppText } from "../../src/components/ui/Text";
import { HeadlineRow } from "../../src/features/home/components/HeadlineRow";
import { useAppStore } from "../../src/store/useAppStore";
import { colors, spacing } from "../../src/theme";

export default function BookmarksRoute() {
  const user = useAppStore((state) => state.user);
  const bookmarks = useAppStore((state) => state.bookmarks);

  return (
    <Screen>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <AppText variant="title">Bookmarks</AppText>
          <AppText style={styles.copy} variant="body">
            Save important stories and return to them later.
          </AppText>
        </View>
        {!user ? (
          <AuthGateCard
            description="Bookmarks are available after sign in. Your saved stories stay on this device for now."
            title="Sign in for saved stories"
          />
        ) : null}
        {user && bookmarks.length === 0 ? (
          <View style={styles.empty}>
            <AppText variant="title">No bookmarks yet</AppText>
            <AppText style={styles.copy} variant="body">
              Tap the bookmark icon on Home or Article screens to save stories.
            </AppText>
          </View>
        ) : null}
        <View style={styles.stack}>
          {user
            ? bookmarks.map((story) => (
                <HeadlineRow
                  key={story.id}
                  onPress={() => router.push(`/article/${story.slug}`)}
                  story={story}
                />
              ))
            : null}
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
  empty: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderRadius: 24,
    borderWidth: 1,
    gap: spacing.sm,
    padding: spacing.xl,
  },
  stack: {
    gap: spacing.md,
  },
});
