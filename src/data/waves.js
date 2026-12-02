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

export default function getWaveConfig(waveNumber) {
  const level = Math.max(1, Math.floor(waveNumber));
  const lastWave = openingWaves[openingWaves.length - 1];
  const laterWaves = Math.max(0, level - openingWaves.length);

  const wave = openingWaves[level - 1] ?? {
    count: lastWave.count + laterWaves * 8,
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
