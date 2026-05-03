import React from "react";
import {
  View,
  Text,
  StyleSheet,
  useWindowDimensions,
  ScrollView,
} from "react-native";

export default function reeeesposive() {
  const { width, height } = useWindowDimensions();
  const isLandscape = width > height;

  const containerPadding = 20;
  const gap = 10;

  const cardWidth = isLandscape
    ? (width - containerPadding * 2 - gap) / 2
    : width - containerPadding * 2;

  const items = Array.from({ length: 6 }, (_, i) => i + 1);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {items.map((item) => (
        <View key={item} style={[styles.card, { width: cardWidth }]}>
          <Text style={styles.text}>Card {item}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    flexWrap: "wrap",
    padding: 20,
    gap: 10,
  },
  card: {
    height: 120,
    backgroundColor: "#008080",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 8,
  },
  text: {
    color: "#FFF",
    fontSize: 18,
    fontWeight: "bold",
  },
});
