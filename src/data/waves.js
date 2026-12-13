import rounds from "./campaign/index.js";
import { progress } from "./campaign/progress.js";
import buildWave from "./campaign/shared.js";
export const firstWaveBalloonCount = 24;
export { totalWaves } from "./campaign/settings.js";

// Percentage reduction of spawn spacing, indexed by map and round.
const spacingCuts = [
  [27, 27, 27, 27, 18, 11, 18, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 18, 6, 18, 18, 18, 18, 11, 18, 27, 18, 18, 11],
  [27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 11, 1, 18, 18, 18, 18, 18, 27, 18, 18, 18, 3],
  [27, 27, 27, 27, 27, 27, 27, 27, 11, 18, 27, 27, 18, 6, 11, 27, 18, 11, 11, 3, 18, 18, 18, 11, 11, 18, 18, 18, 11, 11],
  [27, 27, 18, 27, 27, 27, 18, 27, 6, 27, 27, 27, 27, 27, 27, 18, 27, 11, 6, 3, 11, 11, 18, 18, 6, 11, 11, 18, 18, 11],
  [27, 27, 27, 27, 27, 27, 18, 18, 18, 27, 27, 27, 27, 27, 18, 27, 27, 27, 18, 3, 27, 27, 18, 27, 18, 18, 27, 18, 18, 18],
  [27, 18, 3, 27, 27, 27, 27, 27, 27, 6, 1, 6, 27, 27, 3, 27, 27, 18, 18, 3, 18, 18, 18, 11, 11, 18, 27, 18, 18, 11],
  [27, 27, 18, 27, 27, 27, 27, 27, 11, 27, 27, 27, 27, 27, 27, 27, 27, 18, 6, 6, 6, 11, 18, 11, 11, 11, 11, 18, 11, 6],
  [27, 27, 18, 27, 27, 27, 27, 27, 18, 27, 27, 27, 27, 18, 18, 27, 27, 18, 18, 1, 18, 18, 18, 11, 18, 18, 27, 18, 6, 18],
  [27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 11, 27, 27, 18, 27, 11, 11, 11, 3, 11, 18, 11, 11, 11, 18, 11, 11, 11, 6],
  [27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 18, 18, 11, 3, 18, 18, 18, 18, 11, 18, 18, 18, 18, 11],
  [27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 18, 11, 6, 18, 18, 11, 11, 27, 18, 18, 11, 18, 18],
  [27, 27, 27, 27, 27, 27, 27, 27, 18, 27, 27, 27, 27, 27, 27, 27, 18, 18, 6, 6, 11, 18, 18, 18, 18, 18, 18, 18, 18, 18],
  [27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 18, 11, 3, 18, 18, 18, 27, 18, 27, 27, 18, 27, 11],
  [27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 18, 11, 3, 18, 18, 18, 11, 11, 18, 18, 27, 27, 18],
  [27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 6, 6, 6, 27, 27, 18, 18, 1, 18, 18, 18, 18, 18, 27, 27, 27, 18, 18],
  [27, 27, 27, 27, 1, 6, 27, 18, 6, 18, 11, 18, 11, 6, 18, 27, 27, 27, 18, 11, 18, 27, 27, 18, 18, 27, 18, 27, 11, 18],
  [27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 3, 27, 18, 27, 27, 18, 11, 6, 3, 11, 18, 18, 11, 18, 18, 18, 18, 18, 11],
  [27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 18, 18, 6, 18, 18, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27],
];

// The existing 20 authored waves per map serve as templates.
export default function getWaveConfig(waveNumber) {
  const { boardNumber: b, roundNumber: r } = progress(waveNumber);
  const template = Math.min(r, 20);
  const source = rounds[(Math.max(3, b) - 1) * 20 + template - 1];
  const options = { ...source };
  if (b < 3) {
    options.lanes = 1;
    options.interval = Math.round(options.interval * (b === 1 ? 1.32 : 1.24));
    if (r === 1) options.count = 20;
  }
  if (r === 3 || (b === 3 && r < 15 && r > 1)) {
    options.count += 6;
    options.interval = Math.round(options.interval * 0.88);
    options.armor += r === 3 ? 4 : 2;
  }
  if (r > 20) {
    const phase = Math.min(10, r - 20);
    const pulse = (r - 1) % 5;
    options.group = [3, 5, 2, 4, 1][pulse];
    options.style = (r + b) % 4;
    options.count += phase * 2 + pulse;
    options.armor += Math.floor(phase / 2);
    options.interval = Math.round(options.interval * (1.14 - phase * 0.011 - pulse * 0.01));
  }
  if (b === 1 && r >= 3) {
    const pressure = Math.min(1, (r - 2) / 5, Math.max(0.35, 1 - (r - 9) * 0.09));
    options.interval = Math.round(options.interval * (1 - 0.46 * pressure));
    options.armor += Math.round(14 * pressure);
  }
  // Per-board tuning reflects lane length and the number of build spots.
  const intensity = [0.13,0.28,0.08,0.15,0.15,0.13,0.15,0.2,0.14,0.12,0.13,0.11,0.13,0.09,0.21,0.2,0.13,0.12][b - 1];
  const ramp = Math.min(1, Math.max(0, (r - (b === 1 ? 8 : 3)) / 6));
  const peak = r % 10 === 0 ? 1.12 : r % 5 === 0 ? 1.05 : 1;
  const finish = b === 18 ? 0 : Math.min(1, Math.max(0, (r - 22) / 8));
  const pressure = intensity * ramp * peak + finish * 0.075;
  options.interval = Math.max(1, Math.round(options.interval * (1 - pressure)));
  options.armor = Math.min(95, options.armor + Math.round(pressure * 25));
  if (r <= 9) {
    const opening = b === 1
      ? [535, 457, 285, 250, 220, 205, 184, 176, 171]
      : b === 2 ? [720, 535, 370, 340, 280, 230, 215, 200, 190] : null;
    if (opening) {
      options.interval = Math.min(options.interval, opening[r - 1]);
      options.armor += [0, 2, 4, 6, 8, 8, 6, 4, 2][r - 1];
    } else {
      const multiplier = [0.83, 0.81, 0.86, 0.86, 0.88, 0.90, 0.93, 0.96, 0.98];
      options.interval = Math.round(options.interval * (b === 16 ? 0.99 : multiplier[r - 1]));
    }
  }
  // Every wave is denser. Longer groups also fund the next upgrades.
  const bonus = r <= 3 ? 0.18 : 0.11;
  options.count += Math.ceil(options.count * bonus);
  const endless = b === 18 && r > 30 ? Math.min(0.10, (r - 30) / 700) : 0;
  const cut = b === 16 ? 0.025 : r <= 8 ? 0.105 : 0.055;
  options.interval = Math.floor(options.interval * (1 - cut - endless));
  const reduction = spacingCuts[b - 1][r - 1] ?? Math.min(32, 27 + Math.floor((r - 100) / 20));
  options.interval = Math.max(1, Math.floor(options.interval * (100 - reduction) / 100));
  const wave = buildWave(waveNumber, options);
  if (r % 5 === 0) {
    const target = Math.min(7, 3 + Math.floor(r / 10));
    const queue = wave.balloons;
    for (let i = 0; i < queue.length; i += 1) {
      if (queue[i] === "vip") queue[i] = "armoredFive";
    }
    for (let i = 1; i <= target; i += 1) {
      queue[Math.floor(i * queue.length / target) - 1] = "vip";
    }
  }
  return wave;
}
