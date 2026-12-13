const fs = require("node:fs");
const path = require("node:path");
const dir = "src/Game/MapPreview/";
const backup = "backup-test-plansz";
const files = new Map();
const originals = new Map();
if (fs.existsSync(dir) || fs.existsSync(backup))
  throw Error("Tryb testowy lub kopia już istnieje.");
if (
  !fs.existsSync("src/data/campaign/Plansza002/board.js") ||
  !fs.existsSync("public/images/boards/laguna.png")
)
  throw Error("Najpierw dodaj grafikę i uruchom laguna.cjs");
function patch(file, prefix, changes) {
  const raw = fs.readFileSync(file);
  originals.set(file, raw);
  let code = raw.toString().replace(/\r\n/g, "\n");
  for (const [pattern, replacement] of changes) {
    const next = code.replace(pattern, replacement);
    if (next === code) throw Error("Inna wersja: " + file + " " + pattern);
    code = next;
  }
  files.set(file, prefix + code);
}
patch("src/Game/index.js", "", [
  [
    /export default function Game\(\) \{/,
    `const MapPreview = process.env.NODE_ENV === "development"
  ? lazy(() => import("./MapPreview"))
  : null;

export default function Game() {
  if (MapPreview && !isAndroid && new URLSearchParams(window.location.search).get("test") === "1") {
    return (
      <NativeScreen>
        <Suspense fallback={null}>
          <MapPreview board={islandBoard} />
        </Suspense>
      </NativeScreen>
    );
  }`,
  ],
]);
patch("src/Game/Board/index.js", "", [
  [
    /export default function Board\(\{/,
    "export default function Board({\n  PreviewHud = null,",
  ],
  [
    /<GameHud\s+wave=\{wave\}/,
    `{PreviewHud ? (
          <PreviewHud wave={wave} onStart={shop.startWave} onRetry={shop.retryWave} />
        ) : (
        <GameHud
          wave={wave}`,
  ],
  [
    /isSignedIn=\{isSignedIn\}\s*\/>/,
    "isSignedIn={isSignedIn}\n        />\n        )}",
  ],
  [/\{wave.gameOver && \(/, "{!PreviewHud && wave.gameOver && ("],
]);
files.set(
  dir + "session.js",
  `import { roundsPerBoard } from "../../data/campaign/settings.js";
import { startingCoins } from "../../data/campaign/progress.js";

export function session(board, round, rich) {
  const wave = (board - 1) * roundsPerBoard + round;
  return {
    round: wave,
    coins: rich ? 5000 : startingCoins(wave),
    score: 0,
    checkpoint: { escaped: 0, placements: {}, angles: {}, unlockedShips: [] },
  };
}
`,
);
files.set(
  dir + "index.js",
  `import { useState } from "react";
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
`,
);
files.set(
  dir + "PreviewHud.js",
  `import { Toolbar } from "./styled";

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
`,
);
files.set(
  dir + "styled.js",
  [
    'import styled from "styled-components";',
    "",
    "export const Toolbar = styled.div`",
    "  position: fixed;",
    "  z-index: 9999;",
    "  left: 50%;",
    "  transform: translateX(-50%);",
    '  top: ${p => p.$bottom ? "auto" : "4px"};',
    '  bottom: ${p => p.$bottom ? "4px" : "auto"};',
    "  display: flex;",
    "  flex-wrap: wrap;",
    "  align-items: center;",
    "  justify-content: center;",
    "  width: max-content;",
    "  max-width: 96vw;",
    "  background: #102b37f5;",
    "  color: white;",
    "  border: 1px solid #61d9c3;",
    "  border-radius: 12px;",
    "  padding: 5px 9px;",
    "  gap: 8px;",
    "  font: 600 13px system-ui;",
    "  strong, a { color: #7ef6dc; }",
    "  button, select { font: inherit; background: #ffcd70; color: #132d37; border: 0; padding: 6px; border-radius: 6px; cursor: pointer; }",
    "  button:disabled { opacity: .55; }",
    "`;",
    "",
  ].join("\n"),
);
const parser = require(
  require.resolve("@babel/parser", {
    paths: [process.cwd(), path.resolve("node_modules/react-scripts")],
  }),
);
for (const [f, s] of files) {
  try {
    parser.parse(s, { sourceType: "module", plugins: ["jsx"] });
  } catch (e) {
    throw Error(f + " " + e.message);
  }
}
function create(f, s) {
  fs.mkdirSync(path.dirname(f), { recursive: true });
  fs.writeFileSync(f, s, { flag: "wx" });
}
for (const [f, s] of originals) create(backup + "/" + f, s);
const created = [];
try {
  for (const [f, s] of files)
    if (!originals.has(f)) {
      create(f, s);
      created.push(f);
    }
  for (const f of originals.keys()) fs.writeFileSync(f, files.get(f));
} catch (e) {
  for (const [f, s] of originals) fs.writeFileSync(f, s);
  for (const f of created) fs.unlinkSync(f);
  throw e;
}
console.log("Tryb testowy gotowy. Dodaj /?test=1 do adresu gry.");
