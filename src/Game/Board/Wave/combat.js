import { impact } from "./abilities";
import { balloonTypes, flightDuration } from "../../Balloons/settings";
import { getRobotStats } from "../../Robots/upgradeSettings";
import {
  aimTolerance,
  burstDuration,
  coinsPerHit,
  shotDuration,
} from "./settings";

const aimingTurnSpeed = 7200;

function getTarget(spot, balloon, width, height) {
  const dx = ((balloon.x - spot.x) / 100) * width;
  const dy = ((balloon.y - spot.y) / 100) * height;

  return {
    distance: Math.hypot(dx, dy),
    angle: (Math.atan2(dy, dx) * 180) / Math.PI,
  };
}

function getAngleDifference(current, target) {
  return ((((target - current + 180) % 360) + 360) % 360) - 180;
}

export function createRobots(island, spots, angles) {
  return spots.flatMap((spot) => {
    const button = island.querySelector(`[data-spot-index="${spot.index}"]`);

    if (!button) {
      return [];
    }

    const { range, cooldown, damage } = getRobotStats(spot.upgrades);

    return [
      {
        spot,
        button,
        type: spot.upgrades?.id ?? "spring",
        range,
        cooldown, damage,
        angle: angles[spot.id] ?? 0,
        readyAt: 0,
      },
    ];
  });
}

function hitBalloon(simulation, balloon, damage) {
  balloon.layers -= damage;

  if (balloon.layers > 0) {
    return;
  }

  simulation.active.delete(balloon.id);
  simulation.coins += coinsPerHit;
  simulation.popped += 1;

  simulation.bursts.push({
    id: balloon.id,
    x: balloon.x,
    y: balloon.y,
    expiresAt: simulation.elapsed + burstDuration,
  });
}

function updateShots(simulation, width, height) {
  const { active, elapsed } = simulation;
  const flyingShots = [];
  const projectiles = [];
  const incomingHits = new Map();

  for (const shot of simulation.shots) {
    const balloon = active.get(shot.targetId);

    if (!balloon) {
      continue;
    }

    const progress = (elapsed - shot.startedAt) / shotDuration;

    if (progress >= 1) {
      impact(simulation, balloon, shot, hitBalloon);
      continue;
    }

    const { spot } = shot;

    flyingShots.push(shot);
    incomingHits.set(balloon.id, (incomingHits.get(balloon.id) ?? 0) + shot.damage);

    projectiles.push({
      id: shot.id,
      type: shot.type,
      x: spot.x + (balloon.x - spot.x) * progress,
      y: spot.y + (balloon.y - spot.y) * progress,
      angle: getTarget(spot, balloon, width, height).angle,
    });
  }

  simulation.shots = flyingShots;
  simulation.projectiles = projectiles;

  return incomingHits;
}

function findTarget(simulation, robot, width, height, incomingHits) {
  const range = robot.button.getBoundingClientRect().width * robot.range;
  let bestTarget = null;

  for (const balloon of simulation.active.values()) {
    if ((incomingHits.get(balloon.id) ?? 0) >= balloon.layers) {
      continue;
    }

    const { distance, angle } = getTarget(robot.spot, balloon, width, height);

    if (distance > range) {
      continue;
    }

    const { speed } = balloonTypes[balloon.type];
    const age = simulation.elapsed - balloon.bornAt - (balloon.delay || 0);
    const progress = (age * speed) / flightDuration;

    if (!bestTarget || progress > bestTarget.progress) {
      bestTarget = { id: balloon.id, angle, progress };
    }
  }

  return bestTarget;
}

export function updateCombat(simulation, island, gameDelta) {
  const { width, height } = island.getBoundingClientRect();
  const maxTurn = (aimingTurnSpeed * gameDelta) / 1000;

  simulation.links = simulation.links.filter(link => link.expiresAt > simulation.elapsed);
  simulation.bursts = simulation.bursts.filter(
    (burst) => burst.expiresAt > simulation.elapsed,
  );

  const incomingHits = updateShots(simulation, width, height);

  for (const robot of simulation.robots) {
    const target = findTarget(simulation, robot, width, height, incomingHits);

    if (!target) {
      continue;
    }

    const difference = getAngleDifference(robot.angle, target.angle);
    const turn =
      Math.sign(difference) * Math.min(Math.abs(difference), maxTurn);

    robot.angle += turn;
    simulation.angles[robot.spot.id] = robot.angle;

    const aimError = Math.abs(getAngleDifference(robot.angle, target.angle));

    if (aimError <= aimTolerance && simulation.elapsed >= robot.readyAt) {
      robot.fired = (robot.fired || 0) + 1;
      const period = { spring: 3, thorn: 5, gong: 2, storm: 4 }[robot.type];
      simulation.shots.push({
        pulse: Boolean(period && robot.fired % period === 0),
        id: `${robot.spot.id}-${simulation.elapsed}`,
        type: robot.type,
        spot: robot.spot,
        targetId: target.id,
        damage: robot.damage,
        startedAt: simulation.elapsed,
      });

      incomingHits.set(target.id, (incomingHits.get(target.id) ?? 0) + robot.damage);
      robot.readyAt = simulation.elapsed + robot.cooldown;
    }
  }
}
