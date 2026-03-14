import { Pressable, StyleSheet } from "react-native";
import type { LucideIcon } from "lucide-react-native";

import { colors } from "../../theme";

type IconButtonProps = {
  icon: LucideIcon;
  onPress?: () => void;
  active?: boolean;
  accessibilityLabel?: string;
};

export function IconButton({
  icon: Icon,
  onPress,
  active = false,
  accessibilityLabel,
}: IconButtonProps) {
  return (
    <Pressable
      accessibilityLabel={accessibilityLabel}
      onPress={onPress}
      style={[styles.button, active ? styles.activeButton : null]}
    >
      <Icon color={active ? colors.surface : colors.textPrimary} size={18} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    alignItems: "center",
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderRadius: 999,
    borderWidth: 1,
    height: 40,
    justifyContent: "center",
    width: 40,
  },
  activeButton: {
    backgroundColor: colors.accent,
    borderColor: colors.accent,
  },
});
