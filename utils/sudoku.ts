import { Difficulty, Grid } from "../types";

export const DIFFICULTY_CONFIG: Record<
  Difficulty,
  { size: number; blockRows: number; blockCols: number; cellsToRemove: number }
> = {
  easy: { size: 6, blockRows: 2, blockCols: 3, cellsToRemove: 15 },
  medium: { size: 9, blockRows: 3, blockCols: 3, cellsToRemove: 40 },
  hard: { size: 12, blockRows: 3, blockCols: 4, cellsToRemove: 80 },
};

export function getSubgridInfo(difficulty: Difficulty) {
  const config = DIFFICULTY_CONFIG[difficulty];
  return {
    size: config.size,
    blockRows: config.blockRows,
    blockCols: config.blockCols,
  };
}

// Create an empty grid
export function createEmptyGrid(size: number): Grid {
  return Array(size)
    .fill(0)
    .map(() => Array(size).fill(0));
}

// Check if a number is valid at a given position
function isValidPlacement(
  grid: Grid,
  row: number,
  col: number,
  num: number,
  blockRows: number,
  blockCols: number,
): boolean {
  const size = grid.length;

  // Check row
  for (let c = 0; c < size; c++) {
    if (grid[row][c] === num) return false;
  }

  // Check column
  for (let r = 0; r < size; r++) {
    if (grid[r][col] === num) return false;
  }

  // Check subgrid
  const startRow = Math.floor(row / blockRows) * blockRows;
  const startCol = Math.floor(col / blockCols) * blockCols;
  for (let r = startRow; r < startRow + blockRows; r++) {
    for (let c = startCol; c < startCol + blockCols; c++) {
      if (grid[r][c] === num) return false;
    }
  }

  return true;
}

// Solve Sudoku using backtracking
function solveSudoku(
  grid: Grid,
  blockRows: number,
  blockCols: number,
): boolean {
  const size = grid.length;

  for (let row = 0; row < size; row++) {
    for (let col = 0; col < size; col++) {
      if (grid[row][col] === 0) {
        const numbers = Array.from({ length: size }, (_, i) => i + 1);
        // Shuffle for randomness
        for (let i = numbers.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [numbers[i], numbers[j]] = [numbers[j], numbers[i]];
        }

        for (const num of numbers) {
          if (isValidPlacement(grid, row, col, num, blockRows, blockCols)) {
            grid[row][col] = num;

            if (solveSudoku(grid, blockRows, blockCols)) {
              return true;
            }

            grid[row][col] = 0;
          }
        }

        return false;
      }
    }
  }

  return true;
}

// Generate a solved Sudoku grid
export function generateSolvedGrid(difficulty: Difficulty): Grid {
  const config = DIFFICULTY_CONFIG[difficulty];
  const grid = createEmptyGrid(config.size);
  solveSudoku(grid, config.blockRows, config.blockCols);
  return grid;
}

// Create a puzzle by removing cells from a solved grid
export function makePuzzleFromSolution(
  solution: Grid,
  difficulty: Difficulty,
): { puzzle: Grid; fixed: Set<string> } {
  const config = DIFFICULTY_CONFIG[difficulty];
  const size = config.size;
  const puzzle: Grid = solution.map((row) => [...row]);
  const fixed = new Set<string>();

  // Mark all cells as fixed initially
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      fixed.add(`${r}-${c}`);
    }
  }

  // Remove cells
  let cellsRemoved = 0;
  const cellsToRemove = config.cellsToRemove;

  while (cellsRemoved < cellsToRemove) {
    const row = Math.floor(Math.random() * size);
    const col = Math.floor(Math.random() * size);
    const key = `${row}-${col}`;

    if (fixed.has(key)) {
      puzzle[row][col] = 0;
      fixed.delete(key);
      cellsRemoved++;
    }
  }

  return { puzzle, fixed };
}

// Validate conflicts for a specific cell
export function validateConflicts(
  grid: Grid,
  row: number,
  col: number,
  difficulty: Difficulty,
): Set<string> {
  const conflicts = new Set<string>();
  const config = DIFFICULTY_CONFIG[difficulty];
  const { size, blockRows, blockCols } = config;
  const num = grid[row][col];

  if (num === 0) return conflicts;

  // Check row
  for (let c = 0; c < size; c++) {
    if (c !== col && grid[row][c] === num) {
      conflicts.add(`${row}-${c}`);
      conflicts.add(`${row}-${col}`);
    }
  }

  // Check column
  for (let r = 0; r < size; r++) {
    if (r !== row && grid[r][col] === num) {
      conflicts.add(`${r}-${col}`);
      conflicts.add(`${row}-${col}`);
    }
  }

  // Check subgrid
  const startRow = Math.floor(row / blockRows) * blockRows;
  const startCol = Math.floor(col / blockCols) * blockCols;
  for (let r = startRow; r < startRow + blockRows; r++) {
    for (let c = startCol; c < startCol + blockCols; c++) {
      if ((r !== row || c !== col) && grid[r][c] === num) {
        conflicts.add(`${r}-${c}`);
        conflicts.add(`${row}-${col}`);
      }
    }
  }

  return conflicts;
}

// Get all conflicts in the grid
export function getAllConflicts(
  grid: Grid,
  difficulty: Difficulty,
): Set<string> {
  const allConflicts = new Set<string>();
  const size = DIFFICULTY_CONFIG[difficulty].size;

  for (let row = 0; row < size; row++) {
    for (let col = 0; col < size; col++) {
      const conflicts = validateConflicts(grid, row, col, difficulty);
      conflicts.forEach((key) => allConflicts.add(key));
    }
  }

  return allConflicts;
}

// Check if the grid is complete and correct
export function isGridComplete(userGrid: Grid, solutionGrid: Grid): boolean {
  const size = userGrid.length;

  for (let row = 0; row < size; row++) {
    for (let col = 0; col < size; col++) {
      if (userGrid[row][col] !== solutionGrid[row][col]) {
        return false;
      }
    }
  }

  return true;
}

// Check if a row is complete and correct
export function isRowComplete(
  userGrid: Grid,
  solutionGrid: Grid,
  row: number,
): boolean {
  const size = userGrid.length;
  for (let col = 0; col < size; col++) {
    if (userGrid[row][col] !== solutionGrid[row][col]) {
      return false;
    }
  }
  return true;
}

// Check if a column is complete and correct
export function isColComplete(
  userGrid: Grid,
  solutionGrid: Grid,
  col: number,
): boolean {
  const size = userGrid.length;
  for (let row = 0; row < size; row++) {
    if (userGrid[row][col] !== solutionGrid[row][col]) {
      return false;
    }
  }
  return true;
}

// Check if a block is complete and correct
export function isBlockComplete(
  userGrid: Grid,
  solutionGrid: Grid,
  blockRow: number,
  blockCol: number,
  difficulty: Difficulty,
): boolean {
  const config = DIFFICULTY_CONFIG[difficulty];
  const { blockRows, blockCols } = config;
  const startRow = blockRow * blockRows;
  const startCol = blockCol * blockCols;

  for (let r = startRow; r < startRow + blockRows; r++) {
    for (let c = startCol; c < startCol + blockCols; c++) {
      if (userGrid[r][c] !== solutionGrid[r][c]) {
        return false;
      }
    }
  }
  return true;
}
