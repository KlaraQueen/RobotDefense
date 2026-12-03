import { useId, useRef } from "react";
import ResetConfirmation from "../../../ResetConfirmation";
import { Dialog, Panel } from "../../GameMenu/styled";
import { ActionIcon, ActionLabel, WaveActionButton } from "./styled";

export default function WaveActions({ onRetry, onReset, adPending, text }) {
  const dialogRef = useRef(null);
  const titleId = useId();

  function closeConfirmation() {
    dialogRef.current.close();
  }

  function confirmReset() {
    closeConfirmation();
    onReset();
  }

  return (
    <>
      <WaveActionButton
        type="button"
        aria-label={text.retryWave}
        title={text.retryWave}
        disabled={adPending || !onRetry}
        onClick={onRetry}
      >
        <ActionIcon aria-hidden="true">↶</ActionIcon>
        <ActionLabel>{text.retryWave}</ActionLabel>
      </WaveActionButton>

      <WaveActionButton
        type="button"
        aria-label={text.resetGame}
        title={text.resetGame}
        aria-haspopup="dialog"
        disabled={adPending || !onReset}
        onClick={() => dialogRef.current.showModal()}
      >
        <ActionIcon aria-hidden="true">⟲</ActionIcon>
        <ActionLabel>{text.resetGame}</ActionLabel>
      </WaveActionButton>

      <Dialog ref={dialogRef} aria-labelledby={titleId}>
        <Panel>
          <ResetConfirmation
            titleId={titleId}
            text={text}
            onConfirm={confirmReset}
            onCancel={closeConfirmation}
          />
        </Panel>
      </Dialog>
    </>
  );
}
