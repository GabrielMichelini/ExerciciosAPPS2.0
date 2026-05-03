import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  Pressable,
  useColorScheme,
  Platform,
  Dimensions,
} from "react-native";

const POSTS = Array.from({ length: 15 }, (_, i) => ({ id: String(i) }));
const { width } = Dimensions.get("window");
const POST_SIZE = width / 3;

const platformShadow = Platform.select({
  ios: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
  },
  android: {
    elevation: 4,
  },
});

export default function Ex10() {
  const isDarkMode = useColorScheme() === "dark";
  const [isFollowing, setIsFollowing] = useState(false);

  const colors = {
    background: isDarkMode ? "#121212" : "#F9F9F9",
    card: isDarkMode ? "#1E1E1E" : "#FFFFFF",
    text: isDarkMode ? "#FFFFFF" : "#333333",
    subText: isDarkMode ? "#AAAAAA" : "#666666",
    primary: "#007AFF",
  };

  const renderPost = ({ item }) => (
    <View
      style={[
        styles.postSquare,
        { backgroundColor: isDarkMode ? "#333" : "#E0E0E0" },
      ]}
    />
  );

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View
        style={[
          styles.profileCard,
          { backgroundColor: colors.card },
          platformShadow,
        ]}
      >
        <View style={styles.headerInfo}>
          <Image
            source={{ uri: "https://via.placeholder.com/100" }}
            style={styles.avatar}
          />
          <Text style={[styles.name, { color: colors.text }]}>
            Gabriel Michelini
          </Text>
          <Text style={[styles.role, { color: colors.subText }]}>
            Engenheiro de Software/jogador de valorant
          </Text>
        </View>

        <View style={styles.statsGrid}>
          <View style={styles.statItem}>
            <Text style={[styles.statNumber, { color: colors.text }]}>30</Text>
            <Text style={[styles.statLabel, { color: colors.subText }]}>
              Posts
            </Text>
          </View>
          <View style={styles.statItem}>
            <Text style={[styles.statNumber, { color: colors.text }]}>
              7.4M
            </Text>
            <Text style={[styles.statLabel, { color: colors.subText }]}>
              Seguidores
            </Text>
          </View>
          <View style={styles.statItem}>
            <Text style={[styles.statNumber, { color: colors.text }]}>334</Text>
            <Text style={[styles.statLabel, { color: colors.subText }]}>
              Seguindo
            </Text>
          </View>
        </View>

        <Pressable
          onPress={() => setIsFollowing(!isFollowing)}
          style={({ pressed }) => [
            styles.followButton,
            isFollowing ? styles.buttonOutline : styles.buttonSolid,
            { borderColor: colors.primary, opacity: pressed ? 0.7 : 1 },
          ]}
        >
          <Text
            style={[
              styles.buttonText,
              { color: isFollowing ? colors.primary : "#FFF" },
            ]}
          >
            {isFollowing ? "Seguindo" : "Seguir"}
          </Text>
        </Pressable>
      </View>

      <FlatList
        data={POSTS}
        keyExtractor={(item) => item.id}
        numColumns={3}
        renderItem={renderPost}
        contentContainerStyle={styles.postList}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  profileCard: {
    margin: 16,
    padding: 20,
    borderRadius: 16,
    alignItems: "center",
    marginBottom: 20,
  },
  headerInfo: {
    alignItems: "center",
    marginBottom: 20,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 12,
  },
  name: {
    fontSize: 22,
    fontWeight: "bold",
  },
  role: {
    fontSize: 14,
    marginTop: 4,
  },
  statsGrid: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  statItem: {
    alignItems: "center",
  },
  statNumber: {
    fontSize: 18,
    fontWeight: "bold",
  },
  statLabel: {
    fontSize: 12,
    marginTop: 4,
  },
  followButton: {
    width: "80%",
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: "center",
    borderWidth: 2,
  },
  buttonSolid: {
    backgroundColor: "#007AFF",
    borderColor: "#007AFF",
  },
  buttonOutline: {
    backgroundColor: "transparent",
  },
  buttonText: {
    fontWeight: "bold",
    fontSize: 16,
  },
  postList: {
    paddingBottom: 20,
  },
  postSquare: {
    width: POST_SIZE,
    height: POST_SIZE,
    borderWidth: 0.5,
    borderColor: "#00000020",
  },
});
