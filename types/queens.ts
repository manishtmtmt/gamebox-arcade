export type CellState = "empty" | "x" | "queen";

export type BoardState = CellState[][];

export type GameStatus = "playing" | "won";

export interface Position {
  row: number;
  col: number;
}

export interface GameState {
  boardState: BoardState;
  regions: number[][];
  regionCount: number;
  gameStatus: GameStatus;
}

export interface CellProps {
  row: number;
  col: number;
  state: CellState;
  regionId: number;
  isHighlighted: boolean;
  isConflicting: boolean;
  isWon: boolean;
  showTopBorder: boolean;
  showBottomBorder: boolean;
  showLeftBorder: boolean;
  showRightBorder: boolean;
  onPress: () => void;
}
