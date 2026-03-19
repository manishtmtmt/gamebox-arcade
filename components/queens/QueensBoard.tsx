import { BoardState, GameStatus } from "@/types/queens";
import {
  getBlockedCells,
  getConflictingCells,
  getHighlightedCells,
} from "@/utils/queens";
import * as Haptics from "expo-haptics";
import React from "react";
import { StyleSheet, View } from "react-native";
import QueensCell from "./QueensCell";

interface QueensBoardProps {
  boardState: BoardState;
  regions: number[][];
  gameStatus: GameStatus;
  onCellPress: (
    row: number,
    col: number,
    newState: "x" | "queen" | "empty",
  ) => void;
  onInvalidMove: () => void;
}

export default function QueensBoard({
  boardState,
  regions,
  gameStatus,
  onCellPress,
  onInvalidMove,
}: QueensBoardProps) {
  const size = boardState.length;
  const blockedCells = getBlockedCells(boardState, regions);
  const highlightedCells = getHighlightedCells(boardState);
  const conflictingCells = getConflictingCells(boardState, regions);

  const handleCellPress = (row: number, col: number) => {
    const currentState = boardState[row][col];

    // Three-state toggle: empty → x → queen → empty
    if (currentState === "empty") {
      // First tap: place X (always allowed)
      onCellPress(row, col, "x");
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    } else if (currentState === "x") {
      // Second tap: place queen (always allowed, conflicts shown visually)
      onCellPress(row, col, "queen");
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    } else if (currentState === "queen") {
      // Third tap: clear back to empty
      onCellPress(row, col, "empty");
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
  };

  return (
    <View style={styles.board}>
      {Array.from({ length: size }).map((_, rowIndex) => (
        <View key={rowIndex} style={styles.row}>
          {Array.from({ length: size }).map((_, colIndex) => {
            const cellKey = `${rowIndex},${colIndex}`;
            const isHighlighted = highlightedCells.has(cellKey);
            const isConflicting = conflictingCells.has(cellKey);
            const currentRegion = regions[rowIndex][colIndex];

            // Check which borders should be visible (different regions)
            const showTopBorder =
              rowIndex === 0 ||
              regions[rowIndex - 1][colIndex] !== currentRegion;
            const showBottomBorder =
              rowIndex === size - 1 ||
              regions[rowIndex + 1][colIndex] !== currentRegion;
            const showLeftBorder =
              colIndex === 0 ||
              regions[rowIndex][colIndex - 1] !== currentRegion;
            const showRightBorder =
              colIndex === size - 1 ||
              regions[rowIndex][colIndex + 1] !== currentRegion;

            return (
              <QueensCell
                key={cellKey}
                row={rowIndex}
                col={colIndex}
                state={boardState[rowIndex][colIndex]}
                regionId={regions[rowIndex][colIndex]}
                isHighlighted={isHighlighted}
                isConflicting={isConflicting}
                isWon={gameStatus === "won"}
                showTopBorder={showTopBorder}
                showBottomBorder={showBottomBorder}
                showLeftBorder={showLeftBorder}
                showRightBorder={showRightBorder}
                onPress={() => handleCellPress(rowIndex, colIndex)}
              />
            );
          })}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  board: {
    alignSelf: "center",
    backgroundColor: "#333",
    padding: 2,
    borderRadius: 4,
  },
  row: {
    flexDirection: "row",
  },
});
