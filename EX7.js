import React, { createContext, useContext } from "react";
import { View, Text, StyleSheet, useColorScheme } from "react-native";

const lightColors = {
  background: "#FFFFFF",
  text: "#000000",
  surface: "#F0F0F0",
};

const darkColors = {
  background: "#121212",
  text: "#FFFFFF",
  surface: "#1E1E1E",
};

const ThemeContext = createContext(lightColors);

export function ThemeProvider({ children }) {
  const colorScheme = useColorScheme();
  const theme = colorScheme === "dark" ? darkColors : lightColors;

  return (
    <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>
  );
}

function Content() {
  const theme = useContext(ThemeContext);

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={[styles.card, { backgroundColor: theme.surface }]}>
        <Text style={{ color: theme.text, fontSize: 18 }}>
          esse texto muda de acordo c sua tela de fundo
        </Text>
      </View>
    </View>
  );
}

export default function escuroclaro() {
  return (
    <ThemeProvider>
      <Content />
    </ThemeProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
  },
  card: {
    padding: 20,
    borderRadius: 10,
    alignItems: "center",
  },
});
