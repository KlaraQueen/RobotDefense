import { useEffect, useRef, useState } from "react";
import { saveLeaderboardScore } from "../../../../../leaderboard";

const syncInterval = 5000;

export default function useLiveScore(popped) {
  const highestSeen = useRef(0);
  const highestSynced = useRef(0);
  const lastAttempt = useRef(-Infinity);
  const timer = useRef(null);
  const saving = useRef(false);
  const mounted = useRef(false);

  const [errorCode, setErrorCode] = useState(null);

  useEffect(() => {
    mounted.current = true;

    return () => {
      mounted.current = false;
      window.clearTimeout(timer.current);
      timer.current = null;
    };
  }, []);

  useEffect(() => {
    if (!Number.isSafeInteger(popped) || popped < 0) {
      return;
    }

    highestSeen.current = Math.max(highestSeen.current, popped);

    function scheduleSave() {
      if (
        !mounted.current ||
        saving.current ||
        timer.current !== null ||
        highestSeen.current <= highestSynced.current
      ) {
        return;
      }

      const delay = Math.max(
        0,
        syncInterval - (performance.now() - lastAttempt.current),
      );

      timer.current = window.setTimeout(sync, delay);
    }

    async function sync() {
      timer.current = null;
      saving.current = true;
      lastAttempt.current = performance.now();

      const score = highestSeen.current;
      let saved = false;

      try {
        await saveLeaderboardScore(score);
        highestSynced.current = score;
        saved = true;

        if (mounted.current) {
          setErrorCode(null);
        }
      } catch (error) {
        if (mounted.current) {
          setErrorCode(error?.code ?? "unknown");
        }
      } finally {
        saving.current = false;

        if (saved) {
          scheduleSave();
        }
      }
    }

    scheduleSave();
  }, [popped]);

  return errorCode;
}
