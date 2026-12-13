import { advanceSimulation } from "./simulation";

const simulationStep = 1000 / 120;
const maxFrameDelta = 50;

export function stopFrame(frameRef) {
  if (frameRef.current !== null) {
    cancelAnimationFrame(frameRef.current);
    frameRef.current = null;
  }
}

export function startWaveFrames({
  frameRef,
  simulation,
  island,
  checkpoint,
  getSpeed,
  shouldPause,
  onState,
}) {
  const portrait = window.matchMedia("(orientation: portrait)");
  let previousTime;
  let pendingTime = 0;

  function frame(time) {
    if (portrait.matches || shouldPause()) {
      previousTime = time;
      frameRef.current = requestAnimationFrame(frame);
      return;
    }

    let nextState;

    if (previousTime === undefined) {
      nextState = advanceSimulation(simulation, island, 0, checkpoint);
    } else {
      const realDelta = Math.min(time - previousTime, maxFrameDelta);
      pendingTime += realDelta * getSpeed();

      while (pendingTime >= simulationStep) {
        pendingTime -= simulationStep;

        const isLastStepThisFrame = pendingTime < simulationStep;

        nextState = advanceSimulation(
          simulation,
          island,
          simulationStep,
          checkpoint,
          isLastStepThisFrame,
        );

        if (nextState?.running === false) {
          break;
        }
      }
    }

    previousTime = time;

    frameRef.current =
      nextState?.running === false ? null : requestAnimationFrame(frame);

    if (nextState) {
      onState(nextState);
    }
  }

  frameRef.current = requestAnimationFrame(frame);
}
