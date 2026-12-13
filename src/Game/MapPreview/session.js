import { roundsPerBoard } from "../../data/campaign/settings.js";
import { startingCoins } from "../../data/campaign/progress.js";

export function session(board, round, rich) {
  const wave = (board - 1) * roundsPerBoard + round;
  return {
    round: wave,
    coins: rich ? 5000 : startingCoins(wave),
    score: 0,
    checkpoint: { escaped: 0, placements: {}, angles: {}, unlockedShips: [] },
  };
}
