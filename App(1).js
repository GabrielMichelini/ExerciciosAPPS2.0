import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";

export default function Ex02() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerText}>goat GOT</Text>
      </View>

      <View style={styles.content}>
        <Text>OMAGA GAME OF THRONES IS THE GOAT</Text>
      </View>

      <TouchableOpacity style={styles.absoluteButton}>
        <Text style={styles.buttonText}>Botão GOAT (Absolute)</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    height: 60,
    backgroundColor: "#059669",
    justifyContent: "center",
    alignItems: "center",
    paddingTop: 15,
  },
  headerText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 18,
  },
  content: {
    flex: 1,
    backgroundColor: "#f0f0f0",
    padding: 20,
  },
  absoluteButton: {
    position: "absolute",
    bottom: 20,
    left: 20,
    right: 20,
    backgroundColor: "#1d4ed8",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
  },
  buttonText: {
    color: "white",
    fontWeight: "bold",
  },
});
