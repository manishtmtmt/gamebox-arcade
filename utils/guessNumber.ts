/**
 * Generates a random 4-digit secret code with unique digits
 * First digit can be 0
 */
export function generateSecretCode(): number[] {
  const digits = Array.from({ length: 10 }, (_, i) => i); // [0, 1, 2, ..., 9]
  const shuffled: number[] = [];

  // Fisher-Yates shuffle to get random unique digits
  for (let i = digits.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [digits[i], digits[j]] = [digits[j], digits[i]];
  }

  // Take first 4 digits
  return digits.slice(0, 4);
}

/**
 * Evaluates a guess against the secret code
 * Returns counts of green (correct position) and blue (exists but wrong position)
 */
export function evaluateGuess(
  secret: number[],
  guess: number[],
): { green: number; blue: number } {
  let green = 0;
  let blue = 0;

  // Track which secret digits have been matched
  const secretUsed = new Array(4).fill(false);
  const guessMatched = new Array(4).fill(false);

  // First pass: count greens (correct position)
  for (let i = 0; i < 4; i++) {
    if (guess[i] === secret[i]) {
      green++;
      secretUsed[i] = true;
      guessMatched[i] = true;
    }
  }

  // Second pass: count blues (exists but wrong position)
  for (let i = 0; i < 4; i++) {
    if (!guessMatched[i]) {
      // This guess digit hasn't been matched as green
      for (let j = 0; j < 4; j++) {
        if (!secretUsed[j] && guess[i] === secret[j]) {
          blue++;
          secretUsed[j] = true;
          break;
        }
      }
    }
  }

  return { green, blue };
}

/**
 * Checks if all digits in the array are unique
 */
export function isUniqueDigits(guess: number[]): boolean {
  const set = new Set(guess);
  return set.size === guess.length;
}

/**
 * Converts string array to number array
 */
export function stringArrayToNumbers(arr: string[]): number[] {
  return arr.map((s) => parseInt(s, 10));
}
