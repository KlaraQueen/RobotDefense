import { progress, preview, transition, startingCoins } from "../../data/campaign/progress.js";
import { useEffect, useRef, useState } from "react";
import { keepOccupiedAngles, updatePlacedRobots } from "./Wave/placedRobots";
import { retryLimit } from "./Wave/settings";
import { createSimulation, makeWaveState } from "./Wave/simulation";
import useWaveAds from "./Wave/useWaveAds";
import { startWaveFrames, stopFrame } from "./Wave/waveFrame";
import { totalWaves } from "../../data/waves";

export { balloonsPerWave, chanceLimit, retryLimit } from "./Wave/settings";

const adCoinReward = 50;

export default function useWave(islandRef, initialSave = null) {
  const frameRef = useRef(null);
  const checkpointRef = useRef(null);
  const simulationRef = useRef(null);
  const speedRef = useRef(1);
  const usedAdRetriesRef = useRef(new Set());

  const [speed, setSpeed] = useState(1);
  const [state, setState] = useState(() => {
    if (!initialSave?.checkpoint) {
      return makeWaveState();
    }

    return {
      ...makeWaveState({
      wave: Math.min(totalWaves, initialSave.round),
      coins: initialSave.coins,
      escaped: initialSave.checkpoint.escaped,
      popped: initialSave.score,
      angles: initialSave.checkpoint.angles,
      }),
      completed: initialSave.round > totalWaves,
    };
  });
  const stateRef = useRef(state);
  const ads = useWaveAds();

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

  function updateCoins(coins, angles = stateRef.current.angles) {
    if (simulationRef.current) {
      simulationRef.current.coins = coins;
    }

    publish({ ...stateRef.current, coins, angles });
  }

  function earnAdCoins() {
    if (stateRef.current.gameOver) {
      return Promise.resolve(false);
    }

    return ads.runReward(() => {
      updateCoins(stateRef.current.coins + adCoinReward);
    });
  }

  function earnShipUnlock() {
    return stateRef.current.gameOver ? Promise.resolve(false) : ads.runReward();
  }

  function reset() {
    if (ads.isPending()) {
      return;
    }

    stopFrame(frameRef);
    simulationRef.current = null;
    checkpointRef.current = null;
    usedAdRetriesRef.current.clear();
    speedRef.current = 1;

    ads.reset();
    setSpeed(1);
    publish(makeWaveState());
  }

  function restoreCheckpoint(checkpoint, retriesLeft) {
    stopFrame(frameRef);
    simulationRef.current = null;
    checkpointRef.current = null;
    ads.clearClockPause();

    publish(makeWaveState({ ...checkpoint, retriesLeft }));
    return checkpoint.placements;
  }

  function repeat() {
    const checkpoint = checkpointRef.current;

    if (ads.isPending() || !checkpoint || checkpoint.retriesLeft === 0) {
      return null;
    }

    return restoreCheckpoint(checkpoint, checkpoint.retriesLeft - 1);
  }

  function canUseAdRetry(current) {
    return (
      ads.available &&
      current.gameOver &&
      current.retriesLeft === 0 &&
      !usedAdRetriesRef.current.has(current.wave)
    );
  }

  async function repeatWithAd() {
    const checkpoint = checkpointRef.current;

    if (!checkpoint || ads.isPending() || !canUseAdRetry(stateRef.current)) {
      return null;
    }

    const earned = await ads.runReward();

    if (!earned || checkpointRef.current !== checkpoint) {
      return null;
    }

    usedAdRetriesRef.current.add(checkpoint.wave);
    return restoreCheckpoint(checkpoint, 0);
  }

  function changeCoins(amount, spots) {
    const current = stateRef.current;
    const coins = current.coins + amount;
    const simulation = simulationRef.current;
    const island = islandRef.current;

    if (
      ads.isPending() ||
      current.gameOver ||
      !Number.isFinite(coins) ||
      coins < 0 ||
      (simulation && !island)
    ) {
      return false;
    }

    if (simulation) {
      updatePlacedRobots(simulation, island, spots);
    }

    updateCoins(coins, keepOccupiedAngles(current.angles, spots));
    return true;
  }

  function start(spots, placements) {
    const island = islandRef.current;
    const current = stateRef.current;

    if (
      current.wave > totalWaves ||
      (current.completed && current.wave >= totalWaves) ||
      !island ||
      ads.isPending() ||
      frameRef.current !== null ||
      current.gameOver
    ) {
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
    ads.clearClockPause();

    publish({
      ...makeWaveState(checkpoint),
      canRepeat: checkpoint.retriesLeft > 0,
      running: true,
    });

    startWaveFrames({
      frameRef,
      simulation,
      island,
      checkpoint,
      getSpeed: () => speedRef.current,
      shouldPause: ads.shouldPauseClock,
      onState(nextState) {
        if (transition(nextState)) {
          publish({ ...nextState, escaped: 0, angles: {}, coins: startingCoins(preview(nextState)) });
        } else {
          publish(nextState);
        }
        if (!nextState.running) {
          simulationRef.current = null;

          if (nextState.completed) {
            ads.afterCompletedWave(nextState.wave);
          }
        }
      },
    });
  }

  return {
    ...state,
    ...progress(preview(state)),
    campaignCompleted: state.completed && state.wave === totalWaves,
    speed,
    cycleSpeed,
    privacy: ads.privacy,
    canShowAds: ads.available,
    adPending: ads.pending,
    canAdRetry: canUseAdRetry(state),
    earnAdCoins,
    earnShipUnlock,
    changeCoins,
    start,
    repeat,
    repeatWithAd,
    reset,
  };
}
