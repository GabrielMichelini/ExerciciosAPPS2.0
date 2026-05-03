import React from "react";
import { Pressable, Text, StyleSheet, View } from "react-native";

export default function buttao() {
  return (
    <View style={styles.container}>
      <Pressable
        style={({ pressed }) => [
          styles.button,
          {
            opacity: pressed ? 0.7 : 1,
            transform: [{ scale: pressed ? 0.97 : 1 }],
          },
        ]}
      >
        <Text style={styles.text}>Pressione-me</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  button: {
    backgroundColor: "#F29C38",
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 8,
  },
  text: {
    color: "#FFF",
    fontWeight: "bold",
    fontSize: 16,
  },
});
