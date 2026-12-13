import { useEffect, useRef, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../../../../../firebase";
import { saveLeaderboardScore } from "../../../../../leaderboard";

export const rankingRefreshMs = 5 * 60 * 1000;

export default function useLiveScore(popped) {
  const latest = useRef(0);
  const [errorCode, setErrorCode] = useState(null);

  useEffect(() => {
    let owner;
    let active = true;
    let saving = false;
    let synced = 0;
    let pending = 0;
    const key = (uid) => `rd.pending.v1.${uid || "guest"}`;
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      const uid = user?.uid ?? null;
      if (uid === owner) return;
      if (owner !== undefined && !(owner === null && user?.isAnonymous)) {
        latest.current = 0;
        pending = 0;
        synced = 0;
      }
      owner = uid;
      try {
        pending = Math.max(pending, Number(localStorage.getItem(key(uid))) || 0);
      } catch {
        // Private browsing may disable storage.
      }
    });
    function remember() {
      if (owner === undefined) return;
      pending = Math.max(pending, latest.current);
      try {
        if (pending > synced) localStorage.setItem(key(owner), String(pending));
      } catch {
        // Continue in memory.
      }
    }
    const timer = window.setInterval(async () => {
      if (saving || owner === undefined || (auth.currentUser?.uid ?? null) !== owner) return;
      remember();
      if (pending <= synced) return;
      const score = pending;
      const uid = owner;
      saving = true;
      try {
        await saveLeaderboardScore(score);
        if (!active || (uid !== owner && !(uid === null && auth.currentUser?.isAnonymous))) return;
        synced = score;
        setErrorCode(null);
        try {
          if (Number(localStorage.getItem(key(uid))) <= score) localStorage.removeItem(key(uid));
        } catch {
          // A repeated transaction only updates higher records.
        }
      } catch (error) {
        if (active) setErrorCode(error?.code ?? "unknown");
      } finally {
        saving = false;
      }
    }, 60000);
    window.addEventListener("pagehide", remember);
    return () => {
      remember();
      active = false;
      unsubscribe();
      window.clearInterval(timer);
      window.removeEventListener("pagehide", remember);
    };
  }, []);

  useEffect(() => {
    if (Number.isSafeInteger(popped)) latest.current = Math.max(latest.current, popped);
  }, [popped]);
  return errorCode;
}
