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

  return (
    <>
      <TopBar
        waveNumber={wave.wave}
        coins={wave.coins}
        chancesLost={chancesLost}
        popped={wave.popped}
        speed={wave.speed}
        onCycleSpeed={wave.cycleSpeed}
        onOpenMenu={() => menuRef.current.showModal()}
        menuId={menuId}
        text={text}
      />

      <GameMenu
        dialogRef={menuRef}
        id={menuId}
        chancesLost={chancesLost}
        nextLanguage={nextLanguage}
        onToggleLanguage={onToggleLanguage}
        onRetry={wave.canRepeat ? onRetry : undefined}
        onReset={onReset}
        isSignedIn={isSignedIn}
        text={text}
      />

      <BottomBar
        chancesLost={chancesLost}
        running={wave.running}
        onStart={onStart}
        text={text}
      />
    </>
  );
}
