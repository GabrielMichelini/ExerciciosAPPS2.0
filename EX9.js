import React, { useEffect, useRef, useState } from "react";
import { View, Animated, StyleSheet, Button, Easing } from "react-native";

const ProgressBar = ({ value }) => {
  const animatedValue = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(animatedValue, {
      toValue: value,
      duration: 600,
      easing: Easing.out(Easing.ease),
      useNativeDriver: false,
    }).start();
  }, [value]);

  const widthInterpolated = animatedValue.interpolate({
    inputRange: [0, 100],
    outputRange: ["0%", "100%"],
  });

  const colorInterpolated = animatedValue.interpolate({
    inputRange: [0, 50, 100],
    outputRange: ["#4CAF50", "#FFEB3B", "#F44336"],
  });

  return (
    <View style={styles.barContainer}>
      <Animated.View
        style={[
          styles.barFill,
          {
            width: widthInterpolated,
            backgroundColor: colorInterpolated,
          },
        ]}
      />
    </View>
  );
};

export default function Ex09() {
  const [progress, setProgress] = useState(0);

  return (
    <View style={styles.container}>
      <ProgressBar value={progress} />

      <View style={styles.buttons}>
        <Button title="0%" onPress={() => setProgress(0)} />
        <Button title="50%" onPress={() => setProgress(50)} />
        <Button title="100%" onPress={() => setProgress(100)} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
  },
  barContainer: {
    height: 20,
    width: "100%",
    backgroundColor: "#E0E0E0",
    borderRadius: 10,
    overflow: "hidden",
    marginBottom: 20,
  },
  barFill: {
    height: "100%",
    borderRadius: 10,
  },
  buttons: {
    flexDirection: "row",
    justifyContent: "space-around",
  },
});
