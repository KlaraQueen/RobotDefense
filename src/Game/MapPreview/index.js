import { useState } from "react";
import Board from "../Board";
import { roundsPerBoard } from "../../data/campaign/settings";
import { session } from "./session";
import PreviewHud from "./PreviewHud";
import { Toolbar } from "./styled";

export default function MapPreview({ board }) {
  const [map, setMap] = useState(3);
  const [round, setRound] = useState(1);
  const [rich, setRich] = useState(true);
  const [run, setRun] = useState(() => ({ id: 1, save: session(3, 1, true) }));

  function load() {
    setRun(previous => ({ id: previous.id + 1, save: session(map, round, rich) }));
  }

  return (
    <>
      <Toolbar>
        <strong>TEST</strong>
        <select aria-label="Plansza" value={map} onChange={e => { setMap(Number(e.target.value)); setRound(1); }}>
          <option value={1}>1 · Wyspa</option>
          <option value={2}>2 · Laguna</option>
          <option value={3}>3 · Lodowa Dolina</option>
          <option value={4}>4 · Dyniowa Kotłownia</option>
          <option value={5}>5 · Kanion Trzech Mostów</option>
          <option value={6}>6 · Orbita Kryształów</option>
          <option value={7}>7 · Zatoka Surferów</option>
          <option value={8}>8 · Zamarznięte Ruiny</option>
          <option value={9}>9 · Szlak Asteroid</option>
          <option value={10}>10 · Lodowa Przełęcz</option>
          <option value={11}>11 · Cukrowa Rzeka</option>
          <option value={12}>12 · Młyn Złotych Liści</option>
          <option value={13}>13 · Kopalnia Gwiazd</option>
          <option value={14}>14 · Piaskowa Twierdza</option>
          <option value={15}>15 · Fort Polarny</option>
          <option value={16}>16 · Miedziany Wąwóz</option>
          <option value={17}>17 · Dyniowa Zapora</option>
          <option value={18}>18 · Podniebne Wyspy</option>
        </select>
        <select aria-label="Runda" value={round} onChange={e => setRound(Number(e.target.value))}>
          {Array.from({ length: map === 18 ? 150 : roundsPerBoard }, (_, i) => (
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
