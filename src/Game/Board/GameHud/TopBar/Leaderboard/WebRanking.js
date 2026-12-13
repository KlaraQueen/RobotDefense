import { useEnglish } from "../../../../Language";
import RankDialog from "./RankDialog";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { onIdTokenChanged } from "firebase/auth";
import {
  doc,
  getCountFromServer,
  getDocFromServer,
  getDocsFromServer,
  limit,
  orderBy,
  query,
  where,
} from "firebase/firestore";
import { auth } from "../../../../../firebase";
import { leaderboard, syncProfileName } from "../../../../../leaderboard";
import { getTopRows, topBots, countAhead } from "../../../../../leaderboard/sampleRows";
import RankingRows from "./RankingRows";
import {
  RankButton,
  RankingSection,
  Status,
} from "./styled";
import useLiveScore, { rankingRefreshMs } from "./useLiveScore";

const topPlayers = query(
  leaderboard,
  orderBy("bestPopped", "desc"),
  limit(1000),
);

function nameErrorMessage(code, english) {
  if (code === "profile-missing") {
    return english ? "Set a nickname in your GameVibe profile." : "Ustaw nick w profilu GameVibe.";
  }
  if (code === "nickname-taken") {
    return english ? "This nickname is taken." : "Ten nick jest już zajęty.";
  }

  if (code === "invalid-nickname") {
    return english
      ? "Use 3–24 letters a–z, digits or underscores."
      : "Użyj od 3 do 24 znaków: liter a–z, cyfr lub podkreśleń.";
  }

  return english ? "Could not save your nickname." : "Nie zapisano nicku.";
}

export default function WebRanking({ popped }) {
  const panelId = useId();
  const topFetchedAt = useRef(-Infinity);

  const [open, setOpen] = useState(false);
  const [identity, setIdentity] = useState(null);
  const [personal, setPersonal] = useState(null);
  const [players, setPlayers] = useState([]);
  const [topError, setTopError] = useState(null);
  const [personalError, setPersonalError] = useState(null);
  const [nameError, setNameError] = useState(null);

  const saveError = useLiveScore(popped);
  const english = useEnglish();
  const uid = identity?.uid;
  const anonymous = identity?.isAnonymous;
  const myEntry = personal?.uid === uid ? personal : null;
  const position = myEntry?.position;
  const readError = topError ?? personalError;

  useEffect(() => {
    return onIdTokenChanged(auth, (user) => {
      setIdentity(
        user ? { uid: user.uid, isAnonymous: user.isAnonymous } : null,
      );
    });
  }, []);

  useEffect(() => {
    setNameError(null);
    setPersonalError(null);

    if (!uid) {
      setPersonal(null);
      return undefined;
    }

    let active = true;

    async function refreshPersonal() {
      try {
        if (!anonymous) {
          try {
            await syncProfileName(uid);
            if (active) setNameError(null);
          } catch (error) {
            if (active) setNameError(error.message);
          }
        }
        if (!active) return;
        const snapshot = await getDocFromServer(doc(leaderboard, uid));

        if (!snapshot.exists()) {
          if (active) {
            setPersonal(null);
            setPersonalError(null);
          }
          return;
        }

        const { nickname, bestPopped } = snapshot.data();
        const ahead = query(leaderboard, where("bestPopped", ">", bestPopped));
        const count = await getCountFromServer(ahead);
        const sampleAhead = countAhead(bestPopped);

        if (active) {
          setPersonal({
            uid,
            nickname,
            bestPopped,
            position: count.data().count + sampleAhead + 1,
          });
          setPersonalError(null);
        }
      } catch (error) {
        if (active) {
          setPersonalError(error?.code ?? "unknown");
        }
      }
    }

    window.addEventListener("rd-score-saved", refreshPersonal);
    refreshPersonal();
    const timer = window.setInterval(refreshPersonal, rankingRefreshMs);

    return () => {
      active = false;
      window.removeEventListener("rd-score-saved", refreshPersonal);
      window.clearInterval(timer);
    };
  }, [uid, anonymous]);

  useEffect(() => {
    if (!open) {
      return undefined;
    }

    let active = true;
    let timer;

    async function refreshTop() {
      

      try {
        const snapshot = await getDocsFromServer(topPlayers);

        if (active) {
          topFetchedAt.current = performance.now();
          setPlayers(
            snapshot.docs.map((entry) => ({ id: entry.id, ...entry.data() })),
          );
          setTopError(null);
        }
      } catch (error) {
        if (active) {
          setTopError(error?.code ?? "unknown");
        }
      } finally {
        if (active) {
          timer = window.setTimeout(refreshTop, rankingRefreshMs);
        }
      }
    }

    const delay = Math.max(
      0,
      rankingRefreshMs - (performance.now() - topFetchedAt.current),
    );
    timer = window.setTimeout(refreshTop, delay);

    return () => {
      active = false;
      window.clearTimeout(timer);
    };
  }, [open]);

  const rows = useMemo(
    () => getTopRows([
      ...players.filter((entry) => !myEntry || entry.id !== uid),
      ...(myEntry ? [{ ...myEntry, id: uid }] : []),
      ...topBots,
    ]),
    [players, myEntry, uid],
  );

  const label = english ? "Leaderboard" : "Ranking";

  return (
    <RankingSection>
      <RankButton
        type="button"
        aria-expanded={open}
        aria-controls={open ? panelId : undefined}
        onClick={() => setOpen((previous) => !previous)}
      >
        {english ? "Leaderboard" : "Ranking"} {position ? `#${position}` : "—"}
        
      </RankButton>

      {open && (
        <RankDialog id={panelId} label={label} dismiss={() => setOpen(false)}>
          <RankingRows rows={rows} playerId={uid} />

          <Status>
            {english
              ? "New records sync every minute. Top 1000 refreshes every 5 min."
              : "Nowe rekordy wysyłamy co minutę. Top 1000 odświeżamy co 5 min."}
          </Status>

          {myEntry && (
            <Status>
              {english ? "You" : "Ty"}: {myEntry.nickname}
              {" · "}
              {myEntry.bestPopped}
              {" · "}#{myEntry.position}
            </Status>
          )}

          {nameError && (
            <Status role="status">
              {nameErrorMessage(nameError, english)}
            </Status>
          )}

          {saveError && (
            <Status role="status">
              {english ? "Score could not be saved" : "Nie zapisano wyniku"} (
              {saveError})
            </Status>
          )}

          {readError && (
            <Status role="status">
              {english ? "Could not load scores" : "Błąd odczytu rankingu"} (
              {readError})
            </Status>
          )}
        </RankDialog>
      )}
    </RankingSection>
  );
}
