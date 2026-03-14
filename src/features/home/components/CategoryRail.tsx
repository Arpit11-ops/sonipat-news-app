import { ScrollView, StyleSheet, View } from "react-native";

import { Chip } from "../../../components/ui/Chip";
import { spacing } from "../../../theme";

type CategoryRailProps = {
  categories: string[];
  selected: string;
  onSelect: (category: string) => void;
};

export function CategoryRail({
  categories,
  selected,
  onSelect,
}: CategoryRailProps) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false}>
      <View style={styles.row}>
        {categories.map((category) => (
          <Chip
            key={category}
            active={category === selected}
            label={category}
            onPress={() => onSelect(category)}
          />
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    gap: spacing.sm,
  },
});
