import { useEffect, useRef, useState } from "react";
import { flightDuration, getPosition } from "../Balloons";
import { springRange } from "../Robots/SpringRobot/settings";

const turnSpeed = 300;
const aimTolerance = 2;
const shotDuration = 180;

function getTarget(spot, position, width, height) {
  const dx = ((position.x - spot.x) / 100) * width;
  const dy = ((position.y - spot.y) / 100) * height;

  return {
    distance: Math.hypot(dx, dy),
    angle: (Math.atan2(dy, dx) * 180) / Math.PI,
  };
}

function getAngleDifference(current, target) {
  return ((((target - current + 180) % 360) + 360) % 360) - 180;
}

export default function useTestRun(islandRef) {
  const frameRef = useRef(null);
  const anglesRef = useRef({});
  const [balloon, setBalloon] = useState(null);
  const [burst, setBurst] = useState(null);
  const [projectile, setProjectile] = useState(null);
  const [angles, setAngles] = useState({});
  const [escaped, setEscaped] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    return () => cancelAnimationFrame(frameRef.current);
  }, []);

  function start(placedSpots) {
    const island = islandRef.current;

    if (!island || frameRef.current !== null) {
      return;
    }

    const robots = placedSpots.flatMap((spot) => {
      const button = island.querySelector(`[data-spot-index="${spot.index}"]`);

      return button ? [{ spot, button }] : [];
    });

    let startTime;
    let previousTime;
    let shot;

    setBurst(null);
    setRunning(true);
    setBalloon(getPosition(0));

    function finish() {
      frameRef.current = null;
      setBalloon(null);
      setProjectile(null);
      setRunning(false);
    }

    function animate(time) {
      startTime ??= time;
      const elapsedSeconds = Math.min(time - (previousTime ?? time), 50) / 1000;
      previousTime = time;

      const progress = Math.min((time - startTime) / flightDuration, 1);

      if (progress === 1) {
        setEscaped((count) => count + 1);
        finish();
        return;
      }

      const position = getPosition(progress);
      const { width, height } = island.getBoundingClientRect();

      if (!shot) {
        const nextAngles = { ...anglesRef.current };
        let turned = false;

        for (const { spot, button } of robots) {
          const target = getTarget(spot, position, width, height);
          const range = button.getBoundingClientRect().width * springRange;

          if (target.distance > range) {
            continue;
          }

          const current = nextAngles[spot.id] ?? 0;
          const difference = getAngleDifference(current, target.angle);
          const maxTurn = turnSpeed * elapsedSeconds;
          const turn =
            Math.sign(difference) * Math.min(Math.abs(difference), maxTurn);

          if (turn !== 0) {
            nextAngles[spot.id] = current + turn;
            turned = true;
          }

          if (Math.abs(difference - turn) <= aimTolerance) {
            shot = { spot, startTime: time };
            break;
          }
        }

        if (turned) {
          anglesRef.current = nextAngles;
          setAngles(nextAngles);
        }
      }

      if (shot) {
        const { spot } = shot;
        const shotProgress = Math.min(
          (time - shot.startTime) / shotDuration,
          1,
        );

        if (shotProgress === 1) {
          setBurst(position);
          finish();
          return;
        }

        setProjectile({
          x: spot.x + (position.x - spot.x) * shotProgress,
          y: spot.y + (position.y - spot.y) * shotProgress,
          angle: getTarget(spot, position, width, height).angle,
        });
      }

      setBalloon(position);
      frameRef.current = requestAnimationFrame(animate);
    }

    frameRef.current = requestAnimationFrame(animate);
  }

  return { balloon, burst, projectile, angles, escaped, running, start };
}
