import React from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import GameCard from "../components/GameCard";

const games = [
  {
    id: "sudoku",
    title: "Sudoku",
    description: "Solve the puzzle",
    icon: "🧩",
  },
  {
    id: "guess-number",
    title: "Guess the Number",
    description: "Find the hidden number",
    icon: "🎯",
  },
  {
    id: "memory-match",
    title: "Memory Match",
    description: "Match the cards",
    icon: "🃏",
  },
  {
    id: "snake",
    title: "Snake Game",
    description: "Classic snake",
    icon: "🐍",
  },
];

const Home: React.FC = () => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.titleContainer}>
          <Text style={styles.gameIcon}>🎮</Text>
          <View>
            <Text style={styles.title}>GameBox</Text>
            <Text style={styles.subtitle}>Arcade</Text>
          </View>
          <Text style={styles.gameIcon}>🎮</Text>
        </View>
        <Text style={styles.tagline}>Play, Challenge, Win!</Text>
      </View>
      <FlatList
        data={games}
        renderItem={({ item }) => <GameCard game={item} />}
        keyExtractor={(item) => item.id}
        numColumns={2}
        contentContainerStyle={{ justifyContent: "center" }}
      />
    </SafeAreaView>
  );
};

export default Home;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#f8f9fa",
  },
  header: {
    alignItems: "center",
    marginBottom: 20,
    paddingVertical: 16,
  },
  titleContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
    marginBottom: 8,
  },
  gameIcon: {
    fontSize: 32,
  },
  title: {
    fontSize: 36,
    fontWeight: "900",
    color: "#007AFF",
    textShadowColor: "rgba(0, 122, 255, 0.3)",
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 4,
    letterSpacing: 1,
  },
  subtitle: {
    fontSize: 24,
    fontWeight: "700",
    color: "#FF9500",
    textAlign: "center",
    marginTop: -8,
    letterSpacing: 2,
  },
  tagline: {
    fontSize: 14,
    fontWeight: "600",
    color: "#6c757d",
    fontStyle: "italic",
    letterSpacing: 0.5,
  },
});
