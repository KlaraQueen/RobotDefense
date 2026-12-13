import rounds from "./campaign/index.js";
import { progress } from "./campaign/progress.js";
import buildWave from "./campaign/shared.js";
export { firstWaveBalloonCount } from "./campaign/shared.js";
export { totalWaves } from "./campaign/settings.js";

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
  return buildWave(waveNumber, options);
}
