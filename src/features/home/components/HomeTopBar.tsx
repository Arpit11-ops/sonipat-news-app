import { StyleSheet, View } from "react-native";
import { Bell, Search } from "lucide-react-native";

import { IconButton } from "../../../components/ui/IconButton";
import { AppText } from "../../../components/ui/Text";
import { colors, spacing } from "../../../theme";

export function HomeTopBar() {
  return (
    <View style={styles.row}>
      <View>
        <AppText style={styles.label} variant="caption">
          Sonipat News
        </AppText>
        <AppText style={styles.title} variant="title">
          Today's Brief
        </AppText>
      </View>
      <View style={styles.actions}>
        <IconButton icon={Search} />
        <IconButton icon={Bell} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  label: {
    color: colors.accent,
    letterSpacing: 1,
    marginBottom: spacing.xs,
    textTransform: "uppercase",
  },
  title: {
    fontSize: 28,
    lineHeight: 32,
  },
  actions: {
    flexDirection: "row",
    gap: spacing.sm,
  },
});
