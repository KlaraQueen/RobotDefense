import ArmoredBalloon from "./ArmoredBalloon";
import { BalloonBurst } from "./styled";

export { flightDuration } from "./settings";

export { getPosition } from "./movement";

export default function Balloons({ position, burst }) {
  if (burst) {
    return <BalloonBurst aria-hidden="true" $x={burst.x} $y={burst.y} />;
  }

  return position ? <ArmoredBalloon position={position} /> : null;
}
