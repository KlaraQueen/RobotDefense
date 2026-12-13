const fs = require("fs");
const path = require("path");
const root = "src/data/campaign";
const backup = "backup-kampania";
const waves = "src/data/waves.js";
const hook = "src/Game/Board/useWave.js";
const ads = "src/Game/Board/Wave/useWaveAds.js";
const provider = "src/Game/Ads/index.js";
const read = (file) => fs.readFileSync(file, "utf8").replace(/\r\n/g, "\n");
function patch(source, from, to) {
  if (source.split(from).length !== 2)
    throw Error("Inna wersja kodu. Brak jednoznacznego fragmentu: " + from);
  return source.replace(from, () => to);
}
if (fs.existsSync(root) || fs.existsSync(backup))
  throw Error("Kampania lub kopia już istnieje. Nie zmieniono plików.");
let common = read(waves);
common = patch(
  common,
  "export default function getWaveConfig(waveNumber)",
  "function baseWave(waveNumber)",
);
common = patch(
  common,
  "lastWave.count + laterWaves * 8",
  "Math.min(200, lastWave.count + laterWaves * 8)",
);
common += `
export default function buildWave(number, options) {
  const base = baseWave(number);
  const board = Math.ceil(number / 10);
  const round = (number - 1) % 10 + 1;
  const finale = options.finale ?? (round === 10);
  const count = options.count ?? (number <= 10 ? base.balloons.length :
    135 + Math.floor(board * 0.65) + round * 3 + (finale ? 20 : 0));
  const spawnInterval = options.interval ?? (number <= 10 ? base.spawnInterval :
    132 - Math.floor(board * 0.3) - round - (finale ? 5 : 0));
  if (!Number.isInteger(count) || count < 1 || !Number.isFinite(spawnInterval) || spawnInterval <= 0)
    throw Error("Nieprawidłowe ustawienia rundy " + number);
  const balloons = Array.from({length: count}, (_, i) => {
    const original = base.balloons[i % base.balloons.length];
    if (options.type) return options.type;
    if (finale && i === count - 1) return "vip";
    if (number > 10 && original === "fast") {
      const threshold = 5 + Math.floor(board / 3) + (finale ? 12 : 0);
      if ((i * 37 + number * 13) % 100 < threshold)
        return (i + board) % 2 ? "armoredFour" : "armoredFive";
    }
    return original;
  });
  return { balloons, spawnInterval };
}
`;
const changes = {};
changes[hook] = patch(
  patch(
    read(hook),
    "const adCoinReward = 50;",
    'import { totalWaves } from "../../data/waves";\n\nconst adCoinReward = 50;',
  ),
  "if (\n      !island ||",
  "if (\n      current.wave > totalWaves ||\n      (current.completed && current.wave >= totalWaves) ||\n      !island ||",
);
changes[hook] = patch(
  changes[hook],
  "    ...state,\n    speed,",
  `    ...state,
    boardNumber: Math.ceil(state.wave / 10),
    roundNumber: ((state.wave - 1) % 10) + 1,
    campaignCompleted: state.completed && state.wave === totalWaves,
    speed,`,
);
let ad = patch(
  read(ads),
  "const attemptedWavesRef = useRef(new Set());",
  "const nextAdRef = useRef(null);",
);
ad = patch(
  ad,
  "const attempted = attemptedWavesRef.current;",
  `if (nextAdRef.current === null) {
      nextAdRef.current = Math.ceil(waveNumber / wavesBetweenAds) * wavesBetweenAds;
    }`,
);
ad = patch(
  ad,
  "waveNumber % wavesBetweenAds !== 0 ||\n      attempted.has(waveNumber)",
  "waveNumber < nextAdRef.current",
);
ad = patch(
  ad,
  "attempted.add(waveNumber);\n    void run(showWaveAd);",
  `nextAdRef.current = waveNumber + 1;
    void run(showWaveAd, () => {
      nextAdRef.current = waveNumber + wavesBetweenAds;
    });`,
);
changes[ads] = patch(
  ad,
  "attemptedWavesRef.current.clear();",
  "nextAdRef.current = null;",
);
changes[provider] = patch(
  read(provider),
  "catch {\n    initialization = undefined;",
  'catch (error) {\n    console.warn("[AdMob]", error);\n    initialization = undefined;',
);
changes[waves] = `import rounds from "./campaign/index.js";
import buildWave from "./campaign/shared.js";
export { firstWaveBalloonCount } from "./campaign/shared.js";
export const totalWaves = rounds.length;

export default function getWaveConfig(waveNumber) {
  const n = Math.min(totalWaves, Math.max(1, Math.floor(Number(waveNumber) || 1)));
  return buildWave(n, rounds[n - 1]);
}
`;
function create(file, data) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, data, { flag: "wx" });
}
for (const file of Object.keys(changes))
  create(backup + "/" + file, fs.readFileSync(file));
create(root + "/shared.js", common);
const imports = [],
  names = [];
for (let n = 1; n <= 1000; n++) {
  const board = String(Math.ceil(n / 10)).padStart(3, "0");
  const round = String(((n - 1) % 10) + 1).padStart(2, "0");
  const file = "Plansza" + board + "/Runda" + round + "/index.js";
  create(
    root + "/" + file,
    "// Fala " +
      n +
      ". Opcjonalnie: count, interval (ms), type, finale.\nexport default {" +
      (round === "10" ? " finale: true " : "") +
      "};\n",
  );
  imports.push("import r" + n + ' from "./' + file + '";');
  names.push("r" + n);
}
create(
  root + "/index.js",
  imports.join("\n") +
    "\nexport default [\n  " +
    names.join(",\n  ") +
    "\n];\n",
);
try {
  for (const [file, data] of Object.entries(changes))
    fs.writeFileSync(file, data);
} catch (error) {
  for (const file of Object.keys(changes))
    fs.copyFileSync(backup + "/" + file, file);
  throw error;
}
console.log("Gotowe: 100 plansz, 1000 rund. Kopia w backup-kampania.");
