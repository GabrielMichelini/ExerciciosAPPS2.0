import React, { useState } from "react";
import { View, TouchableOpacity, StyleSheet, Dimensions } from "react-native";

export default function grid() {
  const [cellColors, setCellColors] = useState(Array(9).fill("#e0e0e0"));

  const handlePress = (index) => {
    const newColors = [...cellColors];

    newColors[index] = newColors[index] === "#e0e0e0" ? "#4CAF50" : "#e0e0e0";
    setCellColors(newColors);
  };

  return (
    <View style={styles.container}>
      {cellColors.map((color, index) => (
        <TouchableOpacity
          key={index}
          style={[styles.cell, { backgroundColor: color }]}
          onPress={() => handlePress(index)}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    flexWrap: "wrap",
    width: "100%",
    padding: 10,
  },
  cell: {
    width: "33.33%",
    aspectRatio: 1,
    borderWidth: 1,
    borderColor: "#fff",
  },
});
