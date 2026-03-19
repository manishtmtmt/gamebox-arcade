import { useLocalSearchParams, useRouter } from "expo-router";
import React from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const GamePage: React.FC = () => {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <Pressable onPress={() => router.back()} style={styles.backButton}>
        <Text style={styles.backButtonText}>← Back</Text>
      </Pressable>

      <View style={styles.content}>
        {/* Illustration */}
        <View style={styles.illustrationContainer}>
          <View style={styles.gameController}>
            {/* Game controller illustration */}
            <View style={styles.controllerBody}>
              <View style={styles.dpad}>
                <View style={[styles.dpadButton, styles.dpadTop]} />
                <View style={[styles.dpadButton, styles.dpadBottom]} />
                <View style={[styles.dpadButton, styles.dpadLeft]} />
                <View style={[styles.dpadButton, styles.dpadRight]} />
                <View style={styles.dpadCenter} />
              </View>
              <View style={styles.buttons}>
                <View style={[styles.actionButton, { top: 0, right: 20 }]} />
                <View style={[styles.actionButton, { top: 20, right: 0 }]} />
                <View style={[styles.actionButton, { bottom: 0, right: 20 }]} />
                <View style={[styles.actionButton, { top: 20, right: 40 }]} />
              </View>
            </View>
            <Text style={styles.emoji}>🎮</Text>
          </View>
        </View>

        {/* Text Content */}
        {/* <Text style={styles.gameName}>{id}</Text> */}
        <Text style={styles.comingSoon}>Coming Soon...</Text>
        <Text style={styles.description}>
          We're working hard to bring you this awesome game.{"\n"}
          Stay tuned for updates!
        </Text>

        {/* Decorative dots */}
        <View style={styles.dotsContainer}>
          <View style={[styles.dot, styles.dotActive]} />
          <View style={styles.dot} />
          <View style={styles.dot} />
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f9fa",
  },
  backButton: {
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  backButtonText: {
    fontSize: 16,
    color: "#007AFF",
    fontWeight: "500",
  },
  content: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 20,
  },
  illustrationContainer: {
    marginBottom: 40,
    alignItems: "center",
  },
  gameController: {
    alignItems: "center",
    justifyContent: "center",
  },
  emoji: {
    fontSize: 120,
    marginBottom: 20,
  },
  controllerBody: {
    display: "none", // Hide the custom controller, using emoji instead
  },
  dpad: {
    position: "relative",
    width: 60,
    height: 60,
    left: 20,
  },
  dpadCenter: {
    position: "absolute",
    width: 15,
    height: 15,
    backgroundColor: "#495057",
    top: 22.5,
    left: 22.5,
    borderRadius: 2,
  },
  dpadButton: {
    position: "absolute",
    backgroundColor: "#6c757d",
    borderRadius: 3,
  },
  dpadTop: {
    width: 15,
    height: 20,
    top: 0,
    left: 22.5,
  },
  dpadBottom: {
    width: 15,
    height: 20,
    bottom: 0,
    left: 22.5,
  },
  dpadLeft: {
    width: 20,
    height: 15,
    left: 0,
    top: 22.5,
  },
  dpadRight: {
    width: 20,
    height: 15,
    right: 0,
    top: 22.5,
  },
  buttons: {
    position: "relative",
    width: 80,
    height: 60,
  },
  actionButton: {
    position: "absolute",
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: "#e74c3c",
  },
  gameName: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#212529",
    marginBottom: 8,
    textTransform: "capitalize",
  },
  comingSoon: {
    fontSize: 24,
    fontWeight: "600",
    color: "#6c757d",
    marginBottom: 16,
  },
  description: {
    fontSize: 16,
    color: "#868e96",
    textAlign: "center",
    lineHeight: 24,
    marginBottom: 32,
  },
  dotsContainer: {
    flexDirection: "row",
    gap: 8,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#dee2e6",
  },
  dotActive: {
    backgroundColor: "#007AFF",
    width: 24,
  },
});

export default GamePage;
