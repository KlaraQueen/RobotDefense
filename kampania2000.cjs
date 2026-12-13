const fs = require("node:fs");
const path = require("node:path");
const root = "src/data/campaign";
const board = "src/Game/Board/";
const backup = "backup-kampania-2000";
const writes = new Map();
const originals = new Map();
const exists = fs.existsSync;
const read = (f) => fs.readFileSync(f, "utf8").replace(/\r\n/g, "\n");
const file = (f, s) => {
  if (exists(f) || writes.has(f)) throw Error("Plik już istnieje: " + f);
  writes.set(f, s.trim() + "\n");
};
function edit(f, changes, prefix = "") {
  let s = read(f);
  originals.set(f, fs.readFileSync(f));
  for (const [re, value] of changes) {
    const next = s.replace(re, () => value);
    if (next === s) throw Error("Sprawdź wersję " + f + " " + re);
    s = next;
  }
  writes.set(f, prefix + s);
}
if (exists(backup)) throw Error("Kopia już istnieje. Nie zmieniono projektu.");
const pad = (n, k) => String(n).padStart(k, "0");
const imports = [],
  names = [];
for (let b = 1; b <= 100; b++) {
  const folder = "Plansza" + pad(b, 3);
  const local = [],
    ids = [];
  for (let r = 1; r <= 20; r++) {
    const name = "Runda" + pad(r, 2);
    const f = root + "/" + folder + "/" + name + "/index.js";
    if (r <= 10) {
      const s = read(f);
      if (!s.includes("export default")) throw Error(f);
      const clean = s.replace(/^\s*\/\/ Fala [^\n]*\n/, "");
      if (clean !== s) edit(f, [[/^\s*\/\/ Fala [^\n]*\n/, ""]]);
    } else file(f, "const round = {};\nexport default round;");
    local.push("import r" + r + ' from "./' + name + '/index.js";');
    ids.push("r" + r);
  }
  file(
    root + "/" + folder + "/rounds.js",
    local.join("\n") +
      "\n\nconst rounds = [" +
      ids.join(", ") +
      "];\nexport default rounds;",
  );
  imports.push("import b" + b + ' from "./' + folder + '/rounds.js";');
  names.push("b" + b);
}
edit(root + "/index.js", [
  [
    /^[\s\S]+$/,
    imports.join("\n") +
      "\n\nconst rounds = [\n  " +
      names.join(",\n  ") +
      "\n].flat();\nexport default rounds;\n",
  ],
]);
file(
  root + "/settings.js",
  `
export const totalBoards = 100;
export const roundsPerBoard = 20;
export const totalWaves = totalBoards * roundsPerBoard;
export const openingCoins = 100;
export const unlockRounds = [1, 4, 1, 10, 1, 7, 13, 16];
`,
);
file(
  root + "/progress.js",
  `
import { roundsPerBoard, totalWaves, openingCoins, unlockRounds } from "./settings.js";

export function progress(n) {
  const wave = Math.min(totalWaves, Math.max(1, Math.floor(Number(n) || 1)));
  const boardNumber = Math.ceil(wave / roundsPerBoard);
  const roundNumber = (wave - 1) % roundsPerBoard + 1;
  return { boardNumber, roundNumber };
}

export function preview(state) {
  return Math.min(totalWaves, state.wave + (state.completed ? 1 : 0));
}

export function transition(state) {
  return state.completed && state.wave < totalWaves && state.wave % roundsPerBoard === 0;
}

export function startingCoins(wave) {
  return openingCoins + (progress(wave).boardNumber - 1) * 2;
}

export function unlockAt(index, round, occupied) {
  const required = unlockRounds[index] ?? 1;
  return occupied || round >= required ? 0 : required;
}
`,
);
edit(
  root + "/shared.js",
  [
    [
      /const base = baseWave\(number\);[\s\S]*?const count =/,
      `const { boardNumber: board, roundNumber: round } = progress(number);
  const base = baseWave(round);
  const finale = round === roundsPerBoard;
  const count =`,
    ],
    [
      /number <= 10 \? base.balloons.length/,
      "round <= 10 ? base.balloons.length",
    ],
    [/number <= 10 \? base.spawnInterval/, "round <= 10 ? base.spawnInterval"],
    [
      /if \(finale && i === count - 1\) return "vip";/,
      'if ((finale || round === 10 || options.finale) && i === count - 1) return "vip";',
    ],
    [/number > 10 && original/, "round > 10 && original"],
  ],
  'import { progress } from "./progress.js";\nimport { roundsPerBoard } from "./settings.js";\n',
);
edit(
  "src/data/waves.js",
  [
    [
      /export const totalWaves = rounds.length;/,
      'export { totalWaves };\nif (rounds.length !== totalWaves) throw Error("Incomplete campaign");',
    ],
  ],
  'import { totalWaves } from "./campaign/settings.js";\n',
);
edit(
  board + "useWave.js",
  [
    [
      /return makeWaveState\(\{\s*wave: initialSave.round,/,
      `return {
      ...makeWaveState({
      wave: Math.min(totalWaves, initialSave.round),`,
    ],
    [
      /angles: initialSave.checkpoint.angles,\s*}\);/,
      `angles: initialSave.checkpoint.angles,
      }),
      completed: initialSave.round > totalWaves,
    };`,
    ],
    [
      /boardNumber: Math.ceil\(state.wave \/ 10\),\s*roundNumber: .*?,\s*campaignCompleted:/,
      `...progress(preview(state)),
    campaignCompleted:`,
    ],
    [
      /publish\(nextState\);\s*if \(!nextState.running\)/,
      `if (transition(nextState)) {
          publish({ ...nextState, escaped: 0, angles: {}, coins: startingCoins(preview(nextState)) });
        } else {
          publish(nextState);
        }
        if (!nextState.running)`,
    ],
  ],
  'import { progress, preview, transition, startingCoins } from "../../data/campaign/progress.js";\n',
);
edit(
  board + "RobotShop/useRobotShop.js",
  [
    [
      /function getPlacedSpots/,
      "const emptySlots = Object.freeze({});\n\nfunction getPlacedSpots",
    ],
    [
      /const placementsRef = useRef\(initialSave\?\.checkpoint\?\.placements \?\? \{\}\);[\s\S]*?const \[selectedId,/,
      `const [inventory, setInventory] = useState(() => ({
    board: progress(initialSave?.round).boardNumber,
    items: initialSave?.checkpoint?.placements ?? {},
  }));
  const placements = inventory.board === wave.boardNumber ? inventory.items : emptySlots;
  const placementsRef = useRef(placements);
  useLayoutEffect(() => {
    placementsRef.current = placements;
  }, [placements]);
  const [selectedId,`,
    ],
    [
      /const spot = spots.find\(.*?;/,
      `function available(id) {
    const index = spots.findIndex((s) => s.id === id);
    return index >= 0 && !wave.campaignCompleted &&
      !unlockAt(index, wave.roundNumber, placements[id]);
  }
  const spot = available(selectedId) ? spots.find((s) => s.id === selectedId) : undefined;`,
    ],
    [
      /setPlacements\(nextPlacements\);/,
      "setInventory({ board: wave.boardNumber, items: nextPlacements });",
    ],
    [
      /function toggle\(spotId\) \{/,
      "function toggle(spotId) {\n    if (!available(spotId)) return;",
    ],
    [
      /function updatePlacements\(nextPlacements\)/,
      "function updatePlacements(nextPlacements, targetBoard = wave.boardNumber)",
    ],
    [
      /setInventory\(\{ board: wave.boardNumber/,
      "setInventory({ board: targetBoard",
    ],
    [
      /updatePlacements\(checkpoint\);/,
      "updatePlacements(checkpoint, progress(wave.wave).boardNumber);",
    ],
    [
      /updatePlacements\(checkpoint\);/,
      "updatePlacements(checkpoint, progress(wave.wave).boardNumber);",
    ],
    [/updatePlacements\(\{\}\);/, "updatePlacements({}, 1);"],
    [
      /import \{ useRef, useState \}/,
      "import { useLayoutEffect, useRef, useState }",
    ],
  ],
  'import { progress, unlockAt } from "../../../data/campaign/progress.js";\n',
);
edit(
  board + "GameHud/index.js",
  [
    [/waveNumber=\{wave.wave\}/, "waveNumber={preview(wave)}"],
    [
      /running=\{wave.running\}/,
      "running={wave.running || wave.campaignCompleted}",
    ],
  ],
  'import { preview } from "../../../data/campaign/progress.js";\n',
);
edit(
  board + "GameHud/TopBar/index.js",
  [
    [
      /const totalBoards = 100;[\s\S]*?const isFinalRound = .*?;/,
      `const { boardNumber, roundNumber } = progress(waveNumber);
  const isFinalRound = roundNumber === roundsPerBoard;`,
    ],
  ],
  'import { progress } from "../../../../data/campaign/progress.js";\nimport { totalBoards, roundsPerBoard } from "../../../../data/campaign/settings.js";\n',
);
file(
  board + "Playfield/SpotLock.js",
  `
export default function SpotLock({ round }) {
  return (
    <svg viewBox="0 0 64 64" width="100%" height="100%" aria-hidden="true">
      <circle cx="32" cy="32" r="29" fill="#102b37" stroke="#f6bc54" strokeWidth="3" />
      <path d="M22 28V21a10 10 0 0 1 20 0v7" fill="none" stroke="#ffe199" strokeWidth="5" />
      <rect x="14" y="24" width="36" height="28" rx="7" fill="#ffc65b" />
      <text x="32" y="45" textAnchor="middle" fill="#142e38" fontSize="21" fontWeight="900">{round}</text>
    </svg>
  );
}
`,
);
file(
  board + "Playfield/RoundBadge.js",
  `
import styled from "styled-components";
import { roundsPerBoard } from "../../../data/campaign/settings.js";

const Badge = styled.div\`
  position: absolute;
  top: 1%;
  left: 50%;
  transform: translateX(-50%);
  z-index: 3;
  pointer-events: none;
  width: clamp(128px, 21%, 270px);
  filter: drop-shadow(0 3px 4px #001c24aa);
\`;

export default function RoundBadge({ wave }) {
  const n = wave.roundNumber;
  const final = n === roundsPerBoard;
  const mini = n === 10;
  const color = final ? "#ff8668" : mini ? "#ffce63" : "#62ebca";
  const label = wave.campaignCompleted ? "2000 / 2000 ✓" :
    final ? "BOSS  ·  20" : mini ? "MINIBOSS  ·  10" : "◆ " + wave.boardNumber + "    •    " + n + " / " + roundsPerBoard;
  return (
    <Badge role="status">
      <svg viewBox="0 0 240 48" width="100%">
        <path d="M2 5H238L222 43H18Z" fill="#102e39" stroke={color} strokeWidth="2"/>
        <path d="M33 13l8 6 6-10 6 10 8-6-4 13H37Z" fill={color}/>
        <text x="132" y="25" fill="#fff6dc" fontSize="16" fontWeight="900" textAnchor="middle">{label}</text>
        {Array.from({ length: roundsPerBoard }, (_, i) => (
          <rect key={i} x={22 + i * 9.85} y="32" width="8" height="5" rx="2"
            fill={i < n ? color : "#44616a"} />
        ))}
      </svg>
    </Badge>
  );
}
`,
);
edit(
  board + "Playfield/index.js",
  [
    [/\{board.spots.map/, "<RoundBadge wave={wave} />\n      {board.spots.map"],
    [
      /const robot = placements\[spot.id\];/,
      "const robot = placements[spot.id];\n        const locked = unlockAt(index, wave.roundNumber, robot);",
    ],
    [
      /disabled=\{wave.adPending\}/,
      'disabled={Boolean(locked || wave.adPending || wave.campaignCompleted)}\n            title={locked ? "🔒 " + locked : undefined}',
    ],
    [
      /\{robot && \(/,
      "{locked > 0 && <SpotLock round={locked} />}\n            {robot && (",
    ],
    [
      /aria-label=\{.*?\}\s*disabled=/,
      'aria-label={locked ? (text.round ?? "Runda") + " " + locked : label + " · " + (index + 1)}\n            disabled=',
    ],
  ],
  'import SpotLock from "./SpotLock";\nimport RoundBadge from "./RoundBadge";\nimport { unlockAt } from "../../../data/campaign/progress.js";\n',
);
edit(
  "src/Game/Balloons/settings.js",
  [
    [
      /return layers \+ Math.max\(0, Math.floor\(\(wave - 8\) \/ 3\)\);/,
      `const { boardNumber, roundNumber } = progress(wave);
    return layers + Math.floor((boardNumber - 1) / 10) +
      (roundNumber === 20 ? 5 : roundNumber === 10 ? 2 : 0);`,
    ],
  ],
  'import { progress } from "../../data/campaign/progress.js";\n',
);
const parser = require(
  require.resolve("@babel/parser", {
    paths: [
      process.cwd(),
      path.resolve("node_modules/react-scripts"),
      path.resolve("node_modules/@babel/core"),
    ],
  }),
);
for (const [f, s] of writes) {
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
  for (const [f, s] of writes)
    if (!originals.has(f)) {
      create(f, s);
      created.push(f);
    }
  for (const f of originals.keys()) fs.writeFileSync(f, writes.get(f));
} catch (e) {
  for (const [f, s] of originals) fs.writeFileSync(f, s);
  for (const f of created) fs.unlinkSync(f);
  throw e;
}
console.log("100 x 20. Kopia: " + backup);
