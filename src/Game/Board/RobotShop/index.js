import RobotActions from "./RobotActions";
import RobotPicker from "./RobotPicker";
import { CloseButton, Ring } from "./styled";

export default function RobotShop({
  spot,
  robot,
  waveNumber,
  coins,
  text,
  onBuy,
  onUpgrade,
  onSell,
  onClose,
}) {
  function handleKeyDown(event) {
    if (event.key === "Escape") {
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
          text={text}
          onBuy={onBuy}
        />
      )}

      <CloseButton
        type="button"
        aria-label={text.closeShop}
        title={text.closeShop}
        onClick={onClose}
      >
        ×
      </CloseButton>
    </Ring>
  );
}
