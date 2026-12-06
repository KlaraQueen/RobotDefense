import { RangeGlow, RangePreview, RobotBase, SpriteImage } from "./styled";

export default function RobotSprite({
  image,
  angle = 0,
  size = "175%",
  pivotX = "50%",
  pivotY = "50%",
  range = 0,
  previewRange = 0,
}) {
  return (
    <>
      {range > 0 && (
        <RangeGlow aria-hidden="true" $diameter={`${range * 200}%`} />
      )}

      {previewRange > range && (
        <RangePreview aria-hidden="true" $diameter={`${previewRange * 200}%`} />
      )}

      <RobotBase aria-hidden="true" />

      <SpriteImage
        src={`${process.env.PUBLIC_URL || ""}${image}`}
        alt=""
        width={64}
        draggable={false}
        $angle={angle}
        $size={size}
        $pivotX={pivotX}
        $pivotY={pivotY}
      />
    </>
  );
}
