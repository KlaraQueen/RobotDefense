import { advanceSimulation } from "./simulation";

const simulationStep = 1000 / 120;
const maxFrameDelta = 50;
const renderInterval = 1000 / 30;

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
  let previousTime;
  let nextRenderTime;
  let pendingTime = 0;
  let stateToRender;

  function frame(time) {
    if (shouldPause()) {
      previousTime = time;
      nextRenderTime = undefined;
      frameRef.current = requestAnimationFrame(frame);
      return;
    }

    if (previousTime === undefined) {
      stateToRender = advanceSimulation(simulation, island, 0, checkpoint);
    } else {
      const realDelta = Math.min(time - previousTime, maxFrameDelta);
      pendingTime += realDelta * getSpeed();

      while (pendingTime >= simulationStep) {
        pendingTime -= simulationStep;

        stateToRender = advanceSimulation(
          simulation,
          island,
          simulationStep,
          checkpoint,
        );

        if (!stateToRender.running) {
          break;
        }
      }
    }

    previousTime = time;

    if (stateToRender?.running === false) {
      frameRef.current = null;
      onState(stateToRender);
      return;
    }

    frameRef.current = requestAnimationFrame(frame);

    if (
      stateToRender &&
      (nextRenderTime === undefined || time >= nextRenderTime)
    ) {
      nextRenderTime =
        nextRenderTime === undefined
          ? time + renderInterval
          : Math.max(time, nextRenderTime + renderInterval);

      const nextState = stateToRender;
      stateToRender = undefined;
      onState(nextState);
    }
  }

  frameRef.current = requestAnimationFrame(frame);
}
