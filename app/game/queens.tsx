import HowToPlayModal from "@/components/queens/HowToPlayModal";
import QueensBoard from "@/components/queens/QueensBoard";
import { BoardState, GameStatus } from "@/types/queens";
import {
  createEmptyBoard,
  generateRegions,
  getQueens,
  isSolved,
} from "@/utils/queens";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { Modal, Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function QueensGame() {
  const router = useRouter();

  const [boardState, setBoardState] = useState<BoardState>(() =>
    createEmptyBoard(),
  );
  const [history, setHistory] = useState<BoardState[]>([createEmptyBoard()]);
  const [regions, setRegions] = useState<number[][]>(() => generateRegions());
  const [gameStatus, setGameStatus] = useState<GameStatus>("playing");
  const [showHowToPlay, setShowHowToPlay] = useState(false);
  const [showWinModal, setShowWinModal] = useState(false);

  const queensCount = getQueens(boardState).length;

  // Check for win condition
  useEffect(() => {
    if (isSolved(boardState, regions)) {
      setGameStatus("won");
      setShowWinModal(true);
    }
  }, [boardState, regions]);

  const handleNewGame = () => {
    setGameStatus("playing");
    setShowWinModal(false);
    const emptyBoard = createEmptyBoard();
    const newRegions = generateRegions();
    setBoardState(emptyBoard);
    setHistory([emptyBoard]);
    setRegions(newRegions);
  };

  const handleCellPress = (
    row: number,
    col: number,
    newState: "x" | "queen" | "empty",
  ) => {
    if (gameStatus === "won") return;

    const newBoard = boardState.map((r, rowIndex) =>
      r.map((cell, colIndex) => {
        if (rowIndex === row && colIndex === col) {
          return newState;
        }
        return cell;
      }),
    );

    setBoardState(newBoard);
    setHistory([...history, newBoard]);
  };

  const handleUndo = () => {
    if (history.length > 1) {
      const newHistory = history.slice(0, -1);
      setHistory(newHistory);
      setBoardState(newHistory[newHistory.length - 1]);
    }
  };

  const handleClear = () => {
    const emptyBoard = createEmptyBoard();
    setBoardState(emptyBoard);
    setHistory([emptyBoard]);
  };

  const handleBack = () => {
    router.push("/");
  };

  const handleExit = () => {
    router.push("/");
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={handleBack} style={styles.backButton}>
          <Text style={styles.backButtonText}>← Back</Text>
        </Pressable>

        <Text style={styles.title}>Queens</Text>

        <View style={styles.headerButtons}>
          <Pressable onPress={handleNewGame} style={styles.newGameButton}>
            <Text style={styles.newGameButtonText}>New Game</Text>
          </Pressable>

          <Pressable
            onPress={() => setShowHowToPlay(true)}
            style={styles.helpButton}
          >
            <Text style={styles.helpButtonText}>?</Text>
          </Pressable>
        </View>
      </View>

      {/* Queens Counter */}
      <View style={styles.counter}>
        <Text style={styles.counterText}>Queens placed: {queensCount}/8</Text>
      </View>

      {/* Game Board */}
      <View style={styles.boardContainer}>
        <QueensBoard
          boardState={boardState}
          regions={regions}
          gameStatus={gameStatus}
          onCellPress={handleCellPress}
          onInvalidMove={() => {}}
        />

        {/* Action Buttons */}
        <View style={styles.actionButtonsContainer}>
          <Pressable
            onPress={handleUndo}
            style={[
              styles.actionButton,
              history.length <= 1 && styles.buttonDisabled,
            ]}
            disabled={history.length <= 1}
          >
            <Text style={styles.actionButtonText}>↶ Undo</Text>
          </Pressable>

          <Pressable onPress={handleClear} style={styles.actionButton}>
            <Text style={styles.actionButtonText}>Clear</Text>
          </Pressable>
        </View>
      </View>

      {/* How to Play Modal */}
      <HowToPlayModal
        visible={showHowToPlay}
        onClose={() => setShowHowToPlay(false)}
      />

      {/* Win Modal */}
      <Modal
        visible={showWinModal}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowWinModal(false)}
      >
        <View style={styles.winOverlay}>
          <View style={styles.winModal}>
            <Pressable
              onPress={() => setShowWinModal(false)}
              style={styles.modalCloseButton}
            >
              <Text style={styles.modalCloseText}>×</Text>
            </Pressable>
            <Text style={styles.winEmoji}>🎉</Text>
            <Text style={styles.winTitle}>Victory!</Text>
            <Text style={styles.winMessage}>
              You placed all queens correctly!
            </Text>

            <View style={styles.winButtons}>
              <Pressable
                style={[styles.winButton, styles.playAgainButton]}
                onPress={handleNewGame}
              >
                <Text style={styles.playAgainButtonText}>Play Again</Text>
              </Pressable>

              <Pressable
                style={[styles.winButton, styles.exitButton]}
                onPress={handleExit}
              >
                <Text style={styles.exitButtonText}>Exit</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#e0e0e0",
  },
  backButton: {
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  backButtonText: {
    fontSize: 16,
    color: "#007AFF",
    fontWeight: "500",
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#1a1a1a",
  },
  headerButtons: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  actionButton: {
    paddingVertical: 8,
    paddingHorizontal: 10,
    backgroundColor: "#6c757d",
    borderRadius: 6,
  },
  actionButtonText: {
    fontSize: 12,
    color: "#fff",
    fontWeight: "600",
  },
  buttonDisabled: {
    opacity: 0.5,
  },
  newGameButton: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: "#007AFF",
    borderRadius: 6,
  },
  newGameButtonText: {
    fontSize: 14,
    color: "#fff",
    fontWeight: "600",
  },
  helpButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#007AFF",
    justifyContent: "center",
    alignItems: "center",
  },
  helpButtonText: {
    fontSize: 18,
    color: "#fff",
    fontWeight: "bold",
  },
  counter: {
    paddingVertical: 16,
    alignItems: "center",
  },
  counterText: {
    fontSize: 18,
    fontWeight: "600",
    color: "#333",
  },
  boardContainer: {
    flex: 1,
    gap: 12,
    paddingVertical: 20,
  },
  actionButtonsContainer: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 12,
    paddingHorizontal: 16,
    paddingBottom: 20,
  },
  winOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.7)",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  winModal: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 32,
    alignItems: "center",
    maxWidth: 400,
    width: "100%",
  },
  winEmoji: {
    fontSize: 64,
    marginBottom: 16,
  },
  winTitle: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#1a1a1a",
    marginBottom: 12,
  },
  winMessage: {
    fontSize: 16,
    color: "#555",
    textAlign: "center",
    marginBottom: 24,
  },
  winButtons: {
    flexDirection: "row",
    gap: 12,
    width: "100%",
  },
  winButton: {
    flex: 1,
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 8,
    alignItems: "center",
  },
  playAgainButton: {
    backgroundColor: "#007AFF",
  },
  playAgainButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  exitButton: {
    backgroundColor: "#f0f0f0",
  },
  exitButtonText: {
    color: "#333",
    fontSize: 16,
    fontWeight: "600",
  },
  modalCloseButton: {
    position: "absolute",
    top: 12,
    right: 12,
    width: 32,
    height: 32,
    alignItems: "center",
    justifyContent: "center",
  },
  modalCloseText: {
    fontSize: 24,
    color: "#6B7280",
  },
});
