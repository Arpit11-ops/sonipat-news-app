import { ScrollView, StyleSheet, View } from "react-native";
import { Siren } from "lucide-react-native";

import { colors, spacing } from "../../../theme";
import { AppText } from "../../../components/ui/Text";

type BreakingNewsStripProps = {
  items: string[];
};

export function BreakingNewsStrip({ items }: BreakingNewsStripProps) {
  return (
    <View style={styles.container}>
      <View style={styles.label}>
        <Siren color={colors.surface} size={14} />
        <AppText style={styles.labelText} variant="caption">
          Breaking
        </AppText>
      </View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <View style={styles.items}>
          {items.map((item) => (
            <View key={item} style={styles.item}>
              <AppText style={styles.itemText} numberOfLines={1} variant="caption">
                {item}
              </AppText>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#15100d",
    borderRadius: 18,
    flexDirection: "row",
    gap: spacing.md,
    padding: spacing.md,
  },
  label: {
    alignItems: "center",
    backgroundColor: colors.accent,
    borderRadius: 12,
    flexDirection: "row",
    gap: spacing.xs,
    paddingHorizontal: spacing.md,
  },
  labelText: {
    color: colors.surface,
    textTransform: "uppercase",
  },
  items: {
    alignItems: "center",
    flexDirection: "row",
    gap: spacing.sm,
  },
  item: {
    backgroundColor: "#2a211c",
    borderRadius: 12,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  itemText: {
    color: "#efe7db",
  },
});
