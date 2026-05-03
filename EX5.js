import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Platform,
  SafeAreaView,
  StatusBar,
} from "react-native";

export default function header() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar
        barStyle={Platform.OS === "ios" ? "dark-content" : "light-content"}
        backgroundColor={Platform.OS === "android" ? "#6200EE" : "#FFF"}
      />
      <View style={styles.header}>
        <Text style={styles.headerText}>UAUUUUU</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Platform.OS === "ios" ? "#FFF" : "#6200EE",
  },
  header: {
    height: 60,
    justifyContent: "center",
    ...Platform.select({
      ios: {
        backgroundColor: "#FFFFFF",
        alignItems: "center",
        borderBottomWidth: 1,
        borderBottomColor: "#E0E0E0",
      },
      android: {
        backgroundColor: "#6200EE",
        alignItems: "flex-start",
        paddingLeft: 16,
      },
    }),
  },
  headerText: {
    fontSize: 20,
    fontWeight: "bold",
    color: Platform.OS === "ios" ? "#000" : "#FFF",
  },
});
