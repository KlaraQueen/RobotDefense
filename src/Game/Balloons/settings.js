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

  if (type === "vip") {
    return layers + Math.max(0, Math.floor((wave - 8) / 3));
  }

  return layers;
}
