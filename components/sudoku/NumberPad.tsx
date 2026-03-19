import Octicons from "@expo/vector-icons/Octicons";
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import React from "react";
import { Pressable, Text, View } from "react-native";
import { Difficulty } from "../../types";
import { DIFFICULTY_CONFIG } from "../../utils/sudoku";

interface NumberPadProps {
  difficulty: Difficulty;
  onNumberPress: (num: number) => void;
  onClear: () => void;
  onUndo: () => void;
  canUndo: boolean;
}

const NumberPad: React.FC<NumberPadProps> = ({
  difficulty,
  onNumberPress,
  onClear,
  onUndo,
  canUndo,
}) => {
  const size = DIFFICULTY_CONFIG[difficulty].size;

  const padding = 24;

  const isEasyMode = size <= 6;

  const getEasyLayout = () => {
    return (
      <View className="gap-2 items-center justify-center">
        {/* Row 1: 1 2 3 undo */}
        <View className="flex-row gap-2 items-center justify-center w-full">
          {[1, 2, 3].map((num) => (
            <Pressable
              key={num}
              onPress={() => onNumberPress(num)}
              className="bg-blue-500 rounded-lg items-center justify-center flex-1 aspect-square"
              style={{
                padding: 12,
              }}
            >
              <Text className="text-white font-bold text-lg">{num}</Text>
            </Pressable>
          ))}
          <Pressable
            onPress={onUndo}
            disabled={!canUndo}
            className={`rounded-lg items-center justify-center flex-1 aspect-square bg-blue-500 `}
            style={{
              padding: 12,
            }}
          >
            <Octicons name="undo" size={24} color="white" />
          </Pressable>
        </View>

        {/* Row 2: 4 5 6 clear */}
        <View className="flex-row items-center gap-2 justify-center w-full">
          {[4, 5, 6].map((num) => (
            <Pressable
              key={num}
              onPress={() => onNumberPress(num)}
              className="flex-1 bg-blue-500 rounded-lg items-center justify-center aspect-square"
              style={{
                padding: 12,
              }}
            >
              <Text className="text-white font-bold text-lg">{num}</Text>
            </Pressable>
          ))}
          <Pressable
            onPress={onClear}
            className="flex-1 bg-blue-500 rounded-lg items-center justify-center aspect-square"
            style={{
              padding: 12,
            }}
          >
            <MaterialIcons name="clear" size={24} color="white" />
          </Pressable>
        </View>
      </View>
    );
  };

  const getMediumLayout = () => {
    return (
      <View className="gap-2 items-center justify-center">
        {/* Row 1: 1 2 3 */}
        <View className="flex-row gap-2 justify-center">
          {[1, 2, 3].map((num) => (
            <Pressable
              key={num}
              onPress={() => onNumberPress(num)}
              style={{
                padding: 12,
              }}
              className="flex-1 bg-blue-500 rounded-lg items-center justify-center"
            >
              <Text className="text-white font-bold text-lg">{num}</Text>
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
                padding: 12,
              }}
              className="bg-blue-500 rounded-lg items-center justify-center flex-1"
            >
              <Text className="text-white font-bold text-lg">{num}</Text>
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
                padding: 12,
              }}
              className="bg-blue-500 rounded-lg items-center justify-center flex-1"
            >
              <Text className="text-white font-bold text-lg">{num}</Text>
            </Pressable>
          ))}
        </View>

        {/* Action Buttons Row: undo clear */}
        <View className="flex-row gap-2 justify-center mt-1">
          <Pressable
            onPress={onUndo}
            disabled={!canUndo}
            style={{
              padding: 12,
            }}
            className={`rounded-lg items-center justify-center bg-blue-500 flex-1`}
          >
            <Octicons name="undo" size={24} color="white" />
          </Pressable>
          <Pressable
            onPress={onClear}
            style={{
              padding: 12,
            }}
            className="bg-blue-500 rounded-lg items-center justify-center flex-1"
          >
            <MaterialIcons name="clear" size={24} color="white" />
          </Pressable>
        </View>
      </View>
    );
  };

  return (
    <View className=" border-t border-gray-300 w-full" style={{ padding }}>
      {isEasyMode ? getEasyLayout() : getMediumLayout()}
    </View>
  );
};

export default NumberPad;
