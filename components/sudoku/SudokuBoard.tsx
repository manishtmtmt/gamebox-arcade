import React from "react";
import { Pressable, Text, View } from "react-native";
import Animated from "react-native-reanimated";
import { Difficulty, Grid } from "../../types";
import { DIFFICULTY_CONFIG } from "../../utils/sudoku";

interface SudokuBoardProps {
  grid: Grid;
  fixedCells: Set<string>;
  selectedCell: { row: number; col: number } | null;
  conflicts: Set<string>;
  difficulty: Difficulty;
  completedRows: Set<number>;
  completedCols: Set<number>;
  completedBlocks: Set<string>;
  flashingRows: Set<number>;
  flashingCols: Set<number>;
  flashingBlocks: Set<string>;
  onCellPress: (row: number, col: number) => void;
  onNumberInput: (num: number) => void;
  onClearInput: () => void;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

const SudokuBoard: React.FC<SudokuBoardProps> = ({
  grid,
  fixedCells,
  selectedCell,
  conflicts,
  difficulty,
  completedRows,
  completedCols,
  completedBlocks,
  flashingRows,
  flashingCols,
  flashingBlocks,
  onCellPress,
  onNumberInput,
  onClearInput,
}) => {
  const config = DIFFICULTY_CONFIG[difficulty];
  const { size, blockRows, blockCols } = config;

  // Calculate cell size based on screen constraints
  const maxBoardWidth = 350;
  const cellSize = Math.floor(maxBoardWidth / size);

  const getBlockKey = (row: number, col: number) => {
    const blockRow = Math.floor(row / blockRows);
    const blockCol = Math.floor(col / blockCols);
    return `${blockRow}-${blockCol}`;
  };

  const getCellStyle = (row: number, col: number) => {
    const key = `${row}-${col}`;
    const isFixed = fixedCells.has(key);
    const isSelected = selectedCell?.row === row && selectedCell?.col === col;
    const hasConflict = conflicts.has(key);
    const blockKey = getBlockKey(row, col);
    const isFlashing =
      flashingRows.has(row) ||
      flashingCols.has(col) ||
      flashingBlocks.has(blockKey);

    // Return both className and inline backgroundColor
    // Priority order for background colors:
    // 1. Conflicts (red striped)
    // 2. Flashing animation (bright cyan) - needs to be clearly visible!
    // 3. Selected cell (bright blue) - needs strong highlight!
    // 4. Completed row/col (light blue) - takes priority over blocks
    // 5. Completed block (light blue)
    // 6. Fixed cells (gray)
    // 7. Default (white)

    let backgroundColor = "#FFFFFF"; // white
    let hasStripes = false;

    if (hasConflict) {
      backgroundColor = "#FEE2E2"; // red-100
      hasStripes = true;
    } else if (isFlashing) {
      // Use a very bright cyan/turquoise for the flashing animation to make it unmistakable
      backgroundColor = "#67E8F9"; // cyan-300
    } else if (isSelected) {
      backgroundColor = "#3B82F6"; // bright blue-500
    } else if (completedRows.has(row) || completedCols.has(col)) {
      // Prioritize row/col completion over block completion
      backgroundColor = "#EFF6FF"; // blue-50
    } else if (completedBlocks.has(blockKey)) {
      backgroundColor = "#EFF6FF"; // blue-50
    } else if (isFixed) {
      backgroundColor = "#F9FAFB"; // gray-50
    }

    return { backgroundColor, hasStripes };
  };

  const getBorderStyle = (row: number, col: number) => {
    const isSelected = selectedCell?.row === row && selectedCell?.col === col;
    // Thicker borders for subgrid boundaries
    const borderTopWidth = row % blockRows === 0 && row !== 0 ? 3 : 1;
    const borderLeftWidth = col % blockCols === 0 && col !== 0 ? 3 : 1;
    const borderBottomWidth = row === size - 1 ? 3 : 1;
    const borderRightWidth = col === size - 1 ? 3 : 1;

    return {
      borderTopWidth,
      borderLeftWidth,
      borderBottomWidth,
      borderRightWidth,
      borderColor: isSelected ? "#2563EB" : "#000000",
    };
  };

  return (
    <View className="items-center justify-center p-4 rounded-lg shadow-md">
      {grid.map((row, rowIndex) => (
        <View key={rowIndex} className="flex-row">
          {row.map((cell, colIndex) => {
            const key = `${rowIndex}-${colIndex}`;
            const isFixed = fixedCells.has(key);
            const hasConflict = conflicts.has(key);
            const isSelected =
              selectedCell?.row === rowIndex && selectedCell?.col === colIndex;
            const cellStyle = getCellStyle(rowIndex, colIndex);

            return (
              <Pressable
                key={colIndex}
                onPress={() => {
                  onCellPress(rowIndex, colIndex);
                }}
                style={{
                  width: cellSize,
                  height: cellSize,
                  backgroundColor: cellStyle.backgroundColor,
                  ...getBorderStyle(rowIndex, colIndex),
                  overflow: "hidden",
                  alignItems: "center",
                  justifyContent: "center",
                  position: "relative",
                }}
              >
                {/* Striped background for conflicts */}
                {hasConflict && (
                  <>
                    {/* Create diagonal stripes using multiple thin views */}
                    {Array.from({ length: Math.ceil(cellSize / 4) }).map(
                      (_, i) => (
                        <View
                          key={`stripe1-${i}`}
                          style={{
                            position: "absolute",
                            width: 2,
                            height: cellSize * 2,
                            backgroundColor: "#EF4444",
                            opacity: 0.3,
                            transform: [
                              { translateX: i * 8 - cellSize / 2 },
                              { translateY: -cellSize / 2 },
                              { rotate: "45deg" },
                            ],
                          }}
                        />
                      ),
                    )}
                    {Array.from({ length: Math.ceil(cellSize / 4) }).map(
                      (_, i) => (
                        <View
                          key={`stripe2-${i}`}
                          style={{
                            position: "absolute",
                            width: 2,
                            height: cellSize * 2,
                            backgroundColor: "#EF4444",
                            opacity: 0.3,
                            transform: [
                              { translateX: i * 8 - cellSize / 2 },
                              { translateY: -cellSize / 2 },
                              { rotate: "-45deg" },
                            ],
                          }}
                        />
                      ),
                    )}
                  </>
                )}

                {/* Conflict indicator dot */}
                {hasConflict && (
                  <View
                    style={{
                      position: "absolute",
                      top: 4,
                      right: 4,
                      width: 8,
                      height: 8,
                      backgroundColor: "#DC2626",
                      borderRadius: 4,
                      zIndex: 10,
                    }}
                  />
                )}

                <Text
                  className={`${
                    isSelected
                      ? "font-bold text-white"
                      : isFixed
                        ? "font-bold text-gray-800"
                        : "text-gray-600"
                  }`}
                  style={{
                    fontSize: size > 9 ? 12 : 16,
                    zIndex: 5,
                  }}
                >
                  {cell !== 0 ? cell : ""}
                </Text>
              </Pressable>
            );
          })}
        </View>
      ))}
    </View>
  );
};

export default SudokuBoard;
