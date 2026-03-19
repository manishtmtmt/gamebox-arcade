import React, { useEffect } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import Animated, {
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withTiming,
} from "react-native-reanimated";
import { CardItem } from "../../app/types/memory";

interface MemoryCardProps {
  card: CardItem;
  isFlipped: boolean;
  isMatched: boolean;
  onPress: (card: CardItem) => void;
  shouldShake: boolean;
  shouldPulse: boolean;
}

const MemoryCard: React.FC<MemoryCardProps> = ({
  card,
  isFlipped,
  isMatched,
  onPress,
  shouldShake,
  shouldPulse,
}) => {
  const rotateValue = useSharedValue(0);
  const shakeValue = useSharedValue(0);
  const scaleValue = useSharedValue(1);

  // Flip animation
  useEffect(() => {
    rotateValue.value = withTiming(isFlipped || isMatched ? 180 : 0, {
      duration: 300,
    });
  }, [isFlipped, isMatched]);

  // Shake animation on mismatch
  useEffect(() => {
    if (shouldShake) {
      shakeValue.value = withSequence(
        withTiming(-10, { duration: 50 }),
        withTiming(10, { duration: 50 }),
        withTiming(-10, { duration: 50 }),
        withTiming(10, { duration: 50 }),
        withTiming(0, { duration: 50 }),
      );
    }
  }, [shouldShake]);

  // Pulse animation on match
  useEffect(() => {
    if (shouldPulse) {
      scaleValue.value = withSequence(
        withTiming(1.08, { duration: 150 }),
        withTiming(1, { duration: 150 }),
      );
    }
  }, [shouldPulse]);

  const frontAnimatedStyle = useAnimatedStyle(() => {
    const rotateZ = interpolate(rotateValue.value, [0, 180], [0, 180]);
    const opacity = interpolate(
      rotateValue.value,
      [0, 90, 90.01, 180],
      [1, 1, 0, 0],
    );

    return {
      transform: [
        { rotateY: `${rotateZ}deg` },
        { translateX: shakeValue.value },
        { scale: scaleValue.value },
      ],
      opacity,
    };
  });

  const backAnimatedStyle = useAnimatedStyle(() => {
    const rotateZ = interpolate(rotateValue.value, [0, 180], [180, 360]);
    const opacity = interpolate(
      rotateValue.value,
      [0, 90, 90.01, 180],
      [0, 0, 1, 1],
    );

    return {
      transform: [
        { rotateY: `${rotateZ}deg` },
        { translateX: shakeValue.value },
        { scale: scaleValue.value },
      ],
      opacity,
    };
  });

  const handlePress = () => {
    if (!isFlipped && !isMatched) {
      onPress(card);
    }
  };

  return (
    <Pressable
      onPress={handlePress}
      disabled={isFlipped || isMatched}
      style={styles.pressable}
    >
      <View style={styles.cardContainer}>
        {/* Front face (facedown) */}
        <Animated.View
          style={[
            frontAnimatedStyle,
            styles.faceBase,
            isMatched ? styles.faceDownMatched : styles.faceDown,
          ]}
        >
          <Text style={styles.faceDownText}>?</Text>
        </Animated.View>

        {/* Back face (faceup with emoji) */}
        <Animated.View
          style={[
            backAnimatedStyle,
            styles.faceBase,
            isMatched ? styles.faceUpMatched : styles.faceUp,
          ]}
        >
          <Text style={styles.emojiText}>{card.emoji}</Text>
        </Animated.View>
      </View>
    </Pressable>
  );
};

export default MemoryCard;

const styles = StyleSheet.create({
  pressable: {
    aspectRatio: 1,
    padding: 4,
  },
  cardContainer: {
    position: "relative",
    width: "100%",
    height: "100%",
  },
  faceBase: {
    position: "absolute",
    width: "100%",
    height: "100%",
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  faceDown: {
    backgroundColor: "#3B82F6",
  },
  faceDownMatched: {
    backgroundColor: "#D1D5DB",
  },
  faceUp: {
    backgroundColor: "#FFFFFF",
  },
  faceUpMatched: {
    backgroundColor: "#BBF7D0",
    opacity: 0.7,
  },
  faceDownText: {
    fontSize: 32,
    color: "#FFFFFF",
    fontWeight: "700",
  },
  emojiText: {
    fontSize: 40,
  },
});
