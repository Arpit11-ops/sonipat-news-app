import { StyleSheet, Text, View } from "react-native";

type PlaceholderScreenProps = {
  title: string;
  description: string;
};

export function PlaceholderScreen({
  title,
  description,
}: PlaceholderScreenProps) {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.description}>{description}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5efe3",
    justifyContent: "center",
    padding: 24,
  },
  card: {
    borderRadius: 24,
    backgroundColor: "#fffdf8",
    padding: 24,
    shadowColor: "#21150b",
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.08,
    shadowRadius: 24,
    elevation: 4,
  },
  title: {
    color: "#17120d",
    fontSize: 28,
    fontWeight: "700",
    marginBottom: 12,
  },
  description: {
    color: "#56483b",
    fontSize: 16,
    lineHeight: 24,
  },
});
