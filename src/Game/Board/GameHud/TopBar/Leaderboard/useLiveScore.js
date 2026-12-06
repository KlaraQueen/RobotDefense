import { useEffect, useRef, useState } from "react";
import { saveLeaderboardScore } from "../../../../../leaderboard";

export const rankingRefreshMs = 5 * 60 * 1000;

export default function useLiveScore(popped) {
  const highestSeen = useRef(0);
  const highestSynced = useRef(0);
  const lastAttempt = useRef(-Infinity);
  const schedule = useRef(null);
  const [errorCode, setErrorCode] = useState(null);

  useEffect(() => {
    let active = true;
    let saving = false;
    let timer = null;

    function queue() {
      if (
        !active ||
        saving ||
        timer !== null ||
        highestSeen.current <= highestSynced.current
      ) {
        return;
      }

      const delay = Math.max(
        0,
        rankingRefreshMs - (performance.now() - lastAttempt.current),
      );

      timer = window.setTimeout(sync, delay);
    }

    async function sync() {
      timer = null;
      saving = true;
      lastAttempt.current = performance.now();

      const score = highestSeen.current;

      try {
        await saveLeaderboardScore(score);
        highestSynced.current = Math.max(highestSynced.current, score);

        if (active) {
          setErrorCode(null);
        }
      } catch (error) {
        if (active) {
          setErrorCode(error?.code ?? "unknown");
        }
      } finally {
        saving = false;
        queue();
      }
    }

    schedule.current = queue;
    queue();

    return () => {
      active = false;
      window.clearTimeout(timer);
      schedule.current = null;
    };
  }, []);

  useEffect(() => {
    if (Number.isSafeInteger(popped) && popped > highestSeen.current) {
      highestSeen.current = popped;
      schedule.current?.();
    }
  }, [popped]);

  return errorCode;
}
