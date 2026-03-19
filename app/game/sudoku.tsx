import { useRouter } from "expo-router";
import React, { useCallback, useEffect, useState } from "react";
import { Modal, Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import ModeSelector from "../../components/sudoku/ModeSelector";
import NumberPad from "../../components/sudoku/NumberPad";
import SudokuBoard from "../../components/sudoku/SudokuBoard";
import { Difficulty, Grid } from "../../types";
import {
  DIFFICULTY_CONFIG,
  generateSolvedGrid,
  getAllConflicts,
  isBlockComplete,
  isColComplete,
  isGridComplete,
  isRowComplete,
  makePuzzleFromSolution,
} from "../../utils/sudoku";

const SudokuGame: React.FC = () => {
  const router = useRouter();
  const [difficulty, setDifficulty] = useState<Difficulty>("easy");
  const [solutionGrid, setSolutionGrid] = useState<Grid>([]);
  const [userGrid, setUserGrid] = useState<Grid>([]);
  const [fixedCells, setFixedCells] = useState<Set<string>>(new Set());
  const [selectedCell, setSelectedCell] = useState<{
    row: number;
    col: number;
  } | null>(null);
  const [conflicts, setConflicts] = useState<Set<string>>(new Set());
  const [completedRows, setCompletedRows] = useState<Set<number>>(new Set());
  const [completedCols, setCompletedCols] = useState<Set<number>>(new Set());
  const [completedBlocks, setCompletedBlocks] = useState<Set<string>>(
    new Set(),
  );
  const [flashingRows, setFlashingRows] = useState<Set<number>>(new Set());
  const [flashingCols, setFlashingCols] = useState<Set<number>>(new Set());
  const [flashingBlocks, setFlashingBlocks] = useState<Set<string>>(new Set());
  const [timer, setTimer] = useState(0);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [showWinModal, setShowWinModal] = useState(false);
  const [history, setHistory] = useState<Grid[]>([]);

  // Initialize new game
  const startNewGame = useCallback(() => {
    const solution = generateSolvedGrid(difficulty);
    const { puzzle, fixed } = makePuzzleFromSolution(solution, difficulty);

    setSolutionGrid(solution);
    setUserGrid(puzzle);
    setFixedCells(fixed);
    setSelectedCell({ row: 0, col: 0 });
    setConflicts(new Set());
    setCompletedRows(new Set());
    setCompletedCols(new Set());
    setCompletedBlocks(new Set());
    setFlashingRows(new Set());
    setFlashingCols(new Set());
    setFlashingBlocks(new Set());
    setTimer(0);
    setIsTimerRunning(false);
    setShowWinModal(false);
    setHistory([]);
  }, [difficulty]);

  // Start a new game when component mounts or difficulty changes
  useEffect(() => {
    startNewGame();
  }, [startNewGame]);

  // Timer effect
  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (isTimerRunning) {
      interval = setInterval(() => {
        setTimer((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isTimerRunning]);

  // Format timer as mm:ss
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs
      .toString()
      .padStart(2, "0")}`;
  };

  // Handle cell selection - force state update even for same cell
  const handleCellPress = (row: number, col: number) => {
    const key = `${row}-${col}`;
    if (!fixedCells.has(key)) {
      // Always create a new object to force re-render
      setSelectedCell({ row, col });
    }
  };

  // Check for newly completed rows, columns, and blocks
  const checkCompletions = useCallback(
    (newGrid: Grid) => {
      const config = DIFFICULTY_CONFIG[difficulty];
      const { size, blockRows, blockCols } = config;

      // Check rows
      const newCompletedRows = new Set(completedRows);
      const newFlashingRows = new Set<number>();
      for (let row = 0; row < size; row++) {
        if (
          !completedRows.has(row) &&
          isRowComplete(newGrid, solutionGrid, row)
        ) {
          newCompletedRows.add(row);
          newFlashingRows.add(row);
        }
      }

      // Apply row updates immediately
      if (newFlashingRows.size > 0) {
        setFlashingRows(newFlashingRows);
        setTimeout(() => {
          setFlashingRows(new Set());
        }, 1500);
      }
      setCompletedRows(newCompletedRows);

      // Check columns
      const newCompletedCols = new Set(completedCols);
      const newFlashingCols = new Set<number>();
      for (let col = 0; col < size; col++) {
        if (
          !completedCols.has(col) &&
          isColComplete(newGrid, solutionGrid, col)
        ) {
          newCompletedCols.add(col);
          newFlashingCols.add(col);
        }
      }

      // Apply column updates immediately
      if (newFlashingCols.size > 0) {
        setFlashingCols(newFlashingCols);
        setTimeout(() => {
          setFlashingCols(new Set());
        }, 1500);
      }
      setCompletedCols(newCompletedCols);

      // Check blocks
      const newCompletedBlocks = new Set(completedBlocks);
      const newFlashingBlocks = new Set<string>();
      const numBlockRows = size / blockRows;
      const numBlockCols = size / blockCols;
      for (let br = 0; br < numBlockRows; br++) {
        for (let bc = 0; bc < numBlockCols; bc++) {
          const blockKey = `${br}-${bc}`;
          if (
            !completedBlocks.has(blockKey) &&
            isBlockComplete(newGrid, solutionGrid, br, bc, difficulty)
          ) {
            newCompletedBlocks.add(blockKey);
            newFlashingBlocks.add(blockKey);
          }
        }
      }

      // Apply block updates immediately
      if (newFlashingBlocks.size > 0) {
        setFlashingBlocks(newFlashingBlocks);
        setTimeout(() => {
          setFlashingBlocks(new Set());
        }, 1500);
      }
      setCompletedBlocks(newCompletedBlocks);
    },
    [completedRows, completedCols, completedBlocks, solutionGrid, difficulty],
  );

  // Handle number input
  const handleNumberPress = (num: number) => {
    if (!selectedCell) return;

    if (!isTimerRunning) {
      setIsTimerRunning(true);
    }

    const { row, col } = selectedCell;
    const newGrid = userGrid.map((r) => [...r]);

    // Save current grid state to history before making changes
    setHistory([...history, userGrid]);

    newGrid[row][col] = num;

    setUserGrid(newGrid);

    // Update conflicts
    const newConflicts = getAllConflicts(newGrid, difficulty);
    setConflicts(newConflicts);

    // Check for completions
    checkCompletions(newGrid);

    // Check win condition
    if (isGridComplete(newGrid, solutionGrid)) {
      setIsTimerRunning(false);
      setShowWinModal(true);
    }
  };

  // Handle clear
  const handleClear = () => {
    if (!selectedCell) return;

    const { row, col } = selectedCell;
    const newGrid = userGrid.map((r) => [...r]);

    // Save current grid state to history before making changes
    setHistory([...history, userGrid]);

    newGrid[row][col] = 0;

    setUserGrid(newGrid);

    // Update conflicts
    const newConflicts = getAllConflicts(newGrid, difficulty);
    setConflicts(newConflicts);
  };

  // Handle mode change
  const handleModeChange = (mode: Difficulty) => {
    setDifficulty(mode);
  };

  // Handle undo
  const handleUndo = () => {
    if (history.length === 0) return;

    const newHistory = [...history];
    const previousGrid = newHistory.pop();

    if (previousGrid) {
      setUserGrid(previousGrid);
      setHistory(newHistory);

      // Update conflicts
      const newConflicts = getAllConflicts(previousGrid, difficulty);
      setConflicts(newConflicts);
    }
  };

  return (
    <SafeAreaView className="flex-1">
      {/* Header */}
      <View className="flex-row items-center justify-between px-4 py-6 bg-white border-b border-gray-300">
        <Pressable
          onPress={() => router.back()}
          className="bg-gray-200 px-3 py-2 rounded-md"
        >
          <Text className="font-semibold">← Back</Text>
        </Pressable>
        <View className="items-center">
          <Text className="font-semibold">Sudoku</Text>
          <Text className="text-lg font-mono">{formatTime(timer)}</Text>
        </View>
        <Pressable
          onPress={startNewGame}
          className="bg-green-500 px-4 py-2 rounded-md"
        >
          <Text className="text-white font-semibold">New Game</Text>
        </Pressable>
      </View>

      {/* Mode Selector */}
      <View className="p-4">
        <ModeSelector
          currentMode={difficulty}
          onModeChange={handleModeChange}
        />
      </View>

      {/* Board and Keyboard Container */}
      <View className="flex-1">
        {/* Board */}
        <ScrollView
          contentContainerStyle={{
            alignItems: "center",
            paddingBottom: 16,
            paddingTop: 16,
          }}
          keyboardShouldPersistTaps="always"
          scrollEnabled={true}
        >
          {userGrid.length > 0 && (
            <SudokuBoard
              grid={userGrid}
              fixedCells={fixedCells}
              selectedCell={selectedCell}
              conflicts={conflicts}
              difficulty={difficulty}
              completedRows={completedRows}
              completedCols={completedCols}
              completedBlocks={completedBlocks}
              flashingRows={flashingRows}
              flashingCols={flashingCols}
              flashingBlocks={flashingBlocks}
              onCellPress={handleCellPress}
              onNumberInput={handleNumberPress}
              onClearInput={handleClear}
            />
          )}
          {/* Number Pad - Always Visible */}
          <NumberPad
            difficulty={difficulty}
            onNumberPress={handleNumberPress}
            onClear={handleClear}
            onUndo={handleUndo}
            canUndo={history.length > 0}
          />
        </ScrollView>
      </View>

      {/* Win Modal */}
      <Modal
        visible={showWinModal}
        transparent
        animationType="fade"
        onRequestClose={() => setShowWinModal(false)}
      >
        <View className="flex-1 items-center justify-center bg-black/50">
          <View className="bg-white rounded-2xl p-8 items-center shadow-lg w-80">
            <Pressable
              onPress={() => setShowWinModal(false)}
              className="absolute top-2 right-2 w-7 h-7 rounded-full bg-gray-100 items-center justify-center"
            >
              <Text className="text-gray-700 font-bold">✕</Text>
            </Pressable>
            <Text className="text-6xl mb-4">🎉</Text>
            <Text className="text-2xl font-bold mb-2">Congratulations!</Text>
            <Text className="text-lg text-gray-600 mb-4">
              You solved the puzzle!
            </Text>
            <Text className="text-xl font-mono mb-6">{formatTime(timer)}</Text>
            <Pressable
              onPress={() => {
                setShowWinModal(false);
                startNewGame();
              }}
              className="bg-blue-500 px-6 py-3 rounded-lg w-full"
            >
              <Text className="text-white font-bold text-center text-lg">
                New Game
              </Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

export default SudokuGame;
