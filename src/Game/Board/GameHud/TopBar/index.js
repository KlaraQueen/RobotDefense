import Chances from "../Chances";
import { IconButton, Stat, StatLabel, StatValue } from "../styled";
import useBestPopped from "../useBestPopped";
import Leaderboard from "./Leaderboard";
import RewardCoins from "./RewardCoins";
import WaveActions from "./WaveActions";
import { Bar, Controls, Stats } from "./styled";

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

  return (
    <Bar>
      <Stats aria-label={text.results}>
        <Stat>
          <StatLabel>{text.wave}</StatLabel>
          <StatValue>{waveNumber}</StatValue>
        </Stat>

        <Stat>
          <StatLabel>{text.coins}</StatLabel>
          <StatValue>{coins}</StatValue>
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
