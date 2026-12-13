import {
  getRobotStats,
  getSalePrice,
  maxRangeLevel,
  maxWeaponLevel,
} from "../../../Robots/upgradeSettings";
import {
  ActionLabel,
  ActionPrice,
  ActionSymbol,
  RadialButton,
} from "../RadialButton/styled";

export default function RobotActions({
  robot,
  coins,
  text,
  onUpgrade,
  onSell,
}) {
  const stats = getRobotStats(robot);
  const salePrice = getSalePrice(robot);

  const upgrades = [
    {
      kind: "range",
      slot: 0,
      symbol: "◎",
      name: text.robotRange,
      progress: `${stats.rangeLevel}/${maxRangeLevel}`,
      price: stats.nextRangePrice,
      value: text.rangeValue(stats.range),
      nextValue: text.rangeValue(stats.nextRange),
    },
    {
      kind: "weapon",
      slot: 2,
      symbol: "ϟ",
      name: text.robotWeapon,
      progress: `${stats.weaponLevel}/${robot.endless ? "∞" : maxWeaponLevel}`,
      price: stats.nextWeaponPrice,
      value: robot.endless && stats.weaponLevel >= 8 ? "×" + stats.damage : text.cooldownValue(stats.cooldown),
      nextValue: robot.endless && stats.weaponLevel >= 8 ? "×" + (stats.damage + 1) : text.cooldownValue(stats.nextCooldown),
    },
  ];

  return (
    <>
      {upgrades.map(
        ({ kind, slot, symbol, name, progress, price, value, nextValue }) => {
          const atMax = price === null;
          const unavailable = atMax || coins < price;
          const label = atMax
            ? `${name} ${progress} · ${value}`
            : `${name} ${progress} · ${value} → ${nextValue} · ${text.coins} ${price}`;

          return (
            <RadialButton
              key={kind}
              $slot={slot}
              $labeled
              type="button"
              data-range-upgrade={kind === "range" && !atMax ? "" : undefined}
              disabled={atMax}
              aria-disabled={unavailable}
              aria-label={label}
              title={label}
              onClick={unavailable ? undefined : () => onUpgrade(kind)}
            >
              <ActionSymbol aria-hidden="true">{symbol}</ActionSymbol>
              <ActionLabel>
                {name} {progress}
              </ActionLabel>
              <ActionPrice>{atMax ? "✓" : price}</ActionPrice>
            </RadialButton>
          );
        },
      )}

      <RadialButton
        $slot={4}
        $labeled
        type="button"
        aria-label={text.sellRobot(salePrice)}
        title={text.sellRobot(salePrice)}
        onClick={onSell}
      >
        <ActionSymbol $sell aria-hidden="true">
          ↗
        </ActionSymbol>
        <ActionLabel>{text.sellAction}</ActionLabel>
        <ActionPrice>+{salePrice}</ActionPrice>
      </RadialButton>
    </>
  );
}
