import RobotActions from "./RobotActions";
import RobotPicker from "./RobotPicker";
import { CloseButton, Ring } from "./styled";

export default function RobotShop({
  spot,
  robot,
  waveNumber,
  coins,
  unlockedShips,
  adPending,
  text,
  onUnlock,
  onBuy,
  onUpgrade,
  onSell,
  onClose,
}) {
  function handleKeyDown(event) {
    if (event.key === "Escape" && !adPending) {
      event.stopPropagation();
      onClose();
    }
  }

  return (
    <Ring
      $x={spot.x}
      $y={spot.y}
      role="group"
      aria-label={
        robot ? text.robotNames[robot.id ?? "spring"] : text.chooseRobot
      }
      onKeyDown={handleKeyDown}
    >
      {robot ? (
        <RobotActions
          robot={robot}
          coins={coins}
          text={text}
          onUpgrade={onUpgrade}
          onSell={onSell}
        />
      ) : (
        <RobotPicker
          waveNumber={waveNumber}
          coins={coins}
          unlockedShips={unlockedShips}
          adPending={adPending}
          text={text}
          onUnlock={onUnlock}
          onBuy={onBuy}
        />
      )}

      <CloseButton
        type="button"
        aria-label={text.closeShop}
        title={text.closeShop}
        disabled={adPending}
        onClick={onClose}
      >
        ×
      </CloseButton>
    </Ring>
  );
}
