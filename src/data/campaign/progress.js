import { roundsPerBoard, totalWaves, openingCoins, unlockRounds } from "./settings.js";

export function progress(n) {
  const wave = Math.min(totalWaves, Math.max(1, Math.floor(Number(n) || 1)));
  const boardNumber = Math.min(18, Math.ceil(wave / roundsPerBoard));
  const roundNumber = wave - (boardNumber - 1) * roundsPerBoard;
  return { boardNumber, roundNumber };
}

export function preview(state) {
  return Math.min(totalWaves, state.wave + (state.completed ? 1 : 0));
}

export function transition(state) {
  return state.completed && state.wave <= 510 && state.wave % roundsPerBoard === 0;
}

export function startingCoins(wave) {
  if (wave >= 61) return 210;
  return openingCoins + (progress(wave).boardNumber - 1) * 2;
}

export function unlockAt(index, round, occupied, board) {
  if (board === 1 && index === 7) return 0;
  const required = unlockRounds[index] ?? 1;
  return occupied || round >= required ? 0 : required;
}
