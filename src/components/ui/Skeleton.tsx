import { StyleSheet, View, type DimensionValue } from "react-native";

import { colors } from "../../theme";

type SkeletonProps = {
  height: number;
  width?: DimensionValue;
};

export function Skeleton({ height, width = "100%" }: SkeletonProps) {
  return <View style={[styles.block, { height, width }]} />;
}

const styles = StyleSheet.create({
  block: {
    backgroundColor: colors.placeholder,
    borderRadius: 16,
  },
});
