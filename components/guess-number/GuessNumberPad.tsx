import { MaterialCommunityIcons } from "@expo/vector-icons";
import React from "react";
import { Dimensions, Pressable, Text, View } from "react-native";

interface GuessNumberPadProps {
  onNumberPress: (num: number) => void;
  onUndo: () => void;
  onClearRow: () => void;
  canUndo: boolean;
}

const GuessNumberPad: React.FC<GuessNumberPadProps> = ({
  onNumberPress,
  onUndo,
  onClearRow,
  canUndo,
}) => {
  const screenWidth = Dimensions.get("window").width;
  const padding = 24;
  const gap = 10;
  const cols = 3;
  const availableWidth = screenWidth - padding * 2 - gap * (cols - 1);
  const buttonSize = Math.min(Math.floor(availableWidth / cols), 70);

  return (
    <View
      className="bg-white border-t border-gray-300 w-full"
      style={{ padding }}
    >
      <View className="gap-2 items-center justify-center">
        {/* Row 1: 1 2 3 */}
        <View className="flex-row gap-2 justify-center">
          {[1, 2, 3].map((num) => (
            <Pressable
              key={num}
              onPress={() => onNumberPress(num)}
              style={{
                width: buttonSize,
                height: buttonSize,
              }}
              className="bg-blue-500 rounded-lg items-center justify-center flex-1"
            >
              <Text className="text-white font-bold text-xl">{num}</Text>
            </Pressable>
          ))}
        </View>

        {/* Row 2: 4 5 6 */}
        <View className="flex-row gap-2 justify-center">
          {[4, 5, 6].map((num) => (
            <Pressable
              key={num}
              onPress={() => onNumberPress(num)}
              style={{
                width: buttonSize,
                height: buttonSize,
              }}
              className="bg-blue-500 rounded-lg items-center justify-center flex-1"
            >
              <Text className="text-white font-bold text-xl">{num}</Text>
            </Pressable>
          ))}
        </View>

        {/* Row 3: 7 8 9 */}
        <View className="flex-row gap-2 justify-center">
          {[7, 8, 9].map((num) => (
            <Pressable
              key={num}
              onPress={() => onNumberPress(num)}
              style={{
                width: buttonSize,
                height: buttonSize,
              }}
              className="bg-blue-500 rounded-lg items-center justify-center flex-1"
            >
              <Text className="text-white font-bold text-xl">{num}</Text>
            </Pressable>
          ))}
        </View>

        {/* Row 4: Undo 0 Clear Row */}
        <View className="flex-row gap-2 justify-center">
          <Pressable
            onPress={onUndo}
            disabled={!canUndo}
            style={{
              width: buttonSize,
              height: buttonSize,
            }}
            className={`rounded-lg items-center justify-center bg-blue-500 flex-1`}
          >
            <MaterialCommunityIcons name="undo" size={24} color="white" />
          </Pressable>
          <Pressable
            onPress={() => onNumberPress(0)}
            style={{
              width: buttonSize,
              height: buttonSize,
            }}
            className="bg-blue-500 rounded-lg items-center justify-center flex-1"
          >
            <Text className="text-white font-bold text-xl">0</Text>
          </Pressable>
          <Pressable
            onPress={onClearRow}
            style={{
              width: buttonSize,
              height: buttonSize,
            }}
            className="bg-blue-500 rounded-lg items-center justify-center flex-1"
          >
            <MaterialCommunityIcons name="close" size={24} color="white" />
          </Pressable>
        </View>
      </View>
    </View>
  );
};

export default GuessNumberPad;
