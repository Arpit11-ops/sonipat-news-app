import { ImageBackground, Pressable, StyleSheet, View } from "react-native";
import { ArrowUpRight, Bookmark, Clock3 } from "lucide-react-native";

import { IconButton } from "../../../components/ui/IconButton";
import { AppText } from "../../../components/ui/Text";
import { colors, spacing } from "../../../theme";
import type { NewsStory } from "../../../types/wordpress";

type HeroStoryCardProps = {
  story: NewsStory;
  onPress?: () => void;
  onBookmark?: () => void;
  bookmarked?: boolean;
};

export function HeroStoryCard({
  story,
  onPress,
  onBookmark,
  bookmarked = false,
}: HeroStoryCardProps) {
  return (
    <Pressable
      accessibilityLabel="Open lead story"
      onPress={onPress}
      style={styles.wrapper}
    >
      <ImageBackground
        imageStyle={styles.imageInner}
        source={{ uri: story.image ?? undefined }}
        style={styles.image}
      >
        <View style={styles.overlay}>
          <View style={styles.topRow}>
            <View style={styles.categoryPill}>
              <AppText style={styles.categoryText} variant="caption">
                {story.category}
              </AppText>
            </View>
            <IconButton
              accessibilityLabel="Bookmark lead story"
              active={bookmarked}
              icon={Bookmark}
              onPress={onBookmark}
            />
          </View>

          <View style={styles.content}>
            <View style={styles.kickerRow}>
              <Clock3 color={colors.surface} size={14} />
              <AppText style={styles.kickerText} variant="caption">
                {story.publishedAt}
              </AppText>
              <AppText style={styles.kickerDot} variant="caption">
                -
              </AppText>
              <AppText style={styles.kickerText} variant="caption">
                {story.readTime}
              </AppText>
            </View>
            <AppText style={styles.title} variant="headline">
              {story.title}
            </AppText>
            <AppText style={styles.summary} variant="body">
              {story.summary}
            </AppText>
            <View style={styles.footer}>
              <AppText style={styles.footerLabel} variant="caption">
                Full Coverage
              </AppText>
              <ArrowUpRight color={colors.surface} size={18} />
            </View>
          </View>
        </View>
      </ImageBackground>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    borderRadius: 28,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 16 },
    shadowOpacity: 0.18,
    shadowRadius: 24,
    elevation: 8,
  },
  image: {
    minHeight: 430,
    justifyContent: "flex-end",
  },
  imageInner: {
    borderRadius: 28,
  },
  overlay: {
    flex: 1,
    justifyContent: "space-between",
    padding: spacing.xl,
    backgroundColor: "rgba(16, 11, 8, 0.38)",
  },
  topRow: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  categoryPill: {
    backgroundColor: "rgba(255, 253, 248, 0.16)",
    borderColor: "rgba(255, 253, 248, 0.28)",
    borderRadius: 999,
    borderWidth: 1,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
  },
  categoryText: {
    color: colors.surface,
  },
  content: {
    gap: spacing.md,
  },
  kickerRow: {
    alignItems: "center",
    flexDirection: "row",
    gap: spacing.sm,
  },
  kickerText: {
    color: "rgba(255,253,248,0.82)",
  },
  kickerDot: {
    color: "rgba(255,253,248,0.52)",
  },
  title: {
    color: colors.surface,
    fontSize: 34,
    lineHeight: 42,
  },
  summary: {
    color: "rgba(255,253,248,0.84)",
    fontSize: 15,
    lineHeight: 22,
    maxWidth: "90%",
  },
  footer: {
    alignItems: "center",
    flexDirection: "row",
    gap: spacing.sm,
  },
  footerLabel: {
    color: colors.surface,
    letterSpacing: 0.4,
    textTransform: "uppercase",
  },
});
