import { boards } from "../../data/campaign/boards";
import lagoon from "../../data/campaign/Plansza002/board";
import { useEffect, useRef } from "react";
import { useGameLanguage } from "../Language";
import GameHud from "./GameHud";
import GameOver from "./GameOver";
import Playfield from "./Playfield";
import RobotShop from "./RobotShop";
import useRobotShop from "./RobotShop/useRobotShop";
import { Island, RotateNotice } from "./styled";
import useWave from "./useWave";

export default function Board({
  PreviewHud = null,
  board,
  onSelectSpot,
  isSignedIn = false,
  initialSave = null,
  onWaveCompleted,
}) {
  const islandRef = useRef(null);
  const submittedWave = useRef(null);
  const { language, nextLanguage, text, toggleLanguage } = useGameLanguage();

  const wave = useWave(islandRef, initialSave);
  const activeBoard = boards[wave.boardNumber] ?? (wave.boardNumber === 2 ? lagoon : board);
  const shop = useRobotShop({
    spots: activeBoard.spots,
    wave,
    onSelectSpot,
    initialSave,
  });

  useEffect(() => {
    if (!wave.completed) {
      submittedWave.current = null;
      return;
    }

    if (!onWaveCompleted || submittedWave.current === wave.wave) {
      return;
    }

    submittedWave.current = wave.wave;
    onWaveCompleted({
      wave,
      placements: shop.placements,
      unlockedShips: shop.unlockedShips,
    });
  }, [onWaveCompleted, shop.placements, shop.unlockedShips, wave]);

  return (
    <>
      <Island ref={islandRef} lang={language}>
        <Playfield
          board={activeBoard}
          wave={wave}
          placements={shop.placements}
          selectedId={shop.selectedId}
          onSelect={shop.toggle}
          text={text}
        />

        {PreviewHud ? (
          <PreviewHud wave={wave} onStart={shop.startWave} onRetry={shop.retryWave} />
        ) : (
        <GameHud
          wave={wave}
          text={text}
          nextLanguage={nextLanguage}
          onToggleLanguage={toggleLanguage}
          onStart={shop.startWave}
          onRetry={shop.retryWave}
          onReset={shop.resetGame}
          isSignedIn={isSignedIn}
        />
        )}

        {shop.spot && !wave.gameOver && (
          <RobotShop
            key={shop.spot.id}
            spot={shop.spot}
            robot={shop.robot}
            coins={wave.coins}
            waveNumber={shop.waveNumber}
            unlockedShips={shop.unlockedShips}
            adPending={wave.adPending}
            text={text}
            onUnlock={wave.canShowAds ? shop.unlock : undefined}
            onBuy={shop.buy}
            onUpgrade={shop.upgrade}
            onSell={shop.sell}
            onClose={shop.close}
          />
        )}

        {!PreviewHud && wave.gameOver && (
          <GameOver
            wave={wave}
            text={text}
            onRetry={shop.retryWave}
            onAdRetry={shop.retryWaveWithAd}
            onReset={shop.resetGame}
          />
        )}
      </Island>

      <RotateNotice lang={language}>{text.rotatePhone}</RotateNotice>
    </>
  );
}
