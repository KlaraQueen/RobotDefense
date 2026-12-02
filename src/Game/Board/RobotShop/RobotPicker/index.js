import catalog from "../catalog";
import { ButtonBadge, RadialButton } from "../RadialButton/styled";
import { RobotImage } from "./styled";

const publicUrl = process.env.PUBLIC_URL || "";

export default function RobotPicker({ waveNumber, coins, text, onBuy }) {
  return catalog.map(({ id, image, price, unlockWave }, slot) => {
    const locked = waveNumber < unlockWave;
    const canBuy = !locked && coins >= price;
    const name = text.robotNames[id];
    const purchaseLabel = `${name} · ${text.buyRobot(price)}`;
    const label = locked
      ? text.robotUnlocksAt(name, unlockWave)
      : canBuy
        ? purchaseLabel
        : `${purchaseLabel} · ${text.notEnoughCoins}`;

    return (
      <RadialButton
        key={id}
        $slot={slot}
        type="button"
        aria-disabled={!canBuy}
        aria-label={label}
        title={label}
        onClick={canBuy ? () => onBuy(id) : undefined}
      >
        <RobotImage
          src={`${publicUrl}${image}`}
          alt=""
          draggable={false}
          $locked={locked}
        />

        <ButtonBadge aria-hidden="true">
          {locked ? `🔒${unlockWave}` : price}
        </ButtonBadge>
      </RadialButton>
    );
  });
}
