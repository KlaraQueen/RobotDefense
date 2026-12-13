import { progress } from "./progress.js";
import { roundsPerBoard } from "./settings.js";
export const firstWaveBalloonCount = 20;

const openingWaves = [
  { count: firstWaveBalloonCount, interval: 1200, type: "normal" },
  { count: 44, interval: 280, type: "fast" },
  { count: 66, interval: 235, type: "fast" },
  { count: 88, interval: 185, type: "fast" },
  { count: 112, interval: 145, type: "fast" },
  { count: 120, interval: 140, type: "fast" },
];

function getBalloonType(wave, position, baseType) {
  if (wave >= 8 && position % Math.max(12, 32 - (wave - 8) * 2) === 0) {
    return "vip";
  }

  if (wave >= 6 && position % Math.max(4, 12 - (wave - 6)) === 0) {
    return "armoredFive";
  }

  if (wave >= 4 && position % Math.max(4, 8 - (wave - 4)) === 0) {
    return "armoredFour";
  }

  return baseType;
}

function baseWave(waveNumber) {
  const level = Math.max(1, Math.floor(waveNumber));
  const lastWave = openingWaves[openingWaves.length - 1];
  const laterWaves = Math.max(0, level - openingWaves.length);

  const wave = openingWaves[level - 1] ?? {
    count: Math.min(200, lastWave.count + laterWaves * 8),
    interval: Math.max(110, lastWave.interval - laterWaves * 3),
    type: lastWave.type,
  };

  let vipReleased = false;
  const vipLimit = 1 + Math.max(0, Math.floor((level - 8) / 2));
  let vipCount = 0;

  const balloons = Array.from({ length: wave.count }, (_, index) => {
    const position = index + 1;
    const type = getBalloonType(level, position, wave.type);

    if (type !== "vip") {
      return type;
    }

    if (vipCount < vipLimit) {
      vipCount += 1;
      vipReleased = true;
      return "vip";
    }

    return "armoredFive";
  });

  if (level >= 8 && !vipReleased) {
    balloons[balloons.length - 1] = "vip";
  }

  return { balloons, spawnInterval: wave.interval };
}

export default function buildWave(number, options) {
  const { boardNumber: board, roundNumber: round } = progress(number);
  if (options.lanes) {
    const { count, interval, lanes, group, armor, style } = options;
    const paths = Array.from({ length: count }, (_, i) =>
      (Math.floor(i / group) + round + board) % lanes);
    const balloons = paths.map((lane, i) => {
      const remaining = count - i;
      if (remaining === 1 && round % 10 === 0) return "vip";
      if (round >= 14 && remaining === 14) return "vip";
      if (round % 10 === 0 && round >= 20 && remaining === 28) return "vip";
      const shortcut = [4,5,7].includes(board) && lane === 1;
      const roll = (i * 37 + board * 11 + round * 7) % 100;
      if (roll < armor * (shortcut ? 0.6 : 1)) {
        return round >= 7 && (i + style) % 3 !== 0 ? "armoredFive" : "armoredFour";
      }
      const sprint = style === 0 ? i % 9 < 5 : style === 1 ? i >= count / 2 :
        style === 2 ? i % 3 !== 0 : i % 12 >= 8;
      return round > 1 && !shortcut && (sprint || round > 12) ? "fast" : "normal";
    });
    return { balloons, spawnInterval: interval, paths };
  }
  const base = baseWave(round);
  const finale = round === roundsPerBoard;
  const count = options.count ?? (round <= 10 ? base.balloons.length :
    135 + Math.floor(board * 0.65) + round * 3 + (finale ? 20 : 0));
  const spawnInterval = options.interval ?? (round <= 10 ? base.spawnInterval :
    132 - Math.floor(board * 0.3) - round - (finale ? 5 : 0));
  if (!Number.isInteger(count) || count < 1 || !Number.isFinite(spawnInterval) || spawnInterval <= 0)
    throw Error("Nieprawidłowe ustawienia rundy " + number);
  const balloons = Array.from({length: count}, (_, i) => {
    const original = base.balloons[i % base.balloons.length];
    if (options.type) return options.type;
    if ((finale || round === 10 || options.finale) && i === count - 1) return "vip";
    if (round > 10 && original === "fast") {
      const threshold = 5 + Math.floor(board / 3) + (finale ? 12 : 0);
      if ((i * 37 + number * 13) % 100 < threshold)
        return (i + board) % 2 ? "armoredFour" : "armoredFive";
    }
    return original;
  });
  return { balloons, spawnInterval };
}
