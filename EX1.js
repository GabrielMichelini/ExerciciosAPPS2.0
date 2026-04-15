import React from "react";
import { View, Text, Image, StyleSheet } from "react-native";

export default function Ex01() {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Image source={{ uri: "https:miw.logo.png" }} style={styles.image} />
        <Text style={styles.title}>Cartão do miw</Text>
        <Text style={styles.description}>Este é um card do miw</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: "center",
    backgroundColor: "#F5FCFF",
  },
  card: {
    backgroundColor: "white",
    borderRadius: 8,
    padding: 16,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  image: {
    width: 50,
    height: 50,
    marginBottom: 10,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
  },
  description: {
    fontSize: 14,
    color: "#666",
    marginTop: 5,
  },
});
