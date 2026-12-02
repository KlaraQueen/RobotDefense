import Chances from "../Chances";
import { Actions, ChancesPanel, StartButton } from "./styled";

export default function BottomBar({ chancesLost, running, onStart, text }) {
  return (
    <Actions>
      <ChancesPanel>
        <Chances value={chancesLost} label={text.chancesLost} announce />
      </ChancesPanel>

      <StartButton type="button" disabled={running} onClick={onStart}>
        {running ? text.waveRunning : text.start}
      </StartButton>
    </Actions>
  );
}
