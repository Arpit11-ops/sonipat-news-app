import { StyleSheet, TextInput, View } from "react-native";
import { Search } from "lucide-react-native";

import { colors, spacing } from "../../../theme";

type SearchInputProps = {
  value: string;
  onChangeText: (value: string) => void;
};

export function SearchInput({ value, onChangeText }: SearchInputProps) {
  return (
    <View style={styles.container}>
      <Search color={colors.textSecondary} size={18} />
      <TextInput
        onChangeText={onChangeText}
        placeholder="Search news, topics, categories"
        placeholderTextColor={colors.textSecondary}
        style={styles.input}
        value={value}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderRadius: 18,
    borderWidth: 1,
    flexDirection: "row",
    gap: spacing.sm,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  input: {
    color: colors.textPrimary,
    flex: 1,
    fontSize: 16,
  },
});
