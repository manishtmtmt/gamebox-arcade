import { router } from "expo-router";
import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import MemoryBoard from "../../components/memory/MemoryBoard";
import ModeSelector from "../../components/memory/ModeSelector";
import { formatTime, generateDeck, isMatch } from "../../utils/memory";
import { CardItem, GameMode, MODE_CONFIGS } from "../types/memory";

export default function MemoryMatchScreen() {
  const [mode, setMode] = useState<GameMode>("easy");
  const [deck, setDeck] = useState<CardItem[]>([]);
  const [flippedIds, setFlippedIds] = useState<string[]>([]);
  const [matchedIds, setMatchedIds] = useState<Set<string>>(new Set());
  const [moves, setMoves] = useState(0);
  const [timerSeconds, setTimerSeconds] = useState(0);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [showWinModal, setShowWinModal] = useState(false);
  const [shakingIds, setShakingIds] = useState<string[]>([]);
  const [pulsingIds, setPulsingIds] = useState<string[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);

  const timerRef = useRef<NodeJS.Timeout | number | null>(null);

  // Initialize game
  const initializeGame = useCallback((gameMode: GameMode) => {
    const newDeck = generateDeck(gameMode);
    setDeck(newDeck);
    setFlippedIds([]);
    setMatchedIds(new Set());
    setMoves(0);
    setTimerSeconds(0);
    setIsTimerRunning(false);
    setShowWinModal(false);
    setShakingIds([]);
    setPulsingIds([]);
    setIsProcessing(false);
  }, []);

  // Initialize on mount and mode change
  useEffect(() => {
    initializeGame(mode);
  }, [mode, initializeGame]);

  // Timer effect
  useEffect(() => {
    if (isTimerRunning) {
      timerRef.current = setInterval(() => {
        setTimerSeconds((prev) => prev + 1);
      }, 1000);
    } else {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    }

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [isTimerRunning]);

  // Check for win condition
  useEffect(() => {
    const totalCards = MODE_CONFIGS[mode].pairs * 2;
    if (matchedIds.size === totalCards && totalCards > 0) {
      setIsTimerRunning(false);
      setTimeout(() => {
        setShowWinModal(true);
      }, 500);
    }
  }, [matchedIds, mode]);

  // Handle two cards flipped
  useEffect(() => {
    if (flippedIds.length === 2 && !isProcessing) {
      setIsProcessing(true);
      setMoves((prev) => prev + 1);

      const [firstId, secondId] = flippedIds;
      const firstCard = deck.find((card) => card.id === firstId);
      const secondCard = deck.find((card) => card.id === secondId);

      if (firstCard && secondCard) {
        if (isMatch(firstCard, secondCard)) {
          // Match found
          setPulsingIds([firstId, secondId]);
          setTimeout(() => {
            setMatchedIds((prev) => new Set([...prev, firstId, secondId]));
            setFlippedIds([]);
            setPulsingIds([]);
            setIsProcessing(false);
          }, 300);
        } else {
          // No match
          setShakingIds([firstId, secondId]);
          setTimeout(() => {
            setFlippedIds([]);
            setShakingIds([]);
            setIsProcessing(false);
          }, 800);
        }
      }
    }
  }, [flippedIds, deck, isProcessing]);

  const handleCardPress = (card: CardItem) => {
    // Prevent interaction if processing or already have 2 cards flipped
    if (isProcessing || flippedIds.length >= 2) {
      return;
    }

    // Start timer on first card flip
    if (!isTimerRunning && moves === 0 && flippedIds.length === 0) {
      setIsTimerRunning(true);
    }

    // Add card to flipped list
    setFlippedIds((prev) => [...prev, card.id]);
  };

  const handleModeChange = (newMode: GameMode) => {
    setMode(newMode);
  };

  const handleNewGame = () => {
    initializeGame(mode);
  };

  const handlePlayAgain = () => {
    setShowWinModal(false);
    initializeGame(mode);
  };

  const handleExit = () => {
    router.push("/");
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerRow}>
            <Pressable
              onPress={() => router.push("/")}
              style={styles.backButton}
            >
              <Text style={styles.backButtonText}>← Back</Text>
            </Pressable>
            <Text style={styles.titleText}>Memory Match</Text>
            <Pressable onPress={handleNewGame} style={styles.newGameButton}>
              <Text style={styles.newGameButtonText}>New Game</Text>
            </Pressable>
          </View>

          {/* Mode Selector */}
          <ModeSelector selectedMode={mode} onModeChange={handleModeChange} />

          {/* Stats */}
          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text style={styles.statLabel}>Moves</Text>
              <Text style={styles.statValue}>{moves}</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statLabel}>Time</Text>
              <Text style={styles.statValue}>{formatTime(timerSeconds)}</Text>
            </View>
          </View>
        </View>

        {/* Game Board */}
        <ScrollView
          contentContainerStyle={{
            flexGrow: 1,
            justifyContent: "center",
            paddingVertical: 20,
          }}
          showsVerticalScrollIndicator={false}
        >
          <MemoryBoard
            deck={deck}
            mode={mode}
            flippedIds={flippedIds}
            matchedIds={matchedIds}
            onCardPress={handleCardPress}
            shakingIds={shakingIds}
            pulsingIds={pulsingIds}
          />
        </ScrollView>

        {/* Win Modal */}
        <Modal
          visible={showWinModal}
          transparent
          animationType="fade"
          onRequestClose={() => setShowWinModal(false)}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.modalCard}>
              <Pressable
                onPress={() => setShowWinModal(false)}
                style={styles.modalCloseButton}
              >
                <Text style={styles.modalCloseText}>×</Text>
              </Pressable>

              <Text style={styles.modalEmoji}>🎉</Text>
              <Text style={styles.modalTitle}>You Win!</Text>

              <View style={styles.modalStatsCard}>
                <View style={styles.modalStatRow}>
                  <Text style={styles.modalStatLabel}>Time:</Text>
                  <Text style={styles.modalStatValue}>
                    {formatTime(timerSeconds)}
                  </Text>
                </View>
                <View style={styles.modalStatRow}>
                  <Text style={styles.modalStatLabel}>Moves:</Text>
                  <Text style={styles.modalStatValue}>{moves}</Text>
                </View>
              </View>

              <View style={styles.modalButtonStack}>
                <Pressable
                  onPress={handlePlayAgain}
                  style={[
                    styles.modalButton,
                    styles.modalPrimaryButton,
                    styles.modalPrimaryButtonSpacing,
                  ]}
                >
                  <Text style={styles.modalPrimaryButtonText}>Play Again</Text>
                </Pressable>
                <Pressable
                  onPress={handleExit}
                  style={[styles.modalButton, styles.modalSecondaryButton]}
                >
                  <Text style={styles.modalSecondaryButtonText}>Exit</Text>
                </Pressable>
              </View>
            </View>
          </View>
        </Modal>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F9FAFB",
  },
  container: {
    flex: 1,
  },
  header: {
    backgroundColor: "#FFFFFF",
    borderBottomWidth: 1,
    borderBottomColor: "#E5E7EB",
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  backButton: {
    flexDirection: "row",
    alignItems: "center",
  },
  backButtonText: {
    fontSize: 18,
    color: "#2563EB",
    fontWeight: "600",
  },
  titleText: {
    fontSize: 24,
    fontWeight: "700",
    color: "#1F2937",
  },
  newGameButton: {
    backgroundColor: "#22C55E",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
  },
  newGameButtonText: {
    color: "#FFFFFF",
    fontWeight: "600",
  },
  statsRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: 12,
  },
  statItem: {
    alignItems: "center",
  },
  statLabel: {
    color: "#6B7280",
    fontSize: 12,
  },
  statValue: {
    fontSize: 24,
    fontWeight: "700",
    color: "#1F2937",
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    alignItems: "center",
    justifyContent: "center",
  },
  modalCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    padding: 24,
    marginHorizontal: 24,
    width: "92%",
    maxWidth: 420,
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
  modalEmoji: {
    fontSize: 32,
    textAlign: "center",
    marginBottom: 12,
  },
  modalTitle: {
    fontSize: 28,
    fontWeight: "700",
    textAlign: "center",
    color: "#1F2937",
    marginBottom: 16,
  },
  modalStatsCard: {
    backgroundColor: "#F3F4F6",
    borderRadius: 16,
    padding: 16,
    marginBottom: 24,
  },
  modalStatRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  modalStatLabel: {
    color: "#6B7280",
    fontSize: 18,
  },
  modalStatValue: {
    color: "#1F2937",
    fontSize: 18,
    fontWeight: "600",
  },
  modalButtonStack: {},
  modalButton: {
    paddingVertical: 16,
    borderRadius: 12,
  },
  modalPrimaryButton: {
    backgroundColor: "#7C3AED",
  },
  modalPrimaryButtonSpacing: {
    marginBottom: 12,
  },
  modalSecondaryButton: {
    backgroundColor: "#E5E7EB",
  },
  modalPrimaryButtonText: {
    color: "#FFFFFF",
    textAlign: "center",
    fontWeight: "700",
    fontSize: 18,
  },
  modalSecondaryButtonText: {
    color: "#374151",
    textAlign: "center",
    fontWeight: "700",
    fontSize: 18,
  },
});
