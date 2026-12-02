import { useEffect, useState } from "react";

const storageKey = "monkey-defense.best-popped";

function readBestPopped() {
  try {
    const saved = Number(window.localStorage.getItem(storageKey));

    return Number.isSafeInteger(saved) && saved > 0 ? saved : 0;
  } catch {
    return 0;
  }
}

export default function useBestPopped(popped) {
  const [best, setBest] = useState(readBestPopped);

  useEffect(() => {
    if (popped <= best) {
      return;
    }

    const nextBest = Math.max(popped, readBestPopped());

    setBest(nextBest);

    try {
      window.localStorage.setItem(storageKey, String(nextBest));
    } catch {}
  }, [best, popped]);

  return Math.max(best, popped);
}
