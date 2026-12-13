import { useEnglish } from "./Language";
import { useCallback, useEffect, useRef, useState } from "react";
import { onIdTokenChanged } from "firebase/auth";
import styled from "styled-components";
import { auth } from "../firebase";
import Board from "./Board";
import {
  loadRobotDefenseSave,
  saveCompletedWave,
} from "./Save/robotDefenseSave";

const SaveStatus = styled.p`
  &[data-sync] {
    position:absolute; inset:0 0 auto; z-index:10;
    background:#13333b; color:#ffe4a3; font-size:12px;
    max-height:40px; box-sizing:border-box; overflow:auto;
    padding:4px; overflow-wrap:anywhere;
  }
  margin: 0;
  padding: 12px;
  text-align: center;
`;

const resumeRequested =
  new URLSearchParams(window.location.search).get("continue") === "1";

export default function WebGame({ board }) {
  const [isSignedIn, setIsSignedIn] = useState(false);
  const [loaded, setLoaded] = useState(!resumeRequested);
  const [initialSave, setInitialSave] = useState(null);
  const [loadError, setLoadError] = useState(null);
  const [saveError, setSaveError] = useState(false);
  const saveQueue = useRef(Promise.resolve());

  useEffect(() => {
    return onIdTokenChanged(auth, (user) => {
      setIsSignedIn(Boolean(user && !user.isAnonymous));
    });
  }, []);

  useEffect(() => {
    if (!resumeRequested) {
      return undefined;
    }

    let active = true;

    async function resume() {
      try {
        await auth.authStateReady();
        const user = auth.currentUser;

        if (!user || user.isAnonymous) {
          if (active) {
            setLoadError("sign-in");
          }
          return;
        }

        const save = await loadRobotDefenseSave(user);

        if (!active) {
          return;
        }

        if (!save?.checkpoint || auth.currentUser?.uid !== user.uid) {
          setLoadError("missing");
          return;
        }

        if (save.localOnly) setSaveError(save);
        setInitialSave(save);
        setLoaded(true);
      } catch {
        if (active) {
          setLoadError("unavailable");
        }
      }
    }

    resume();

    return () => {
      active = false;
    };
  }, []);

  const retry = useRef(null);
  const latest = useRef(0);
  const onWaveCompleted = useCallback((snapshot, user = auth.currentUser) => {

    if (!user || user.isAnonymous) {
      return;
    }

    const sequence = ++latest.current;
    retry.current = null;
    saveQueue.current = saveQueue.current
      .then(async () => {
        if (auth.currentUser?.uid !== user.uid) {
          return;
        }

        const result = await saveCompletedWave(user, snapshot);
        if (sequence !== latest.current || auth.currentUser?.uid !== user.uid) return;
        retry.current = result?.localOnly ? { user, snapshot } : null;
        setSaveError(result?.localOnly ? result : false);
      })
      .catch((error) => {
        if (sequence !== latest.current || auth.currentUser?.uid !== user.uid) return;
        retry.current = { user, snapshot };
        setSaveError({ reason: error.code || "unknown" });
      });
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      const job = retry.current;
      if (job && auth.currentUser?.uid === job.user.uid) {
        retry.current = null;
        onWaveCompleted(job.snapshot, job.user);
      }
    }, 60000);
    return () => window.clearInterval(timer);
  }, [onWaveCompleted]);

  const english = useEnglish();

  if (!loaded) {
    if (!loadError) {
      return (
        <SaveStatus role="status">
          {english ? "Loading saved game…" : "Wczytywanie zapisanej gry…"}
        </SaveStatus>
      );
    }

    if (loadError === "sign-in") {
      return (
        <SaveStatus role="alert">
          {english ? "Sign in to continue. " : "Zaloguj się, aby kontynuować. "}
          <a href="/konto/">{english ? "My account" : "Moje konto"}</a>
        </SaveStatus>
      );
    }

    if (loadError === "missing") {
      return (
        <SaveStatus role="alert">
          {english
            ? "No saved game was found. "
            : "Nie znaleziono zapisanej gry. "}
          <a href={window.location.pathname}>
            {english ? "Start a new game" : "Zacznij nową grę"}
          </a>
        </SaveStatus>
      );
    }

    return (
      <SaveStatus role="alert">
        {english
          ? "Could not load the saved game. "
          : "Nie udało się wczytać zapisu. "}
        <a href={window.location.href}>
          {english ? "Try again" : "Spróbuj ponownie"}
        </a>
      </SaveStatus>
    );
  }

  return (
    <>
      {saveError && (
        <SaveStatus role="alert" data-sync="true">
          {saveError.localOnly
            ? (english ? "Local save only. Account not synced." : "Zapis lokalny. Brak synchronizacji z kontem.")
            : (english ? "Save failed. Retrying shortly." : "Błąd zapisu. Ponowimy próbę.")}
          {saveError.stage && " · " + (english
            ? { read: "Read", create: "Create", update: "Update" }
            : { read: "Odczyt", create: "Nowy zapis", update: "Aktualizacja" })[saveError.stage]}
          {saveError.reason && " (" + saveError.reason + ")"}
        </SaveStatus>
      )}

      <Board
        board={board}
        isSignedIn={isSignedIn}
        initialSave={initialSave}
        onWaveCompleted={onWaveCompleted}
      />
    </>
  );
}
