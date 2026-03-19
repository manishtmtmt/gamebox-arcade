import React from "react";
import { StyleSheet, View } from "react-native";
import { CardItem, GameMode, MODE_CONFIGS } from "../../app/types/memory";
import MemoryCard from "./MemoryCard";

interface MemoryBoardProps {
  deck: CardItem[];
  mode: GameMode;
  flippedIds: string[];
  matchedIds: Set<string>;
  onCardPress: (card: CardItem) => void;
  shakingIds: string[];
  pulsingIds: string[];
}

const MemoryBoard: React.FC<MemoryBoardProps> = ({
  deck,
  mode,
  flippedIds,
  matchedIds,
  onCardPress,
  shakingIds,
  pulsingIds,
}) => {
  const config = MODE_CONFIGS[mode];
  const columns = config.cols;

  // Split deck into rows
  const rows: CardItem[][] = [];
  for (let i = 0; i < deck.length; i += columns) {
    rows.push(deck.slice(i, i + columns));
  }
  return (
    <View style={styles.container}>
      {rows.map((row, rowIndex) => (
        <View key={rowIndex} style={styles.row}>
          {row.map((card) => {
            const isFlipped = flippedIds.includes(card.id);
            const isMatched = matchedIds.has(card.id);
            const shouldShake = shakingIds.includes(card.id);
            const shouldPulse = pulsingIds.includes(card.id);

            return (
              <View key={card.id} style={styles.cardWrapper}>
                <MemoryCard
                  card={card}
                  isFlipped={isFlipped}
                  isMatched={isMatched}
                  onPress={onCardPress}
                  shouldShake={shouldShake}
                  shouldPulse={shouldPulse}
                />
              </View>
            );
          })}
        </View>
      ))}
    </View>
  );
};

export default MemoryBoard;

const styles = StyleSheet.create({
  container: {
    width: "100%",
    paddingHorizontal: 8,
    justifyContent: "center",
  },
  row: {
    flexDirection: "row",
    justifyContent: "center",
    marginBottom: 12,
  },
  cardWrapper: {
    flex: 1,
    maxWidth: 100,
  },
});
