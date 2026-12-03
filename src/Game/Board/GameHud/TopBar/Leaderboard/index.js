import { useEffect, useId, useState } from "react";
import { onIdTokenChanged } from "firebase/auth";
import {
  doc,
  getCountFromServer,
  limit,
  onSnapshot,
  orderBy,
  query,
  where,
} from "firebase/firestore";
import { auth } from "../../../../../firebase";
import { bots, leaderboard } from "../../../../../leaderboard";
import { changeLeaderboardNickname } from "../../../../../leaderboard/nickname";
import {
  NameField,
  NameForm,
  NameLabel,
  Panel,
  PlayerName,
  PlayerPosition,
  RankButton,
  RankingList,
  RankingRow,
  RankingSection,
  SaveNameButton,
  Score,
  Status,
} from "./styled";
import useLiveScore from "./useLiveScore";

const topPlayers = query(
  leaderboard,
  orderBy("bestPopped", "desc"),
  limit(100),
);

function compareScores(left, right) {
  return right.bestPopped - left.bestPopped || left.id.localeCompare(right.id);
}

function getNameError(code, english) {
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

export default function Leaderboard({ popped }) {
  const panelId = useId();
  const nicknameId = useId();
  const [open, setOpen] = useState(false);
  const [identity, setIdentity] = useState(null);
  const [player, setPlayer] = useState(null);
  const [rank, setRank] = useState(null);
  const [players, setPlayers] = useState([]);
  const [readError, setReadError] = useState(null);
  const [draftName, setDraftName] = useState("");
  const [savingName, setSavingName] = useState(false);
  const [nameError, setNameError] = useState(null);

  const saveError = useLiveScore(popped);
  const english = document.documentElement.lang === "en";
  const label = english ? "Rank" : "Ranking";
  const uid = identity?.uid;
  const displayedRank = rank?.uid === uid ? rank?.position : null;
  const currentPlayer = player?.id === uid ? player : null;

  useEffect(() => {
    return onIdTokenChanged(auth, (user) => {
      setIdentity(
        user ? { uid: user.uid, isAnonymous: user.isAnonymous } : null,
      );
    });
  }, []);

  useEffect(() => {
    setPlayer(null);
    setDraftName("");
    setNameError(null);

    if (!uid) {
      return undefined;
    }

    return onSnapshot(
      doc(leaderboard, uid),
      (snapshot) => {
        setPlayer(snapshot.exists() ? { id: uid, ...snapshot.data() } : null);
      },
      (error) => setReadError(error.code),
    );
  }, [uid]);

  useEffect(() => {
    if (!open) {
      return undefined;
    }

    return onSnapshot(
      topPlayers,
      (snapshot) => {
        setPlayers(
          snapshot.docs.map((entry) => ({ id: entry.id, ...entry.data() })),
        );
        setReadError(null);
      },
      (error) => setReadError(error.code),
    );
  }, [open]);

  useEffect(() => {
    if (!currentPlayer) {
      setRank(null);
      return undefined;
    }

    let current = true;

    async function refreshRank() {
      try {
        const ahead = query(
          leaderboard,
          where("bestPopped", ">", currentPlayer.bestPopped),
        );
        const snapshot = await getCountFromServer(ahead);
        const botsAhead = bots.filter(
          (entry) => entry.bestPopped > currentPlayer.bestPopped,
        ).length;

        if (current) {
          setRank({ uid, position: snapshot.data().count + botsAhead + 1 });
        }
      } catch (error) {
        if (current) {
          setReadError(error.code);
        }
      }
    }

    refreshRank();
    const timer = window.setInterval(refreshRank, 15000);

    return () => {
      current = false;
      window.clearInterval(timer);
    };
  }, [currentPlayer, open, players, uid]);

  async function saveName(event) {
    event.preventDefault();
    setSavingName(true);
    setNameError(null);

    try {
      await changeLeaderboardNickname(draftName);
      setDraftName("");
    } catch (error) {
      setNameError(error.message);
    } finally {
      setSavingName(false);
    }
  }

  const rows = [...players, ...bots].sort(compareScores).slice(0, 100);

  return (
    <RankingSection>
      <RankButton
        type="button"
        aria-expanded={open}
        aria-controls={open ? panelId : undefined}
        onClick={() => setOpen((previous) => !previous)}
      >
        {label} {displayedRank ? `#${displayedRank}` : "—"}
        {open ? " ▴" : " ▾"}
      </RankButton>

      {open && (
        <Panel
          id={panelId}
          aria-label={english ? "Leaderboard" : "Ranking graczy"}
        >
          <RankingList tabIndex={0}>
            {rows.map((entry) => {
              const position =
                rows.findIndex((row) => row.bestPopped === entry.bestPopped) +
                1;

              return (
                <RankingRow
                  key={entry.id}
                  $current={!entry.bot && entry.id === uid}
                >
                  <PlayerPosition>#{position}</PlayerPosition>
                  <PlayerName>{entry.nickname}</PlayerName>
                  <Score>{entry.bestPopped}</Score>
                </RankingRow>
              );
            })}
          </RankingList>

          {currentPlayer && (
            <Status>
              {english ? "You" : "Ty"}: {currentPlayer.nickname}
              {" · "}
              {currentPlayer.bestPopped}
              {displayedRank ? ` · #${displayedRank}` : ""}
            </Status>
          )}

          {currentPlayer && identity && !identity.isAnonymous && (
            <NameForm onSubmit={saveName}>
              <NameLabel htmlFor={nicknameId}>
                {english ? "Leaderboard nickname" : "Nick w rankingu"}
              </NameLabel>
              <NameField
                id={nicknameId}
                value={draftName}
                placeholder={currentPlayer.nickname}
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
            <Status role="status">{getNameError(nameError, english)}</Status>
          )}

          {saveError && (
            <Status role="status">
              {english ? "Score could not be saved" : "Nie zapisano wyniku"} (
              {saveError})
            </Status>
          )}

          {readError && (
            <Status role="status">
              {english ? "Live ranking unavailable" : "Błąd odczytu rankingu"} (
              {readError})
            </Status>
          )}
        </Panel>
      )}
    </RankingSection>
  );
}
