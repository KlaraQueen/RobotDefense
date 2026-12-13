import { useState } from "react";
import catalog from "../catalog";
import { ButtonBadge, RadialButton } from "../RadialButton/styled";
import {
  BuyButton,
  CancelButton,
  PurchaseActions,
  PurchaseCard,
  PurchaseName,
  RobotImage,
} from "./styled";

const publicUrl = process.env.PUBLIC_URL || "";

export default function RobotPicker({
  waveNumber,
  coins,
  unlockedShips,
  adPending,
  text,
  onUnlock,
  onBuy,
}) {
  const [selectedShip, setSelectedShip] = useState(null);
  const [adFailed, setAdFailed] = useState(false);

  function selectShip(robot) {
    setAdFailed(false);
    setSelectedShip(robot);
  }

  async function confirmUnlock() {
    setAdFailed(false);

    if (await onUnlock(selectedShip.id)) {
      setSelectedShip(null);
    } else {
      setAdFailed(true);
    }
  }

  if (selectedShip) {
    return (
      <PurchaseCard>
        <PurchaseName>{text.robotNames[selectedShip.id]}</PurchaseName>

        <PurchaseActions>
          <BuyButton type="button" disabled={adPending} onClick={confirmUnlock}>
            {adPending ? text.adLoading : text.shipUnlockAd}
          </BuyButton>

          <CancelButton
            type="button"
            disabled={adPending}
            onClick={() => setSelectedShip(null)}
          >
            {text.confirmNo}
          </CancelButton>
        </PurchaseActions>

        {adFailed && (
          <output aria-live="polite">{text.shipUnlockFailed}</output>
        )}
      </PurchaseCard>
    );
  }

  return catalog.map((robot, slot) => {
    const { id, image, price, unlockWave } = robot;
    const locked = waveNumber < unlockWave && !unlockedShips.includes(id);
    const canUnlock =
      Boolean(onUnlock) && locked && waveNumber === unlockWave - 1;
    const canBuy = !locked && coins >= price;
    const available = !adPending && (canUnlock || canBuy);
    const name = text.robotNames[id];

    let label = `${name} · ${text.buyRobot(price)}`;
    let badge = price;

    if (locked) {
      label = text.robotUnlocksAt(name, unlockWave);
      badge = canUnlock ? `▶ ${unlockWave}` : `🔒 ${unlockWave}`;

      if (canUnlock) {
        label = `${label} · ${text.shipUnlockAd}`;
      }
    } else if (!canBuy) {
      label = `${label} · ${text.notEnoughCoins}`;
    }

    function handleClick() {
      if (canUnlock) {
        selectShip(robot);
      } else {
        onBuy(id);
      }
    }

    return (
      <RadialButton
        key={id}
        $slot={slot}
        type="button"
        aria-disabled={!available}
        aria-label={label + " · " + text.robotSkills[id]}
        title={label + " · " + text.robotSkills[id]}
        onClick={available ? handleClick : undefined}
      >
        <RobotImage
          src={`${publicUrl}${image}`}
          alt=""
          draggable={false}
          $locked={locked && !canUnlock}
        />

        <ButtonBadge aria-hidden="true">{badge}</ButtonBadge>
      </RadialButton>
    );
  });
}
