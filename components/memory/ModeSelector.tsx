import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { GameMode } from "../../app/types/memory";

interface ModeSelectorProps {
  selectedMode: GameMode;
  onModeChange: (mode: GameMode) => void;
}

const ModeSelector: React.FC<ModeSelectorProps> = ({
  selectedMode,
  onModeChange,
}) => {
  const modes: { value: GameMode; label: string }[] = [
    { value: "easy", label: "Easy (4x4)" },
    { value: "medium", label: "Medium (4x5)" },
    { value: "hard", label: "Hard (6x6)" },
  ];

  return (
    <View style={styles.container}>
      {modes.map((mode) => (
        <Pressable
          key={mode.value}
          onPress={() => onModeChange(mode.value)}
          style={[
            styles.modeButton,
            selectedMode === mode.value
              ? styles.modeButtonSelected
              : styles.modeButtonDefault,
          ]}
        >
          <Text
            style={[
              styles.modeButtonText,
              selectedMode === mode.value
                ? styles.modeButtonTextSelected
                : styles.modeButtonTextDefault,
            ]}
          >
            {mode.label}
          </Text>
        </Pressable>
      ))}
    </View>
  );
};

export default ModeSelector;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  modeButton: {
    flex: 1,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    marginHorizontal: 4,
  },
  modeButtonDefault: {
    backgroundColor: "#E5E7EB",
  },
  modeButtonSelected: {
    backgroundColor: "#7C3AED",
  },
  modeButtonText: {
    textAlign: "center",
    fontWeight: "600",
  },
  modeButtonTextDefault: {
    color: "#374151",
  },
  modeButtonTextSelected: {
    color: "#FFFFFF",
  },
});
