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

  const onWaveCompleted = useCallback((snapshot) => {
    const user = auth.currentUser;

    if (!user || user.isAnonymous) {
      return;
    }

    saveQueue.current = saveQueue.current
      .then(async () => {
        if (auth.currentUser?.uid !== user.uid) {
          return;
        }

        await saveCompletedWave(user, snapshot);
        setSaveError(false);
      })
      .catch(() => {
        setSaveError(true);
      });
  }, []);

  const english = document.documentElement.lang === "en";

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
        <SaveStatus role="alert">
          {english
            ? "Could not save your progress."
            : "Nie udało się zapisać postępu na koncie."}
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
