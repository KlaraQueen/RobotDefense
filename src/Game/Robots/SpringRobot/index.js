import RobotSprite from "../RobotSprite";
import { getSpringLevel, springImage } from "./settings";

export default function SpringRobot({ angle = 0, upgrades }) {
  const { range, nextRange } = getSpringLevel(upgrades);

  return (
    <RobotSprite
      image={springImage}
      angle={angle}
      size="100%"
      pivotX="44%"
      pivotY="52%"
      range={range}
      previewRange={nextRange}
    />
  );
}
