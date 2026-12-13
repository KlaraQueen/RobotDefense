import { preview } from "../../../data/campaign/progress.js";
import { useId, useRef } from "react";
import BottomBar from "./BottomBar";
import GameMenu from "./GameMenu";
import TopBar from "./TopBar";

export default function GameHud({
  wave,
  text,
  nextLanguage,
  onToggleLanguage,
  onStart,
  onRetry,
  onReset,
  isSignedIn = false,
}) {
  const menuRef = useRef(null);
  const menuId = useId();
  const chancesLost = Math.min(wave.escaped, 10);
  const retry = wave.canRepeat ? onRetry : undefined;

  return (
    <>
      <TopBar
        waveNumber={preview(wave)}
        coins={wave.coins}
        chancesLost={chancesLost}
        popped={wave.popped}
        speed={wave.speed}
        onCycleSpeed={wave.cycleSpeed}
        onOpenMenu={() => menuRef.current.showModal()}
        onEarnAdCoins={wave.canShowAds ? wave.earnAdCoins : undefined}
        onRetry={retry}
        onReset={onReset}
        adPending={wave.adPending}
        menuId={menuId}
        text={text}
      />

      <GameMenu
        dialogRef={menuRef}
        id={menuId}
        chancesLost={chancesLost}
        nextLanguage={nextLanguage}
        onToggleLanguage={onToggleLanguage}
        onRetry={retry}
        onReset={onReset}
        isSignedIn={isSignedIn}
        text={text}
        wave={wave}
      />

      <BottomBar
        chancesLost={chancesLost}
        running={wave.running || wave.campaignCompleted}
        adPending={wave.adPending}
        onStart={onStart}
        text={text}
      />
    </>
  );
}
