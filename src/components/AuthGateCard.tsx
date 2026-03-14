import { Pressable, StyleSheet, View } from "react-native";
import { LockKeyhole } from "lucide-react-native";
import { router } from "expo-router";

import { AppText } from "./ui/Text";
import { colors, spacing } from "../theme";

type AuthGateCardProps = {
  title: string;
  description: string;
};

export function AuthGateCard({ title, description }: AuthGateCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.iconWrap}>
        <LockKeyhole color={colors.surface} size={18} />
      </View>
      <AppText variant="title">{title}</AppText>
      <AppText style={styles.description} variant="body">
        {description}
      </AppText>
      <Pressable onPress={() => router.push("/(tabs)/profile")} style={styles.button}>
        <AppText style={styles.buttonText} variant="caption">
          Sign In To Continue
        </AppText>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderRadius: 24,
    borderWidth: 1,
    gap: spacing.md,
    padding: spacing.xl,
  },
  iconWrap: {
    alignItems: "center",
    backgroundColor: colors.accent,
    borderRadius: 999,
    height: 44,
    justifyContent: "center",
    width: 44,
  },
  description: {
    color: colors.textSecondary,
  },
  button: {
    alignItems: "center",
    backgroundColor: colors.textPrimary,
    borderRadius: 999,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  buttonText: {
    color: colors.surface,
    textTransform: "uppercase",
  },
});
