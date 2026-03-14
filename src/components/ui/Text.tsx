import type { PropsWithChildren } from "react";
import { StyleSheet, Text, type TextProps } from "react-native";

import { colors, typography } from "../../theme";

type AppTextVariant = keyof typeof typography;

type AppTextProps = PropsWithChildren<
  TextProps & {
    variant?: AppTextVariant;
  }
>;

export function AppText({
  children,
  style,
  variant = "body",
  ...props
}: AppTextProps) {
  return (
    <Text style={[styles.base, styles[variant], style]} {...props}>
      {children}
    </Text>
  );
}

const styles = StyleSheet.create({
  base: {
    color: colors.textPrimary,
  },
  headline: typography.headline,
  title: typography.title,
  body: typography.body,
  caption: typography.caption,
});
