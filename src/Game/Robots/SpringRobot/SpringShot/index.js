import {
  FoamShot,
  FrostShot,
  GongShot,
  SpringCoil,
  StormShot,
  ThornShot,
} from "./styled";

const shotSprites = {
  spring: SpringCoil,
  foam: FoamShot,
  thorn: ThornShot,
  frost: FrostShot,
  gong: GongShot,
  storm: StormShot,
};

export default function SpringShot({ position }) {
  if (!position) {
    return null;
  }

  const Shot = shotSprites[position.type] ?? SpringCoil;

  return (
    <Shot
      aria-hidden="true"
      $x={position.x}
      $y={position.y}
      $angle={position.angle}
    />
  );
}
