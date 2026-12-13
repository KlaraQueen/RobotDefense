import { Toolbar } from "./styled";

export default function PreviewHud({ wave, onStart, onRetry }) {
  return (
    <Toolbar $bottom>
      <strong>P{wave.boardNumber} · R{wave.roundNumber}</strong>
      <span>🪙 {wave.coins} · Zbite {wave.popped} · Uciekło {wave.escaped}/10</span>
      <button type="button" onClick={wave.cycleSpeed}>×{wave.speed}</button>
      <button type="button" disabled={!wave.canRepeat} onClick={onRetry}>Powtórz</button>
      <button type="button" disabled={wave.running || wave.gameOver || wave.campaignCompleted} onClick={onStart}>
        {wave.gameOver ? "Koniec" : wave.running ? "Trwa runda" : "Start"}
      </button>
    </Toolbar>
  );
}
