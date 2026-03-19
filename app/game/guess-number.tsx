import GuessNumberPad from "@/components/guess-number/GuessNumberPad";
import { GuessRow } from "@/components/guess-number/GuessRow";
import {
  evaluateGuess,
  generateSecretCode,
  stringArrayToNumbers,
} from "@/utils/guessNumber";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  Modal,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type GameStatus = "playing" | "won" | "lost";

export default function GuessNumberScreen() {
  const router = useRouter();
  const [secretCode, setSecretCode] = useState<number[]>([]);
  const [guesses, setGuesses] = useState<string[][]>(
    Array(8)
      .fill(null)
      .map(() => Array(4).fill("")),
  );
  const [hints, setHints] = useState<{ green: number; blue: number }[]>(
    Array(8).fill(null),
  );
  const [activeRow, setActiveRow] = useState(0);
  const [gameStatus, setGameStatus] = useState<GameStatus>("playing");
  const [showHowToPlay, setShowHowToPlay] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [history, setHistory] = useState<number[]>([]);
  const [selectedCellIndex, setSelectedCellIndex] = useState(0);

  // Initialize game
  useEffect(() => {
    startNewGame();
  }, []);

  const startNewGame = () => {
    const newSecret = generateSecretCode();
    setSecretCode(newSecret);
    setGuesses(
      Array(8)
        .fill(null)
        .map(() => Array(4).fill("")),
    );
    setHints(Array(8).fill(null));
    setActiveRow(0);
    setGameStatus("playing");
    setShowResult(false);
    setHistory([]);
    setSelectedCellIndex(0);
  };

  const handleNumberPress = (num: number) => {
    if (gameStatus !== "playing") return;

    const currentRow = guesses[activeRow];

    // Fill the selected cell if it's empty
    if (currentRow[selectedCellIndex] === "") {
      const newGuesses = guesses.map((row, idx) =>
        idx === activeRow ? [...row] : row,
      );
      newGuesses[activeRow][selectedCellIndex] = String(num);
      setGuesses(newGuesses);

      // Save cell index to history for undo
      setHistory([...history, selectedCellIndex]);

      // Auto-advance to next empty cell
      const nextEmptyIndex = newGuesses[activeRow].findIndex(
        (cell) => cell === "",
      );
      if (nextEmptyIndex !== -1) {
        setSelectedCellIndex(nextEmptyIndex);
      }

      // Check if row is complete
      if (newGuesses[activeRow].every((cell) => cell !== "")) {
        submitRow(newGuesses[activeRow], activeRow);
      }
    }
  };

  const submitRow = (row: string[], rowIndex: number) => {
    const guessNumbers = stringArrayToNumbers(row);
    const result = evaluateGuess(secretCode, guessNumbers);

    // Update hints
    const newHints = [...hints];
    newHints[rowIndex] = result;
    setHints(newHints);

    // Check win condition (all 4 green)
    if (result.green === 4) {
      setGameStatus("won");
      setShowResult(true);
      return;
    }

    // Check loss condition (last row filled without win)
    if (rowIndex === 7) {
      setGameStatus("lost");
      setShowResult(true);
      return;
    }

    // Move to next row
    const nextRow = rowIndex + 1;
    setActiveRow(nextRow);
    setSelectedCellIndex(0);
    setHistory([]);
  };

  const handleCellPress = (rowIndex: number, cellIndex: number) => {
    if (rowIndex === activeRow) {
      setSelectedCellIndex(cellIndex);
    }
  };

  const goHome = () => {
    router.replace("/");
  };

  const handleUndo = () => {
    if (history.length === 0) return;

    const newHistory = [...history];
    const cellIndexToUndo = newHistory.pop();

    if (cellIndexToUndo !== undefined) {
      const newGuesses = guesses.map((row, idx) => {
        if (idx === activeRow) {
          const updatedRow = [...row];
          updatedRow[cellIndexToUndo] = "";
          return updatedRow;
        }
        return row;
      });
      setGuesses(newGuesses);
      setHistory(newHistory);
      setSelectedCellIndex(cellIndexToUndo);
    }
  };

  const handleClearRow = () => {
    const newGuesses = guesses.map((row, idx) =>
      idx === activeRow ? Array(4).fill("") : row,
    );
    setGuesses(newGuesses);
    setHistory([]);
    setSelectedCellIndex(0);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />

      {/* Header/Navbar */}
      <View style={styles.header}>
        <TouchableOpacity onPress={goHome} style={styles.backButton}>
          <Text style={styles.backButtonText}>← Back</Text>
        </TouchableOpacity>

        <Text style={styles.title}>Guess The Number</Text>

        <View style={styles.headerRightContainer}>
          <TouchableOpacity
            onPress={() => setShowHowToPlay(true)}
            style={styles.helpButton}
          >
            <Text style={styles.helpButtonText}>?</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={startNewGame} style={styles.newGameButton}>
            <Text style={styles.newGameButtonText}>Restart</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Game Grid and Pad Container */}
      <View style={styles.gameContainer}>
        {/* Game Grid */}
        <ScrollView
          style={styles.gridContainer}
          contentContainerStyle={styles.gridContent}
          showsVerticalScrollIndicator={false}
        >
          {[0, 1, 2, 3, 4, 5, 6, 7].map((rowIndex) => {
            const isActive = rowIndex === activeRow && gameStatus === "playing";
            return (
              <GuessRow
                key={`row-${rowIndex}`}
                rowIndex={rowIndex}
                rowValues={guesses[rowIndex]}
                hints={hints[rowIndex]}
                isActive={isActive}
                selectedCellIndex={isActive ? selectedCellIndex : undefined}
                onCellPress={handleCellPress}
              />
            );
          })}
        </ScrollView>

        {/* Number Pad */}
        <GuessNumberPad
          onNumberPress={handleNumberPress}
          onUndo={handleUndo}
          onClearRow={handleClearRow}
          canUndo={history.length > 0}
        />
      </View>

      {/* How To Play Modal */}
      <Modal
        visible={showHowToPlay}
        transparent
        animationType="fade"
        onRequestClose={() => setShowHowToPlay(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <TouchableOpacity
              onPress={() => setShowHowToPlay(false)}
              style={styles.modalCloseButton}
              accessibilityLabel="Close"
            >
              <Text style={styles.modalCloseText}>✕</Text>
            </TouchableOpacity>
            <Text style={styles.modalTitle}>How To Play</Text>

            <Text style={styles.modalSectionTitle}>Rules:</Text>
            <Text style={styles.modalText}>
              • Guess the 4-digit secret code{"\n"}• Each digit is unique{"\n"}•
              You have 8 attempts{"\n"}• Fill each row left to right
            </Text>

            <Text style={styles.modalSectionTitle}>Hint Indicators:</Text>
            <View style={styles.hintExplanation}>
              <View style={[styles.hintCircle, styles.hintGreen]} />
              <Text style={styles.hintText}>
                Green: Correct digit in correct position
              </Text>
            </View>
            <View style={styles.hintExplanation}>
              <View style={[styles.hintCircle, styles.hintBlue]} />
              <Text style={styles.hintText}>
                Blue: Correct digit but wrong position
              </Text>
            </View>

            <TouchableOpacity
              onPress={() => setShowHowToPlay(false)}
              style={styles.closeButton}
            >
              <Text style={styles.closeButtonText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Result Modal */}
      <Modal
        visible={showResult}
        transparent
        animationType="fade"
        onRequestClose={() => {}}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <TouchableOpacity
              onPress={() => setShowResult(false)}
              style={styles.modalCloseButton}
              accessibilityLabel="Close"
            >
              <Text style={styles.modalCloseText}>✕</Text>
            </TouchableOpacity>
            {gameStatus === "won" ? (
              <>
                <Text style={styles.resultEmoji}>🎉</Text>
                <Text style={styles.resultTitle}>You Won!</Text>
                <Text style={styles.resultMessage}>
                  You guessed the code correctly!
                </Text>
                <Text style={styles.resultMessage}>
                  Secret code:{" "}
                  <Text style={styles.secretCode}>{secretCode.join("")}</Text>
                </Text>
              </>
            ) : (
              <>
                <Text style={styles.resultEmoji}>😞</Text>
                <Text style={styles.resultTitle}>You Lost!</Text>
                <Text style={styles.resultMessage}>
                  The secret code was:{" "}
                  <Text style={styles.secretCode}>{secretCode.join("")}</Text>
                </Text>
              </>
            )}

            <View style={styles.resultButtonContainer}>
              <TouchableOpacity
                onPress={goHome}
                style={[styles.resultButton, styles.exitButton]}
              >
                <Text style={styles.exitButtonText}>Exit</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={startNewGame}
                style={[styles.resultButton, styles.playAgainButton]}
              >
                <Text style={styles.playAgainButtonText}>Play Again</Text>
              </TouchableOpacity>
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
    backgroundColor: "#fff",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#e5e7eb",
  },
  backButton: {
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  backButtonText: {
    fontSize: 16,
    color: "#2563eb",
    fontWeight: "600",
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
    color: "#1f2937",
    flex: 1,
    textAlign: "center",
  },
  headerRightContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  helpButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#e0e7ff",
    justifyContent: "center",
    alignItems: "center",
  },
  helpButtonText: {
    fontSize: 18,
    fontWeight: "600",
    color: "#4f46e5",
  },
  newGameButton: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: "#2563eb",
    borderRadius: 8,
  },
  newGameButtonText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#fff",
  },
  gameContainer: {
    flex: 1,
  },
  gridContainer: {
    flex: 1,
  },
  gridContent: {
    paddingVertical: 16,
    paddingBottom: 16,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContent: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 24,
    width: "85%",
    maxWidth: 400,
  },
  modalCloseButton: {
    position: "absolute",
    top: 10,
    right: 10,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "#f3f4f6",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1,
  },
  modalCloseText: {
    fontSize: 16,
    fontWeight: "700",
    color: "#374151",
    lineHeight: 18,
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: "#1f2937",
    marginBottom: 16,
    textAlign: "center",
  },
  modalSectionTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#374151",
    marginTop: 12,
    marginBottom: 8,
  },
  modalText: {
    fontSize: 14,
    color: "#4b5563",
    lineHeight: 20,
  },
  hintExplanation: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginVertical: 8,
  },
  hintCircle: {
    width: 16,
    height: 16,
    borderRadius: 8,
  },
  hintGreen: {
    backgroundColor: "#22c55e",
  },
  hintBlue: {
    backgroundColor: "#3b82f6",
  },
  hintText: {
    fontSize: 13,
    color: "#4b5563",
    flex: 1,
  },
  closeButton: {
    marginTop: 20,
    paddingVertical: 12,
    paddingHorizontal: 24,
    backgroundColor: "#e5e7eb",
    borderRadius: 8,
    alignItems: "center",
  },
  closeButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1f2937",
  },
  resultEmoji: {
    fontSize: 60,
    textAlign: "center",
    marginBottom: 12,
  },
  resultTitle: {
    fontSize: 26,
    fontWeight: "700",
    color: "#1f2937",
    textAlign: "center",
    marginBottom: 8,
  },
  resultMessage: {
    fontSize: 15,
    color: "#4b5563",
    textAlign: "center",
    marginBottom: 20,
  },
  secretCode: {
    fontWeight: "700",
    fontSize: 18,
    color: "#2563eb",
  },
  resultButtonContainer: {
    flexDirection: "row",
    gap: 12,
    marginTop: 20,
  },
  resultButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: "center",
  },
  exitButton: {
    backgroundColor: "#e5e7eb",
  },
  exitButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1f2937",
  },
  playAgainButton: {
    backgroundColor: "#2563eb",
  },
  playAgainButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#fff",
  },
});
