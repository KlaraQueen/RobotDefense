import rounds from "./campaign/index.js";
import buildWave from "./campaign/shared.js";
export { firstWaveBalloonCount } from "./campaign/shared.js";
export const totalWaves = rounds.length;

export default function getWaveConfig(waveNumber) {
  const n = Math.min(totalWaves, Math.max(1, Math.floor(Number(waveNumber) || 1)));
  return buildWave(n, rounds[n - 1]);
}
