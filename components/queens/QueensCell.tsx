import { CellProps } from "@/types/queens";
import { getRegionColor } from "@/utils/queens";
import * as Haptics from "expo-haptics";
import React, { useEffect } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withSpring,
  withTiming,
} from "react-native-reanimated";

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export default function QueensCell({
  row,
  col,
  state,
  regionId,
  isHighlighted,
  isConflicting,
  isWon,
  showTopBorder,
  showBottomBorder,
  showLeftBorder,
  showRightBorder,
  onPress,
}: CellProps) {
  const scale = useSharedValue(1);
  const shakeX = useSharedValue(0);
  const rotation = useSharedValue(0);
  const glowOpacity = useSharedValue(0);

  const backgroundColor = getRegionColor(regionId);

  useEffect(() => {
    if (state === "queen") {
      // Pop animation when queen is placed
      scale.value = withSequence(
        withSpring(1.3, { damping: 8, stiffness: 200 }),
        withSpring(1, { damping: 8, stiffness: 200 }),
      );
    }
  }, [state]);

  // Golden animation on win
  useEffect(() => {
    if (isWon && state === "queen") {
      // Continuous rotation
      rotation.value = withSequence(
        withTiming(360, { duration: 2000 }),
        withTiming(720, { duration: 2000 }),
      );
      // Pulsing glow effect
      glowOpacity.value = withSequence(
        withTiming(1, { duration: 500 }),
        withTiming(0.5, { duration: 500 }),
        withTiming(1, { duration: 500 }),
        withTiming(0.5, { duration: 500 }),
      );
      // Scale up slightly
      scale.value = withSpring(1.2, { damping: 10, stiffness: 100 });
    } else if (!isWon) {
      // Reset animations when new game starts
      rotation.value = withTiming(0, { duration: 0 });
      glowOpacity.value = withTiming(0, { duration: 0 });
      scale.value = withTiming(1, { duration: 0 });
    }
  }, [isWon, state]);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [
        { scale: scale.value },
        { translateX: shakeX.value },
        { rotate: `${rotation.value}deg` },
      ],
    };
  });

  const handlePress = () => {
    onPress();
  };

  const triggerShake = () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
    shakeX.value = withSequence(
      withTiming(-5, { duration: 50 }),
      withTiming(5, { duration: 50 }),
      withTiming(-5, { duration: 50 }),
      withTiming(5, { duration: 50 }),
      withTiming(0, { duration: 50 }),
    );
  };

  // Expose shake method via ref if needed
  useEffect(() => {
    if (state === "x") {
      // When trying to place queen on X and it fails, shake will be triggered from parent
    }
  }, [state]);

  return (
    <AnimatedPressable
      onPress={handlePress}
      style={[
        styles.cell,
        {
          backgroundColor: isConflicting ? "#ff6666" : backgroundColor,
          borderTopWidth: 1,
          borderBottomWidth: 1,
          borderLeftWidth: 1,
          borderRightWidth: 1,
          borderTopColor: showTopBorder ? "#333" : "rgba(0,0,0,0.2)",
          borderBottomColor: showBottomBorder ? "#333" : "rgba(0,0,0,0.2)",
          borderLeftColor: showLeftBorder ? "#333" : "rgba(0,0,0,0.2)",
          borderRightColor: showRightBorder ? "#333" : "rgba(0,0,0,0.2)",
        },
        isHighlighted && !isConflicting && styles.highlighted,
        animatedStyle,
      ]}
    >
      {isConflicting && (
        <View style={styles.stripeContainer} pointerEvents="none">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <View key={i} style={[styles.stripe, { left: i * 14 - 21 }]} />
          ))}
        </View>
      )}
      {state === "x" && <Text style={styles.xMark}>✕</Text>}
      {state === "queen" && (
        <>
          {isWon && (
            <Animated.View
              style={[
                styles.glow,
                {
                  opacity: glowOpacity,
                },
              ]}
            />
          )}
          <Text
            style={[
              styles.queen,
              isConflicting && styles.queenConflict,
              isWon && styles.queenGolden,
            ]}
          >
            ♛
          </Text>
        </>
      )}
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  cell: {
    width: 48,
    height: 48,
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
  },
  highlighted: {
    opacity: 1,
  },
  stripeContainer: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    width: "100%",
    height: "100%",
  },
  stripe: {
    position: "absolute",
    top: -52,
    width: 7,
    height: 120,
    backgroundColor: "rgba(255, 255, 255, 0.3)",
    transform: [{ rotate: "45deg" }],
  },
  xMark: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#ddd",
  },
  queen: {
    fontSize: 32,
    color: "#fff",
  },
  queenConflict: {
    color: "#fff",
  },
  queenGolden: {
    color: "#FFD700",
    textShadowColor: "#FFA500",
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 10,
  },
  glow: {
    position: "absolute",
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#FFD700",
    opacity: 0.3,
  },
});
