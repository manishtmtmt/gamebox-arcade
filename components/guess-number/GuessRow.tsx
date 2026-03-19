import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

interface GuessRowProps {
  rowIndex: number;
  rowValues: string[];
  hints?: { green: number; blue: number } | null;
  isActive?: boolean;
  selectedCellIndex?: number;
  onCellPress?: (rowIndex: number, cellIndex: number) => void;
}

export const GuessRow: React.FC<GuessRowProps> = ({
  rowIndex,
  rowValues,
  hints,
  isActive = false,
  selectedCellIndex,
  onCellPress,
}) => {
  return (
    <View style={styles.rowContainer}>
      <View style={styles.inputsWrapper}>
        {[0, 1, 2, 3].map((cellIndex) => {
          const isSelected = isActive && cellIndex === selectedCellIndex;
          return (
            <Pressable
              key={`${rowIndex}-${cellIndex}`}
              onPress={() => {
                if (isActive) {
                  onCellPress?.(rowIndex, cellIndex);
                }
              }}
              disabled={!isActive}
              style={[styles.input, isSelected && styles.inputSelected]}
            >
              <Text
                style={[
                  styles.inputText,
                  isSelected && styles.inputTextSelected,
                ]}
              >
                {rowValues[cellIndex] || ""}
              </Text>
            </Pressable>
          );
        })}
      </View>

      {/* Hint circles */}
      <View style={styles.hintsWrapper}>
        {hints ? (
          <>
            {/* Green circles */}
            {Array.from({ length: hints.green }).map((_, i) => (
              <View
                key={`green-${i}`}
                style={{
                  width: 24,
                  height: 24,
                  borderRadius: 12,
                  backgroundColor: "#22c55e",
                  marginRight: 4,
                }}
              />
            ))}
            {/* Blue circles */}
            {Array.from({ length: hints.blue }).map((_, i) => (
              <View
                key={`blue-${i}`}
                style={{
                  width: 24,
                  height: 24,
                  borderRadius: 12,
                  backgroundColor: "#3b82f6",
                  marginRight: 4,
                }}
              />
            ))}
          </>
        ) : null}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  rowContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 4,
    paddingHorizontal: 16,
    justifyContent: "space-around",
  },
  inputsWrapper: {
    flexDirection: "row",
    gap: 8,
  },
  input: {
    width: 48,
    height: 48,
    borderWidth: 2,
    borderColor: "#d1d5db",
    borderRadius: 12,
    textAlign: "center",
    fontSize: 24,
    fontWeight: "600",
    backgroundColor: "#e0e7ff",
    alignItems: "center",
    justifyContent: "center",
  },
  inputSelected: {
    backgroundColor: "#3b82f6",
    borderColor: "#1e40af",
    borderWidth: 3,
  },
  inputText: {
    fontSize: 24,
    fontWeight: "600",
    color: "#1f2937",
  },
  inputTextSelected: {
    color: "#fff",
    fontWeight: "700",
  },
  hintsWrapper: {
    flexDirection: "row",
    gap: 4,
    marginLeft: 4,
    width: 120,
  },
  hintCircle: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  green: {
    backgroundColor: "#22c55e",
  },
  blue: {
    backgroundColor: "#3b82f6",
  },
  gray: {
    backgroundColor: "#d1d5db",
  },
});
