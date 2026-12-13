import styled from "styled-components";
import Chances from "../Chances";
import { IconButton, Stat, StatLabel, StatValue } from "../styled";
import useBestPopped from "../useBestPopped";
import Leaderboard from "./Leaderboard";
import RewardCoins from "./RewardCoins";
import WaveActions from "./WaveActions";
import { Bar, Controls, Stats } from "./styled";

const Campaign = styled(Stat)`
  display: grid;
  align-content: center;
  gap: 4px;
`;

const CampaignRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  white-space: nowrap;
`;

const CampaignValue = styled.strong`
  color: ${({ $final, theme }) => ($final ? "#ffb347" : theme.colors.hud.text)};
  font-size: clamp(0.75rem, 1.2vw, 1rem);
  font-weight: 800;
  font-variant-numeric: tabular-nums;
  line-height: 1.15;
`;

const CoinsValue = styled(StatValue)`
  color: ${({ theme }) => theme.colors.status.coins};
`;

export default function TopBar({
  waveNumber,
  coins,
  chancesLost,
  popped = 0,
  speed,
  onCycleSpeed,
  onOpenMenu,
  onEarnAdCoins,
  onRetry,
  onReset,
  adPending,
  menuId,
  text,
}) {
  const bestPopped = useBestPopped(popped);

  const totalBoards = 100;
  const roundsPerBoard = 10;

  const currentWave = Math.min(
    totalBoards * roundsPerBoard,
    Math.max(1, Math.floor(Number(waveNumber) || 1)),
  );

  const boardNumber = Math.ceil(currentWave / roundsPerBoard);

  const roundNumber = ((currentWave - 1) % roundsPerBoard) + 1;

  const isFinalRound = roundNumber === roundsPerBoard;

  return (
    <Bar>
      <Stats aria-label={text.results}>
        <Campaign>
          <CampaignRow>
            <StatLabel>{text.board ?? "Plansza"}</StatLabel>

            <CampaignValue>
              {boardNumber}/{totalBoards}
            </CampaignValue>
          </CampaignRow>

          <CampaignRow>
            <StatLabel>{text.round ?? "Runda"}</StatLabel>

            <CampaignValue $final={isFinalRound}>
              {roundNumber}/{roundsPerBoard}
            </CampaignValue>
          </CampaignRow>
        </Campaign>

        <Stat>
          <StatLabel>{text.coins}</StatLabel>
          <CoinsValue>{coins}</CoinsValue>
        </Stat>

        <Chances value={chancesLost} label={text.chancesLost} />

        <Stat>
          <StatLabel>{text.popped}</StatLabel>
          <StatValue>{popped}</StatValue>
        </Stat>

        <Stat>
          <StatLabel>{text.bestPopped}</StatLabel>
          <StatValue>{bestPopped}</StatValue>
        </Stat>

        <Leaderboard popped={popped} bestPopped={bestPopped} />
      </Stats>

      <Controls>
        <IconButton
          type="button"
          aria-label={`${text.speed} ×${speed}`}
          title={text.speed}
          disabled={adPending}
          onClick={onCycleSpeed}
        >
          ×{speed}
        </IconButton>

        <RewardCoins pending={adPending} onEarn={onEarnAdCoins} text={text} />

        <WaveActions
          onRetry={onRetry}
          onReset={onReset}
          adPending={adPending}
          text={text}
        />

        <IconButton
          type="button"
          aria-label={text.menu}
          aria-haspopup="dialog"
          aria-controls={menuId}
          disabled={adPending}
          onClick={onOpenMenu}
        >
          ☰
        </IconButton>
      </Controls>
    </Bar>
  );
}
