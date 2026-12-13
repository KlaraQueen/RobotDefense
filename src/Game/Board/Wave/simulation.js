import { moveTime } from "./abilities";
import getWaveConfig from "../../../data/waves";
import { getPosition } from "../../Balloons/movement";
import {
  balloonTypes,
  flightDuration,
  getBalloonLayers,
} from "../../Balloons/settings";
import { createRobots, updateCombat } from "./combat";
import { chanceLimit, retryLimit } from "./settings";

export function makeWaveState({
  wave = 1,
  coins = 100,
  escaped = 0,
  popped = 0,
  retriesLeft = retryLimit,
  angles = {},
} = {}) {
  return {
    wave,
    coins,
    escaped,
    popped,
    retriesLeft,
    angles,
    released: 0,
    running: false,
    completed: false,
    gameOver: false,
    canRepeat: false,
    balloons: [],
    links: [],
    bursts: [],
    projectiles: [],
  };
}

export function createSimulation(island, spots, checkpoint) {
  const { balloons, spawnInterval, paths = [] } = getWaveConfig(checkpoint.wave);

  return {
    wave: checkpoint.wave,
    balloonQueue: balloons,
    paths,
    spawnInterval,
    coins: checkpoint.coins,
    escaped: checkpoint.escaped,
    popped: checkpoint.popped,
    angles: { ...checkpoint.angles },
    robots: createRobots(island, spots, checkpoint.angles),
    elapsed: 0,
    released: 0,
    active: new Map(),
    reserved: new Set(),
    shots: [],
    links: [],
    bursts: [],
    projectiles: [],
  };
}

function releaseBalloons(simulation) {
  while (
    simulation.released < simulation.balloonQueue.length &&
    simulation.elapsed >= simulation.released * simulation.spawnInterval
  ) {
    const queueIndex = simulation.released;
    const type = simulation.balloonQueue[queueIndex];
    const bornAt = queueIndex * simulation.spawnInterval;
    const layers = getBalloonLayers(type, simulation.wave);

    simulation.released += 1;

    const id = simulation.released;

    simulation.active.set(id, {
      id,
      type,
      bornAt,
      layers,
      maxLayers: layers,
      lane: simulation.paths[queueIndex] ?? 0,
      ...getPosition(0, simulation.wave, simulation.paths[queueIndex]),
    });
  }
}

function moveBalloons(simulation) {
  for (const [id, balloon] of simulation.active) {
    const { speed } = balloonTypes[balloon.type];
    const age = moveTime(balloon, simulation.elapsed);
    const progress = (age * speed) / flightDuration;

    if (progress < 1) {
      Object.assign(balloon, getPosition(progress, simulation.wave, balloon.lane));
      continue;
    }

    simulation.active.delete(id);
    simulation.escaped += 1;

    if (simulation.escaped >= chanceLimit) {
      return true;
    }
  }

  return false;
}

export function advanceSimulation(
  simulation,
  island,
  gameDelta,
  checkpoint,
  captureState = true,
) {
  simulation.elapsed += gameDelta;
  releaseBalloons(simulation);

  const gameOver = moveBalloons(simulation);

  if (!gameOver) {
    updateCombat(simulation, island, gameDelta);
  }

  const completed =
    !gameOver &&
    simulation.released === simulation.balloonQueue.length &&
    simulation.active.size === 0 &&
    simulation.bursts.length === 0;
  const running = !gameOver && !completed;

  if (running && !captureState) {
    return null;
  }

  return {
    wave: checkpoint.wave,
    coins: simulation.coins,
    escaped: simulation.escaped,
    popped: simulation.popped,
    retriesLeft: checkpoint.retriesLeft,
    released: simulation.released,
    angles: { ...simulation.angles },
    canRepeat: checkpoint.retriesLeft > 0,
    running,
    completed,
    gameOver,
    balloons: gameOver
      ? []
      : Array.from(simulation.active.values(), (balloon) => ({ ...balloon })),
    links: gameOver ? [] : [...simulation.links],
    bursts: gameOver ? [] : [...simulation.bursts],
    projectiles: gameOver ? [] : simulation.projectiles,
  };
}
