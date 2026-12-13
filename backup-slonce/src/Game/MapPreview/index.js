import { useState } from "react";
import Board from "../Board";
import { roundsPerBoard } from "../../data/campaign/settings";
import { session } from "./session";
import PreviewHud from "./PreviewHud";
import { Toolbar } from "./styled";

export default function MapPreview({ board }) {
  const [map, setMap] = useState(2);
  const [round, setRound] = useState(1);
  const [rich, setRich] = useState(true);
  const [run, setRun] = useState(() => ({ id: 1, save: session(2, 1, true) }));

  function load() {
    setRun(previous => ({ id: previous.id + 1, save: session(map, round, rich) }));
  }

  return (
    <>
      <Toolbar>
        <strong>TEST</strong>
        <select aria-label="Plansza" value={map} onChange={e => setMap(Number(e.target.value))}>
          <option value={1}>1 · Wyspa</option>
          <option value={2}>2 · Laguna</option>
        </select>
        <select aria-label="Runda" value={round} onChange={e => setRound(Number(e.target.value))}>
          {Array.from({ length: roundsPerBoard }, (_, i) => (
            <option key={i} value={i + 1}>Runda {i + 1}</option>
          ))}
        </select>
        <label><input type="checkbox" checked={rich} onChange={e => setRich(e.target.checked)} />5000 🪙</label>
        <button type="button" onClick={load}>Wczytaj</button>
        <a href={window.location.pathname}>Wyjdź</a>
      </Toolbar>
      <Board key={run.id} board={board} initialSave={run.save} PreviewHud={PreviewHud} />
    </>
  );
}
