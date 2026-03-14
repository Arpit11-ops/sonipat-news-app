import { Image, Pressable, StyleSheet, View } from "react-native";
import { ArrowUpRight } from "lucide-react-native";

import { AppText } from "../../../components/ui/Text";
import { colors, spacing } from "../../../theme";
import type { NewsStory } from "../../../types/wordpress";

type HeadlineRowProps = {
  story: NewsStory;
  onPress?: () => void;
};

export function HeadlineRow({ story, onPress }: HeadlineRowProps) {
  return (
    <Pressable onPress={onPress} style={styles.card}>
      <View style={styles.copy}>
        <AppText style={styles.category} variant="caption">
          {story.category}
        </AppText>
        <AppText style={styles.title} variant="title">
          {story.title}
        </AppText>
        <AppText style={styles.summary} numberOfLines={2} variant="body">
          {story.summary}
        </AppText>
        <View style={styles.metaRow}>
          <AppText style={styles.metaText} variant="caption">
            {story.publishedAt}
          </AppText>
          <AppText style={styles.metaDot} variant="caption">
            -
          </AppText>
          <AppText style={styles.metaText} variant="caption">
            {story.readTime}
          </AppText>
        </View>
      </View>
      <View style={styles.visual}>
        {story.image ? <Image source={{ uri: story.image }} style={styles.image} /> : null}
        <View style={styles.arrowBadge}>
          <ArrowUpRight color={colors.textPrimary} size={16} />
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderRadius: 24,
    borderWidth: 1,
    flexDirection: "row",
    gap: spacing.lg,
    padding: spacing.lg,
  },
  copy: {
    flex: 1,
    gap: spacing.sm,
  },
  category: {
    color: colors.accent,
    textTransform: "uppercase",
  },
  title: {
    fontSize: 21,
    lineHeight: 28,
  },
  summary: {
    color: colors.textSecondary,
  },
  metaRow: {
    alignItems: "center",
    flexDirection: "row",
    gap: spacing.sm,
  },
  metaText: {
    color: colors.textSecondary,
  },
  metaDot: {
    color: colors.accentMuted,
  },
  visual: {
    justifyContent: "space-between",
    width: 108,
  },
  image: {
    borderRadius: 18,
    height: 112,
    width: "100%",
  },
  arrowBadge: {
    alignItems: "center",
    alignSelf: "flex-end",
    backgroundColor: "#f1e7d6",
    borderRadius: 999,
    height: 32,
    justifyContent: "center",
    marginTop: spacing.sm,
    width: 32,
  },
});
