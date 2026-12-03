import { useEffect, useId, useRef, useState } from "react";
import { saveLeaderboardScore } from "../../../leaderboard";
import ResetConfirmation from "../ResetConfirmation";
import { chanceLimit, retryLimit } from "../useWave";
import {
  Actions,
  ChanceBadge,
  Description,
  Dialog,
  Heading,
  Heart,
  Panel,
  RetryButton,
  RestartButton,
  RetryCount,
  WaveLabel,
} from "./styled";

export default function GameOver({ wave, text, onRetry, onAdRetry, onReset }) {
  const [confirming, setConfirming] = useState(false);
  const [adFailed, setAdFailed] = useState(false);
  const [scoreSaveFailed, setScoreSaveFailed] = useState(false);
  const dialogRef = useRef(null);
  const titleId = useId();
  const descriptionId = useId();

  const { adPending, canAdRetry, canRepeat, popped } = wave;
  const hasRetry = canAdRetry || canRepeat;

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog.open) {
      dialog.showModal();
    }

    return () => {
      if (dialog.open) {
        dialog.close();
      }
    };
  }, []);

  useEffect(() => {
    if (hasRetry || adPending) {
      return undefined;
    }

    let current = true;

    saveLeaderboardScore(popped).catch(() => {
      if (current) {
        setScoreSaveFailed(true);
      }
    });

    return () => {
      current = false;
    };
  }, [adPending, hasRetry, popped]);

  function handleCancel(event) {
    event.preventDefault();

    if (confirming && !adPending) {
      setConfirming(false);
    }
  }

  async function retryWithAd() {
    setAdFailed(false);

    if (!(await onAdRetry())) {
      setAdFailed(true);
    }
  }

  function confirmRestart() {
    saveLeaderboardScore(popped).catch((error) => {
      console.warn("Could not save Robot Defense score:", error?.code);
    });

    onReset();
  }

  return (
    <Dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      aria-describedby={confirming ? undefined : descriptionId}
      onCancel={handleCancel}
    >
      <Panel>
        {confirming ? (
          <ResetConfirmation
            titleId={titleId}
            text={text}
            onConfirm={confirmRestart}
            onCancel={() => setConfirming(false)}
          />
        ) : (
          <>
            <ChanceBadge>
              <Heart aria-hidden="true">♥</Heart>
              <strong>
                {wave.escaped}/{chanceLimit}
              </strong>
            </ChanceBadge>

            <WaveLabel>
              {text.wave} {wave.wave}
            </WaveLabel>

            <Heading id={titleId}>{text.gameOver}</Heading>
            <Description id={descriptionId}>
              {text.gameOverDescription}
            </Description>

            <RetryCount>
              {text.retriesLeft}{" "}
              <strong>
                {wave.retriesLeft}/{retryLimit}
              </strong>
            </RetryCount>

            {adFailed && (
              <Description role="status">{text.adRetryFailed}</Description>
            )}

            {scoreSaveFailed && (
              <Description role="status">
                {document.documentElement.lang === "en"
                  ? "Could not save your score to the leaderboard."
                  : "Nie udało się zapisać wyniku w rankingu."}
              </Description>
            )}

            <Actions>
              {canAdRetry ? (
                <RetryButton
                  type="button"
                  disabled={adPending}
                  onClick={retryWithAd}
                >
                  {adPending ? text.adLoading : `▶ ${text.adRetryWave}`}
                </RetryButton>
              ) : (
                <RetryButton
                  type="button"
                  disabled={adPending || !canRepeat}
                  onClick={onRetry}
                >
                  {text.retryWave}
                </RetryButton>
              )}

              <RestartButton
                type="button"
                disabled={adPending}
                onClick={() => setConfirming(true)}
              >
                {text.resetGame}
              </RestartButton>
            </Actions>
          </>
        )}
      </Panel>
    </Dialog>
  );
}
