import { BoardState, Position } from "@/types/queens";

/**
 * Generate random connected regions for the Queens board
 * @param size Board size (default 8)
 * @returns 2D array where each cell contains its region ID
 */
export function generateRegions(size: number = 8): number[][] {
  const regionCount = 8; // Always 8 regions (one queen per region)
  const regions: number[][] = Array(size)
    .fill(null)
    .map(() => Array(size).fill(-1));

  // Pick random seed cells for each region
  const seeds: Position[] = [];
  for (let i = 0; i < regionCount; i++) {
    let row: number, col: number;
    do {
      row = Math.floor(Math.random() * size);
      col = Math.floor(Math.random() * size);
    } while (regions[row][col] !== -1);

    regions[row][col] = i;
    seeds.push({ row, col });
  }

  // Grow regions iteratively to ensure connectivity
  let unassignedCount = size * size - regionCount;

  while (unassignedCount > 0) {
    let madeProgress = false;

    // Shuffle the order we check regions to add randomness
    const regionOrder = Array.from({ length: regionCount }, (_, i) => i);
    shuffleArray(regionOrder);

    for (const regionId of regionOrder) {
      // Find all cells in this region
      const regionCells: Position[] = [];
      for (let r = 0; r < size; r++) {
        for (let c = 0; c < size; c++) {
          if (regions[r][c] === regionId) {
            regionCells.push({ row: r, col: c });
          }
        }
      }

      // Find all unassigned neighbors of this region
      const neighbors: Position[] = [];
      for (const cell of regionCells) {
        const adjacentCells = getAdjacentCells(cell.row, cell.col, size);
        for (const adj of adjacentCells) {
          if (
            regions[adj.row][adj.col] === -1 &&
            !neighbors.some((n) => n.row === adj.row && n.col === adj.col)
          ) {
            neighbors.push(adj);
          }
        }
      }

      // Randomly add one neighbor to this region
      if (neighbors.length > 0) {
        const randomNeighbor =
          neighbors[Math.floor(Math.random() * neighbors.length)];
        regions[randomNeighbor.row][randomNeighbor.col] = regionId;
        unassignedCount--;
        madeProgress = true;
      }
    }

    // Safety check: if no progress was made, force assign remaining cells
    if (!madeProgress && unassignedCount > 0) {
      for (let r = 0; r < size; r++) {
        for (let c = 0; c < size; c++) {
          if (regions[r][c] === -1) {
            const adjacentRegions = getAdjacentRegions(r, c, regions, size);
            regions[r][c] = adjacentRegions.length > 0 ? adjacentRegions[0] : 0;
            unassignedCount--;
          }
        }
      }
    }
  }

  return regions;
}

function getAdjacentCells(row: number, col: number, size: number): Position[] {
  const directions = [
    [-1, 0],
    [1, 0],
    [0, -1],
    [0, 1],
  ];
  const adjacent: Position[] = [];

  for (const [dr, dc] of directions) {
    const nr = row + dr;
    const nc = col + dc;
    if (nr >= 0 && nr < size && nc >= 0 && nc < size) {
      adjacent.push({ row: nr, col: nc });
    }
  }

  return adjacent;
}

function getAdjacentRegions(
  row: number,
  col: number,
  regions: number[][],
  size: number,
): number[] {
  const directions = [
    [-1, 0],
    [1, 0],
    [0, -1],
    [0, 1],
  ];
  const adjacentRegions = new Set<number>();

  for (const [dr, dc] of directions) {
    const nr = row + dr;
    const nc = col + dc;
    if (
      nr >= 0 &&
      nr < size &&
      nc >= 0 &&
      nc < size &&
      regions[nr][nc] !== -1
    ) {
      adjacentRegions.add(regions[nr][nc]);
    }
  }

  return Array.from(adjacentRegions);
}

function shuffleArray<T>(array: T[]): void {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
}

/**
 * Create an empty board state
 */
export function createEmptyBoard(size: number = 8): BoardState {
  return Array(size)
    .fill(null)
    .map(() => Array(size).fill("empty"));
}

/**
 * Get all queen positions from the board
 */
export function getQueens(boardState: BoardState): Position[] {
  const queens: Position[] = [];
  for (let row = 0; row < boardState.length; row++) {
    for (let col = 0; col < boardState[row].length; col++) {
      if (boardState[row][col] === "queen") {
        queens.push({ row, col });
      }
    }
  }
  return queens;
}

/**
 * Get all X-marked positions from the board
 */
export function getMarkedX(boardState: BoardState): Position[] {
  const marked: Position[] = [];
  for (let row = 0; row < boardState.length; row++) {
    for (let col = 0; col < boardState[row].length; col++) {
      if (boardState[row][col] === "x") {
        marked.push({ row, col });
      }
    }
  }
  return marked;
}

/**
 * Check if a queen can be placed at the given position
 */
export function canPlaceQueen(
  row: number,
  col: number,
  boardState: BoardState,
  regions: number[][],
): boolean {
  const queens = getQueens(boardState);
  const currentRegion = regions[row][col];

  // Check if current cell is marked as X
  if (boardState[row][col] === "x") {
    return false;
  }

  // Check row and column
  for (const queen of queens) {
    if (queen.row === row || queen.col === col) {
      return false;
    }

    // Check immediate diagonals only (1 step)
    const rowDiff = Math.abs(queen.row - row);
    const colDiff = Math.abs(queen.col - col);
    if (rowDiff === 1 && colDiff === 1) {
      return false;
    }

    // Check region
    if (regions[queen.row][queen.col] === currentRegion) {
      return false;
    }
  }

  return true;
}

/**
 * Get all cells that are blocked for queen placement
 */
export function getBlockedCells(
  boardState: BoardState,
  regions: number[][],
): Set<string> {
  const blocked = new Set<string>();
  const queens = getQueens(boardState);
  const size = boardState.length;

  for (const queen of queens) {
    const { row, col } = queen;
    const regionId = regions[row][col];

    // Block entire row and column
    for (let i = 0; i < size; i++) {
      blocked.add(`${row},${i}`);
      blocked.add(`${i},${col}`);
    }

    // Block immediate diagonals (1 step only)
    const diagonals = [
      [row - 1, col - 1],
      [row - 1, col + 1],
      [row + 1, col - 1],
      [row + 1, col + 1],
    ];

    for (const [r, c] of diagonals) {
      if (r >= 0 && r < size && c >= 0 && c < size) {
        blocked.add(`${r},${c}`);
      }
    }

    // Block entire region
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        if (regions[r][c] === regionId) {
          blocked.add(`${r},${c}`);
        }
      }
    }
  }

  return blocked;
}

/**
 * Check if the puzzle is solved
 */
export function isSolved(boardState: BoardState, regions: number[][]): boolean {
  const queens = getQueens(boardState);

  // Must have exactly 8 queens
  if (queens.length !== 8) {
    return false;
  }

  // Check all constraints
  const rows = new Set<number>();
  const cols = new Set<number>();
  const regionIds = new Set<number>();

  for (const queen of queens) {
    const { row, col } = queen;

    // Check unique row and column
    if (rows.has(row) || cols.has(col)) {
      return false;
    }
    rows.add(row);
    cols.add(col);

    // Check unique region
    const regionId = regions[row][col];
    if (regionIds.has(regionId)) {
      return false;
    }
    regionIds.add(regionId);

    // Check immediate diagonals with other queens
    for (const other of queens) {
      if (other.row === row && other.col === col) continue;

      const rowDiff = Math.abs(other.row - row);
      const colDiff = Math.abs(other.col - col);
      if (rowDiff === 1 && colDiff === 1) {
        return false;
      }
    }
  }

  return true;
}

/**
 * Get all cells that have conflicts (violate queen placement rules)
 */
export function getConflictingCells(
  boardState: BoardState,
  regions: number[][],
): Set<string> {
  const conflicting = new Set<string>();
  const queens = getQueens(boardState);
  const size = boardState.length;

  for (let i = 0; i < queens.length; i++) {
    const queen1 = queens[i];

    for (let j = i + 1; j < queens.length; j++) {
      const queen2 = queens[j];

      // Check if queens conflict
      const sameRow = queen1.row === queen2.row;
      const sameCol = queen1.col === queen2.col;
      const sameRegion =
        regions[queen1.row][queen1.col] === regions[queen2.row][queen2.col];

      // Check immediate diagonal
      const rowDiff = Math.abs(queen1.row - queen2.row);
      const colDiff = Math.abs(queen1.col - queen2.col);
      const immediateDiagonal = rowDiff === 1 && colDiff === 1;

      if (sameRow || sameCol || sameRegion || immediateDiagonal) {
        conflicting.add(`${queen1.row},${queen1.col}`);
        conflicting.add(`${queen2.row},${queen2.col}`);
      }
    }
  }

  return conflicting;
}

/**
 * Get highlighted cells (row and column of queens)
 */
export function getHighlightedCells(boardState: BoardState): Set<string> {
  const highlighted = new Set<string>();
  const queens = getQueens(boardState);
  const size = boardState.length;

  for (const queen of queens) {
    const { row, col } = queen;

    // Highlight row and column
    for (let i = 0; i < size; i++) {
      highlighted.add(`${row},${i}`);
      highlighted.add(`${i},${col}`);
    }
  }

  return highlighted;
}

/**
 * Get region color based on region ID
 */
export function getRegionColor(regionId: number): string {
  const colors = [
    "#D4A574", // light brown
    "#8CBFD4", // light blue-gray
    "#A8D4A5", // light green
    "#D4C4A8", // light tan
    "#B4A8D4", // light lavender
    "#D4A5C4", // light rose
    "#A5D4D4", // light cyan
    "#D4D4A8", // light olive
    "#E8B4A8", // light coral
    "#C4B4E8", // light purple
    "#A8D4B8", // light mint
    "#D4A5B8", // light mauve
    "#C4D4A5", // light yellow-green
    "#A8C4D4", // light sky-blue
  ];

  return colors[regionId % colors.length];
}
