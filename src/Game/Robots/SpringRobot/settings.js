export const springImage = "/images/robots/spring-robot.png";
export const springPrice = 50;
export const springUpgradePrice = 40;

const springRanges = [1.5, 1.57, 1.65, 1.72, 1.8];
const rangeUpgradePrices = [40, 55, 70, 85];

const weaponCooldowns = [750, 710, 670, 630, 590, 550, 510, 470, 430];
const weaponUpgradePrices = [
  springUpgradePrice,
  55,
  70,
  85,
  100,
  115,
  130,
  145,
];

const springResalePercent = 70;

export const springMaxRangeLevel = springRanges.length - 1;
export const springMaxWeaponLevel = weaponCooldowns.length - 1;

function normalizeLevel(value, maxLevel) {
  return Number.isInteger(value) ? Math.max(0, Math.min(value, maxLevel)) : 0;
}

export function getSpringRangeLevel(upgrades = {}) {
  if (upgrades.range === true) {
    return springMaxRangeLevel;
  }

  return normalizeLevel(upgrades.range, springMaxRangeLevel);
}

function getSpringWeaponLevel(upgrades) {
  // Dawne ulepszenie broni dawało przerwę 600 ms.
  if (upgrades.weapon === true) {
    return 4;
  }

  return normalizeLevel(upgrades.weapon, springMaxWeaponLevel);
}

export function getSpringLevel(upgrades = {}) {
  const rangeLevel = getSpringRangeLevel(upgrades);
  const weaponLevel = getSpringWeaponLevel(upgrades);
  const nextRangeLevel = Math.min(rangeLevel + 1, springMaxRangeLevel);
  const nextWeaponLevel = Math.min(weaponLevel + 1, springMaxWeaponLevel);

  return {
    rangeLevel,
    range: springRanges[rangeLevel],
    nextRange: springRanges[nextRangeLevel],
    nextRangePrice: rangeUpgradePrices[rangeLevel] ?? null,
    weaponLevel,
    cooldown: upgrades.weapon === true ? 600 : weaponCooldowns[weaponLevel],
    nextCooldown: weaponCooldowns[nextWeaponLevel],
    nextWeaponPrice: weaponUpgradePrices[weaponLevel] ?? null,
  };
}

export function getSpringRangeInvestment(upgrades = {}) {
  if (upgrades.range === true) {
    return rangeUpgradePrices[0];
  }

  const level = getSpringRangeLevel(upgrades);

  return (
    upgrades.rangeSpent ??
    rangeUpgradePrices
      .slice(0, level)
      .reduce((total, price) => total + price, 0)
  );
}

export function getSpringWeaponInvestment(upgrades = {}) {
  if (upgrades.weapon === true) {
    return springUpgradePrice;
  }

  const level = getSpringWeaponLevel(upgrades);

  return (
    upgrades.weaponSpent ??
    weaponUpgradePrices
      .slice(0, level)
      .reduce((total, price) => total + price, 0)
  );
}

export function getSpringSalePrice(upgrades = {}) {
  const purchaseTotal =
    springPrice +
    getSpringRangeInvestment(upgrades) +
    getSpringWeaponInvestment(upgrades);

  return Math.floor((purchaseTotal * springResalePercent) / 100);
}
