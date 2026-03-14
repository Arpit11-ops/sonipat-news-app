import { ScrollView, StyleSheet, useWindowDimensions, View } from "react-native";
import { useLocalSearchParams } from "expo-router";
import RenderHtml from "react-native-render-html";
import { Bookmark, Share2 } from "lucide-react-native";

import { IconButton } from "../../src/components/ui/IconButton";
import { Screen } from "../../src/components/ui/Screen";
import { Skeleton } from "../../src/components/ui/Skeleton";
import { AppText } from "../../src/components/ui/Text";
import { useArticle } from "../../src/features/article/hooks/useArticle";
import { shareArticle } from "../../src/features/article/utils/shareArticle";
import { useAppStore } from "../../src/store/useAppStore";
import { colors, spacing } from "../../src/theme";

export default function ArticleRoute() {
  const { slug } = useLocalSearchParams<{ slug: string }>();
  const { width } = useWindowDimensions();
  const { data, isLoading, error } = useArticle(slug ?? "");
  const user = useAppStore((state) => state.user);
  const toggleStoryBookmark = useAppStore((state) => state.toggleStoryBookmark);
  const requireAuth = useAppStore((state) => state.requireAuth);
  const isStoryBookmarked = useAppStore((state) => state.isStoryBookmarked);

  return (
    <Screen>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {isLoading ? (
          <View style={styles.loadingBlock}>
            <Skeleton height={240} />
            <Skeleton height={40} width="70%" />
            <Skeleton height={20} width="45%" />
            <Skeleton height={180} />
          </View>
        ) : null}
        {error ? (
          <View style={styles.errorCard}>
            <AppText variant="title">Article unavailable</AppText>
            <AppText style={styles.metaText} variant="body">
              The story could not be loaded right now.
            </AppText>
          </View>
        ) : null}
        {data ? (
          <>
            <View style={styles.heroCard}>
              <AppText style={styles.categoryText} variant="caption">
                {data.category}
              </AppText>
              <AppText style={styles.title} variant="headline">
                {data.title}
              </AppText>
              <View style={styles.metaRow}>
                <AppText style={styles.metaText} variant="caption">
                  {data.publishedAt}
                </AppText>
                <AppText style={styles.metaText} variant="caption">
                  -
                </AppText>
                <AppText style={styles.metaText} variant="caption">
                  {data.readTime}
                </AppText>
              </View>
              <View style={styles.actionRow}>
                <IconButton
                  accessibilityLabel="Bookmark article"
                  active={isStoryBookmarked(data.id)}
                  icon={Bookmark}
                  onPress={() => {
                    if (!user) {
                      requireAuth("Sign in before saving stories to bookmarks.");
                      return;
                    }
                    toggleStoryBookmark(data);
                  }}
                />
                <IconButton
                  accessibilityLabel="Share article"
                  icon={Share2}
                  onPress={() => {
                    void shareArticle(data);
                  }}
                />
              </View>
            </View>

            <View style={styles.bodyCard}>
              <RenderHtml
                contentWidth={width - spacing.xl * 2}
                source={{ html: data.contentHtml }}
                baseStyle={styles.bodyBase}
              />
            </View>
          </>
        ) : null}
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    gap: spacing.lg,
    paddingBottom: spacing.xxl,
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
  heroCard: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderRadius: 28,
    borderWidth: 1,
    gap: spacing.md,
    padding: spacing.xl,
  },
  categoryText: {
    color: colors.accent,
    textTransform: "uppercase",
  },
  title: {
    fontSize: 30,
    lineHeight: 38,
  },
  metaRow: {
    flexDirection: "row",
    gap: spacing.sm,
  },
  metaText: {
    color: colors.textSecondary,
  },
  actionRow: {
    flexDirection: "row",
    gap: spacing.sm,
  },
  bodyCard: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderRadius: 28,
    borderWidth: 1,
    padding: spacing.xl,
  },
  bodyBase: {
    color: colors.textPrimary,
    fontSize: 17,
    lineHeight: 28,
  },
});
