import { useEnglish } from "../../../../Language";
import RankDialog from "./RankDialog";
import { useId, useMemo, useState } from "react";
import { sampleNames } from "../../../../../leaderboard/names";
import { getTopRows, topBots, countAhead } from "../../../../../leaderboard/sampleRows";
import RankingRows from "./RankingRows";
import { RankButton, RankingSection, Status } from "./styled";

const nicknameKey = "monkey-defense.local-nickname";
const localPlayerId = "local-player";

function readNickname() {
  try {
    const saved = window.localStorage.getItem(nicknameKey);

    if (saved) {
      return saved;
    }
  } catch {
    // The game can still display a nickname for this session.
  }

  const name = sampleNames[Math.floor(Math.random() * sampleNames.length)];
  const suffix = 100 + Math.floor(Math.random() * 900);

  return `${name.slice(0, 20)}${suffix}`;
}

export default function LocalRanking({ bestPopped = 0 }) {
  const panelId = useId();
  const [open, setOpen] = useState(false);
  const [nickname] = useState(readNickname);
  const english = useEnglish();
  const label = english ? "Local ranking" : "Ranking lokalny";
  const position =
    bestPopped > 0
      ? 1 + countAhead(bestPopped)
      : null;

  const rows = useMemo(() => {
    if (!open) {
      return [];
    }

    const player = { id: localPlayerId, nickname, bestPopped };
    return getTopRows(bestPopped > 0 ? [...topBots, player] : topBots);
  }, [bestPopped, nickname, open]);

  function toggle() {
    if (!open) {
      try {
        window.localStorage.setItem(nicknameKey, nickname);
      } catch {
        // The current nickname remains available until the page closes.
      }
    }

    setOpen(!open);
  }

  return (
    <RankingSection>
      <RankButton
        type="button"
        aria-expanded={open}
        aria-controls={open ? panelId : undefined}
        onClick={toggle}
      >
        {english ? "Leaderboard" : "Ranking"} {position ? `#${position}` : "—"}
        
      </RankButton>

      {open && (
        <RankDialog id={panelId} label={label} dismiss={() => setOpen(false)}>
          {position && (
            <Status>
              {english ? "Your place" : "Twoje miejsce"} #{position}
              {" · "}
              {nickname}
              {" · "}
              {bestPopped}
            </Status>
          )}

          <RankingRows rows={rows} playerId={localPlayerId} />
        </RankDialog>
      )}
    </RankingSection>
  );
}
