import { ArmoredShell, VipLabel } from "./styled";

const balloonColors = [
  "red",
  "teal",
  "yellow",
  "violet",
  "orange",
  "blue",
  "pink",
  "lime",
  "indigo",
  "coral",
];

export default function ArmoredBalloon({ position }) {
  const { id = 1, x, y, layers = 1, type } = position;
  const vip = type === "vip";
  const color = balloonColors[(id - 1) % balloonColors.length] ?? "red";

  return (
    <ArmoredShell
      aria-hidden="true"
      $x={x}
      $y={y}
      $color={color}
      $layers={layers}
      $vip={vip}
    >
      {vip && layers > 1 && <VipLabel>VIP</VipLabel>}
    </ArmoredShell>
  );
}
