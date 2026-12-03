import Chances from "../Chances";
import { Actions, ChancesPanel, StartButton } from "./styled";

export default function BottomBar({
  chancesLost,
  running,
  adPending,
  onStart,
  text,
}) {
  const startLabel = adPending
    ? text.adLoading
    : running
      ? text.waveRunning
      : text.start;

  return (
    <Actions>
      <ChancesPanel>
        <Chances value={chancesLost} label={text.chancesLost} announce />
      </ChancesPanel>

      <StartButton
        type="button"
        disabled={running || adPending}
        onClick={onStart}
      >
        {startLabel}
      </StartButton>
    </Actions>
  );
}
