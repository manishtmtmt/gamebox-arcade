import { CardItem, GameMode, MODE_CONFIGS } from "../app/types/memory";

// Emoji pool for cards (at least 18 unique emojis for hard mode)
const EMOJI_POOL = [
  "🐶",
  "🐱",
  "🐭",
  "🐹",
  "🐰",
  "🦊",
  "🐻",
  "🐼",
  "🐨",
  "🐯",
  "🦁",
  "🐮",
  "🐷",
  "🐸",
  "🐵",
  "🐔",
  "🐧",
  "🐦",
  "🦄",
  "🐝",
  "🐛",
  "🦋",
  "🐌",
  "🐞",
];

/**
 * Fisher-Yates shuffle algorithm
 */
export function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

/**
 * Generate a shuffled deck of cards for the given game mode
 */
export function generateDeck(mode: GameMode): CardItem[] {
  const config = MODE_CONFIGS[mode];
  const pairsNeeded = config.pairs;

  // Select random emojis for this game
  const selectedEmojis = shuffleArray(EMOJI_POOL).slice(0, pairsNeeded);

  // Create pairs
  const deck: CardItem[] = [];
  selectedEmojis.forEach((emoji, index) => {
    const pairId = `pair-${index}`;
    // Create two cards for each emoji
    deck.push({
      id: `${pairId}-a`,
      pairId,
      emoji,
    });
    deck.push({
      id: `${pairId}-b`,
      pairId,
      emoji,
    });
  });

  // Shuffle the deck
  return shuffleArray(deck);
}

/**
 * Check if two cards are a match
 */
export function isMatch(card1: CardItem, card2: CardItem): boolean {
  return card1.pairId === card2.pairId;
}

/**
 * Format time in mm:ss format
 */
export function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
}
