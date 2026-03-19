export interface Game {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export type Grid = number[][];

export type Difficulty = "easy" | "medium" | "hard";

export interface SudokuConfig {
  size: number;
  blockRows: number;
  blockCols: number;
  difficulty: Difficulty;
}
