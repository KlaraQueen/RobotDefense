import lagoonRoute from "../../data/campaign/Plansza002/route";
import { progress as campaignProgress } from "../../data/campaign/progress";
import balloonRoute from "../../data/balloonRoute";
import ArmoredBalloon from "./ArmoredBalloon";
import { BalloonBurst } from "./styled";

export { flightDuration } from "./settings";

const boardAspectRatio = 16 / 9;
const samplesPerSegment = 12;

function interpolate(before, start, end, after, t) {
  const t2 = t * t;
  const t3 = t2 * t;
  const startTangent = (end - before) / 2;
  const endTangent = (after - start) / 2;

  return (
    (2 * t3 - 3 * t2 + 1) * start +
    (t3 - 2 * t2 + t) * startTangent +
    (-2 * t3 + 3 * t2) * end +
    (t3 - t2) * endTangent
  );
}

function buildRoute(points) {
  const [firstX, firstY] = points[0];
  const samples = [{ x: firstX, y: firstY, distance: 0 }];

  for (let index = 0; index < points.length - 1; index += 1) {
    const start = points[index];
    const end = points[index + 1];
    const before = points[index - 1] ?? start;
    const after = points[index + 2] ?? end;

    for (let step = 1; step <= samplesPerSegment; step += 1) {
      const t = step / samplesPerSegment;
      const x = interpolate(before[0], start[0], end[0], after[0], t);
      const y = interpolate(before[1], start[1], end[1], after[1], t);
      const previous = samples[samples.length - 1];
      const length = Math.hypot(
        (x - previous.x) * boardAspectRatio,
        y - previous.y,
      );

      if (length > 0) {
        samples.push({ x, y, distance: previous.distance + length });
      }
    }
  }

  return samples;
}

const original = buildRoute(balloonRoute);
const lagoon = buildRoute(lagoonRoute);

export function getPosition(progress, wave = 1) {
  const route = campaignProgress(wave).boardNumber === 2 ? lagoon : original;
  const routeLength = route[route.length - 1].distance;
  const distance = progress * routeLength;
  let left = 0;
  let right = route.length - 1;

  while (right - left > 1) {
    const middle = Math.floor((left + right) / 2);

    if (route[middle].distance <= distance) {
      left = middle;
    } else {
      right = middle;
    }
  }

  const start = route[left];
  const end = route[right];
  const fraction =
    (distance - start.distance) / (end.distance - start.distance);

  return {
    x: start.x + (end.x - start.x) * fraction,
    y: start.y + (end.y - start.y) * fraction,
  };
}

export default function Balloons({ position, burst }) {
  if (burst) {
    return <BalloonBurst aria-hidden="true" $x={burst.x} $y={burst.y} />;
  }

  return position ? <ArmoredBalloon position={position} /> : null;
}
