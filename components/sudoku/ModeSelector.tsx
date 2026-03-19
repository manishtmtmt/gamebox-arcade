import React from "react";
import { Pressable, Text, View } from "react-native";
import { Difficulty } from "../../types";

interface ModeSelectorProps {
  currentMode: Difficulty;
  onModeChange: (mode: Difficulty) => void;
}

const ModeSelector: React.FC<ModeSelectorProps> = ({
  currentMode,
  onModeChange,
}) => {
  const modes: { value: Difficulty; label: string; size: string }[] = [
    { value: "easy", label: "Easy", size: "6x6" },
    { value: "medium", label: "Medium", size: "9x9" },
  ];

  return (
    <View className="flex-row items-center justify-center bg-gray-100 rounded-md p-1">
      {modes.map((mode) => {
        const isActive = currentMode === mode.value;
        return (
          <Pressable
            key={mode.value}
            onPress={() => onModeChange(mode.value)}
            className={`flex-1 items-center justify-center px-3 py-2 mx-1 rounded-md border ${
              isActive
                ? "bg-blue-500 border-blue-600"
                : "bg-white border-gray-200"
            }`}
          >
            <Text
              className={`font-semibold ${
                isActive ? "text-white" : "text-gray-800"
              }`}
            >
              {mode.label}
            </Text>
            <Text
              className={`text-xs ${
                isActive ? "text-white/90" : "text-gray-500"
              }`}
            >
              {mode.size}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
};

export default ModeSelector;
