import { getRobot } from "./catalog";

const rangePrices = [45, 65, 85, 110];
const weaponPrices = [45, 60, 80, 105, 130, 160, 190, 225];
const rangeBoosts = [0, 0.07, 0.15, 0.22, 0.3];
const weaponBoosts = [0, 40, 80, 120, 160, 200, 240, 280, 320];

export const maxRangeLevel = rangePrices.length;
export const maxWeaponLevel = weaponPrices.length;

function levelOf(value, max, legacyLevel) {
  if (value === true) {
    return legacyLevel;
  }

  return Number.isInteger(value) ? Math.min(max, Math.max(0, value)) : 0;
}

export function getRobotStats(placement = {}) {
  const robot = getRobot(placement.id);
  const rangeLevel = levelOf(placement.range, maxRangeLevel, maxRangeLevel);
  const weaponLevel = levelOf(placement.weapon, placement.endless ? Infinity : maxWeaponLevel, 4);
  const damage = 1 + Math.max(0, weaponLevel - maxWeaponLevel);
  const nextRangeLevel = Math.min(rangeLevel + 1, maxRangeLevel);
  const nextWeaponLevel = Math.min(weaponLevel + 1, maxWeaponLevel);

  return {
    rangeLevel,
    weaponLevel, damage,
    range: robot.range + rangeBoosts[rangeLevel],
    nextRange: robot.range + rangeBoosts[nextRangeLevel],
    cooldown:
      placement.weapon === true
        ? 600
        : Math.max(180, robot.cooldown - weaponBoosts[Math.min(maxWeaponLevel, weaponLevel)]),
    nextCooldown: Math.max(180, robot.cooldown - weaponBoosts[nextWeaponLevel]),
    nextRangePrice: rangePrices[rangeLevel] ?? null,
    nextWeaponPrice: weaponPrices[weaponLevel] ?? (placement.endless ? 300 : null),
  };
}

export function getUpgradeInvestment(placement, kind) {
  const isRange = kind === "range";
  const spent = isRange ? placement.rangeSpent : placement.weaponSpent;

  if (spent != null) {
    return spent;
  }

  if (placement[kind] === true) {
    return 40;
  }

  const { rangeLevel, weaponLevel } = getRobotStats(placement);
  const previousPrices = isRange
    ? [40, 55, 70, 85]
    : [40, 55, 70, 85, 100, 115, 130, 145];
  const level = isRange ? rangeLevel : weaponLevel;

  return previousPrices
    .slice(0, level)
    .reduce((total, price) => total + price, 0);
}

export function getSalePrice(placement) {
  const robot = getRobot(placement.id);
  const invested =
    robot.price +
    getUpgradeInvestment(placement, "range") +
    getUpgradeInvestment(placement, "weapon");

  return Math.floor((invested * 70) / 100);
}
