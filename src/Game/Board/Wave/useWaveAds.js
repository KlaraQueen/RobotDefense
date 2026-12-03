import { useEffect, useRef, useState } from "react";
import { Capacitor } from "@capacitor/core";
import { showRewardedAd, showWaveAd } from "../../Ads";

const wavesBetweenAds = 3;

export default function useWaveAds() {
  const requestRef = useRef(null);
  const resumeClockRef = useRef(false);
  const attemptedWavesRef = useRef(new Set());
  const [pending, setPending] = useState(false);

  const available = Capacitor.getPlatform() === "android";

  useEffect(() => {
    return () => {
      requestRef.current = null;
    };
  }, []);

  function isPending() {
    return requestRef.current !== null;
  }

  async function run(showAd, onSuccess) {
    if (!available || isPending()) {
      return false;
    }

    const request = {};
    requestRef.current = request;
    setPending(true);

    try {
      const success = await showAd();

      if (!success || requestRef.current !== request) {
        return false;
      }

      onSuccess?.();
      return true;
    } catch {
      return false;
    } finally {
      if (requestRef.current === request) {
        requestRef.current = null;
        resumeClockRef.current = true;
        setPending(false);
      }
    }
  }

  function runReward(onReward) {
    return run(showRewardedAd, onReward);
  }

  function afterCompletedWave(waveNumber) {
    const attempted = attemptedWavesRef.current;

    if (
      !available ||
      isPending() ||
      waveNumber % wavesBetweenAds !== 0 ||
      attempted.has(waveNumber)
    ) {
      return;
    }

    attempted.add(waveNumber);
    void run(showWaveAd);
  }

  function shouldPauseClock() {
    if (isPending()) {
      return true;
    }

    const resumed = resumeClockRef.current;
    resumeClockRef.current = false;
    return resumed;
  }

  function clearClockPause() {
    resumeClockRef.current = false;
  }

  function reset() {
    attemptedWavesRef.current.clear();
    clearClockPause();
  }

  return {
    available,
    pending,
    isPending,
    runReward,
    afterCompletedWave,
    shouldPauseClock,
    clearClockPause,
    reset,
  };
}
