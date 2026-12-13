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
import { leaderboard } from "../../../../../leaderboard";
import { changeLeaderboardNickname } from "../../../../../leaderboard/nickname";
import { getTopRows, topBots, countAhead } from "../../../../../leaderboard/sampleRows";
import RankingRows from "./RankingRows";
import {
  NameField,
  NameForm,
  NameLabel,
  RankButton,
  RankingSection,
  SaveNameButton,
  Status,
} from "./styled";
import useLiveScore, { rankingRefreshMs } from "./useLiveScore";

const topPlayers = query(
  leaderboard,
  orderBy("bestPopped", "desc"),
  limit(100),
);

function nameErrorMessage(code, english) {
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
  const nicknameId = useId();
  const topFetchedAt = useRef(-Infinity);

  const [open, setOpen] = useState(false);
  const [identity, setIdentity] = useState(null);
  const [personal, setPersonal] = useState(null);
  const [players, setPlayers] = useState([]);
  const [topError, setTopError] = useState(null);
  const [personalError, setPersonalError] = useState(null);
  const [draftName, setDraftName] = useState("");
  const [savingName, setSavingName] = useState(false);
  const [nameError, setNameError] = useState(null);

  const saveError = useLiveScore(popped);
  const english = useEnglish();
  const uid = identity?.uid;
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
    setDraftName("");
    setNameError(null);
    setPersonalError(null);

    if (!uid) {
      setPersonal(null);
      return undefined;
    }

    let active = true;

    async function refreshPersonal() {
      try {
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

    refreshPersonal();
    const timer = window.setInterval(refreshPersonal, rankingRefreshMs);

    return () => {
      active = false;
      window.clearInterval(timer);
    };
  }, [uid]);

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

  async function saveName(event) {
    event.preventDefault();
    setSavingName(true);
    setNameError(null);

    try {
      await changeLeaderboardNickname(draftName);
      const nickname = draftName.trim().toLowerCase();

      setPersonal((entry) =>
        entry?.uid === uid ? { ...entry, nickname } : entry,
      );
      setPlayers((entries) =>
        entries.map((entry) =>
          entry.id === uid ? { ...entry, nickname } : entry,
        ),
      );
      setDraftName("");
    } catch (error) {
      setNameError(error.message);
    } finally {
      setSavingName(false);
    }
  }

  const rows = useMemo(
    () => getTopRows([...players, ...topBots]),
    [players],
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
              ? "New records sync every minute. Top 100 refreshes every 5 min."
              : "Nowe rekordy wysyłamy co minutę. Top 100 odświeżamy co 5 min."}
          </Status>

          {myEntry && (
            <Status>
              {english ? "You" : "Ty"}: {myEntry.nickname}
              {" · "}
              {myEntry.bestPopped}
              {" · "}#{myEntry.position}
            </Status>
          )}

          {myEntry && identity && !identity.isAnonymous && (
            <NameForm onSubmit={saveName}>
              <NameLabel htmlFor={nicknameId}>
                {english ? "Leaderboard nickname" : "Nick w rankingu"}
              </NameLabel>
              <NameField
                id={nicknameId}
                value={draftName}
                placeholder={myEntry.nickname}
                onChange={(event) => {
                  setDraftName(event.target.value);
                  setNameError(null);
                }}
                minLength={3}
                maxLength={24}
                required
              />
              <SaveNameButton
                type="submit"
                disabled={savingName || draftName.trim().length < 3}
              >
                {english ? "Save nickname" : "Zapisz nick"}
              </SaveNameButton>
            </NameForm>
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
