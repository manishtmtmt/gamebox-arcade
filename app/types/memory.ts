export type GameMode = "easy" | "medium" | "hard";

export interface CardItem {
  id: string; // unique per card
  pairId: string; // same for matching pair
  emoji: string;
}

export interface GameStats {
  moves: number;
  timeSeconds: number;
}

export interface ModeConfig {
  rows: number;
  cols: number;
  pairs: number;
}

export const MODE_CONFIGS: Record<GameMode, ModeConfig> = {
  easy: { rows: 4, cols: 4, pairs: 8 },
  medium: { rows: 4, cols: 5, pairs: 10 },
  hard: { rows: 6, cols: 6, pairs: 18 },
};
