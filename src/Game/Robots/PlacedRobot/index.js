import RobotSprite from "../RobotSprite";
import { getRobot } from "../catalog";
import { getRobotStats } from "../upgradeSettings";

export default function PlacedRobot({ placement, angle }) {
  const { image, pivotX, pivotY } = getRobot(placement.id);
  const { range, nextRange } = getRobotStats(placement);

  return (
    <RobotSprite
      image={image}
      angle={angle}
      size="100%"
      pivotX={pivotX}
      pivotY={pivotY}
      range={range}
      previewRange={nextRange}
    />
  );
}
