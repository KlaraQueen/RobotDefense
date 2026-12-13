import { progress } from "../../data/campaign/progress.js";
export const flightDuration = 40000;

export const balloonTypes = {
  normal: { speed: 1, layers: 1 },
  fast: { speed: 1.55, layers: 1 },
  armoredFour: { speed: 1.15, layers: 4 },
  armoredFive: { speed: 1.25, layers: 5 },
  vip: { speed: 1.1, layers: 10 },
};

export function getBalloonLayers(type, wave) {
  const { layers } = balloonTypes[type];

  const { boardNumber, roundNumber } = progress(wave);
  const bonus = boardNumber === 18 ? Math.max(0, roundNumber - 30) : 0;
  const extra = Math.floor(bonus * layers / 14);
  if (type === "vip") {
    return layers + extra + Math.floor((boardNumber - 1) / 10) +
      (roundNumber % 30 === 0 ? 5 : roundNumber % 10 === 0 ? 2 : 0);
  }

  return layers + extra;
}
