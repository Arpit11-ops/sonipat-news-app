import { Pressable, StyleSheet } from "react-native";

import { colors, spacing } from "../../theme";
import { AppText } from "./Text";

type ChipProps = {
  label: string;
  active?: boolean;
  onPress?: () => void;
};

export function Chip({ label, active = false, onPress }: ChipProps) {
  return (
    <Pressable
      onPress={onPress}
      style={[styles.base, active ? styles.active : styles.inactive]}
    >
      <AppText style={active ? styles.activeText : styles.inactiveText} variant="caption">
        {label}
      </AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: 999,
    borderWidth: 1,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
  },
  active: {
    backgroundColor: colors.accent,
    borderColor: colors.accent,
  },
  inactive: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
  },
  activeText: {
    color: colors.surface,
  },
  inactiveText: {
    color: colors.textSecondary,
  },
});
