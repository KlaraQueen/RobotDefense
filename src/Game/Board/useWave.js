import { useEffect, useRef, useState } from "react";
import { createRobots } from "./Wave/combat";
import { retryLimit } from "./Wave/settings";
import {
  advanceSimulation,
  createSimulation,
  makeWaveState,
} from "./Wave/simulation";

export { balloonsPerWave, chanceLimit, retryLimit } from "./Wave/settings";

const simulationStep = 1000 / 120;
const maxFrameDelta = 50;

function stopFrame(frameRef) {
  if (frameRef.current !== null) {
    cancelAnimationFrame(frameRef.current);
    frameRef.current = null;
  }
}

function updatePlacedRobots(simulation, island, spots) {
  const previousRobots = new Map(
    simulation.robots.map((robot) => [robot.spot.id, robot]),
  );

  simulation.robots = createRobots(island, spots, simulation.angles).map(
    (robot) => {
      const previous = previousRobots.get(robot.spot.id);

      if (!previous) {
        return robot;
      }

      return {
        ...robot,
        angle: previous.angle,
        readyAt: previous.readyAt,
        targetId: previous.targetId,
      };
    },
  );

  const occupiedIds = new Set(spots.map((spot) => String(spot.id)));

  for (const id of Object.keys(simulation.angles)) {
    if (!occupiedIds.has(id)) {
      delete simulation.angles[id];
    }
  }
}

export default function useWave(islandRef) {
  const frameRef = useRef(null);
  const checkpointRef = useRef(null);
  const simulationRef = useRef(null);
  const speedRef = useRef(1);

  const [speed, setSpeed] = useState(1);
  const [state, setState] = useState(makeWaveState);
  const stateRef = useRef(state);

  useEffect(() => {
    return () => {
      stopFrame(frameRef);
      simulationRef.current = null;
    };
  }, []);

  function publish(nextState) {
    stateRef.current = nextState;
    setState(nextState);
  }

  function cycleSpeed() {
    const nextSpeed = (speedRef.current % 4) + 1;
    speedRef.current = nextSpeed;
    setSpeed(nextSpeed);
  }

  function reset() {
    stopFrame(frameRef);
    simulationRef.current = null;
    checkpointRef.current = null;
    speedRef.current = 1;

    setSpeed(1);
    publish(makeWaveState());
  }

  function repeat() {
    const checkpoint = checkpointRef.current;

    if (!checkpoint || checkpoint.retriesLeft === 0) {
      return null;
    }

    stopFrame(frameRef);
    simulationRef.current = null;
    checkpointRef.current = null;

    publish(
      makeWaveState({
        ...checkpoint,
        retriesLeft: checkpoint.retriesLeft - 1,
      }),
    );

    return checkpoint.placements;
  }

  function changeCoins(amount, spots) {
    const current = stateRef.current;
    const coins = current.coins + amount;

    if (current.gameOver || !Number.isFinite(coins) || coins < 0) {
      return false;
    }

    const simulation = simulationRef.current;
    const island = islandRef.current;

    if (simulation && !island) {
      return false;
    }

    if (simulation) {
      updatePlacedRobots(simulation, island, spots);
      simulation.coins = coins;
    }

    const occupiedIds = new Set(spots.map((spot) => String(spot.id)));
    const angles = Object.fromEntries(
      Object.entries(current.angles).filter(([id]) => occupiedIds.has(id)),
    );

    publish({ ...current, coins, angles });
    return true;
  }

  function start(spots, placements) {
    const island = islandRef.current;
    const current = stateRef.current;

    if (!island || frameRef.current !== null || current.gameOver) {
      return;
    }

    const checkpoint = {
      wave: current.wave + (current.completed ? 1 : 0),
      coins: current.coins,
      escaped: current.escaped,
      popped: current.popped,
      retriesLeft: current.completed ? retryLimit : current.retriesLeft,
      angles: { ...current.angles },
      placements: { ...placements },
    };

    checkpointRef.current = checkpoint;

    const simulation = createSimulation(island, spots, checkpoint);
    simulationRef.current = simulation;

    let previousTime;
    let pendingTime = 0;

    publish({
      ...makeWaveState(checkpoint),
      canRepeat: checkpoint.retriesLeft > 0,
      running: true,
    });

    function animate(time) {
      let nextState;

      if (previousTime === undefined) {
        nextState = advanceSimulation(simulation, island, 0, checkpoint);
      } else {
        const realDelta = Math.min(time - previousTime, maxFrameDelta);
        pendingTime += realDelta * speedRef.current;

        while (pendingTime >= simulationStep) {
          pendingTime -= simulationStep;

          nextState = advanceSimulation(
            simulation,
            island,
            simulationStep,
            checkpoint,
          );

          if (!nextState.running) {
            break;
          }
        }
      }

      previousTime = time;

      if (nextState) {
        publish(nextState);
      }

      if (nextState?.running === false) {
        frameRef.current = null;
        simulationRef.current = null;
      } else {
        frameRef.current = requestAnimationFrame(animate);
      }
    }

    frameRef.current = requestAnimationFrame(animate);
  }

  return {
    ...state,
    speed,
    cycleSpeed,
    changeCoins,
    start,
    repeat,
    reset,
  };
}
