const fs = require("fs"),
  path = require("path");
const base = "src/data/campaign/Plansza002/",
  backup = "backup-laguna";
const img = "public/images/boards/laguna.png";
if (!fs.existsSync(img) || fs.existsSync(backup))
  throw Error("Sprawdź " + img + " oraz " + backup);
const w = new Map(),
  old = new Map();
function add(f, s) {
  if (fs.existsSync(f)) throw Error(f);
  w.set(f, s);
}
function change(f, prefix, changes) {
  const data = fs.readFileSync(f);
  old.set(f, data);
  let s = data.toString().replace(/\r\n/g, "\n");
  for (const [a, b] of changes) {
    const t = s.replace(a, b);
    if (s === t) throw Error(f + " " + a);
    s = t;
  }
  w.set(f, prefix + s);
}
const points = [
  [238, 718],
  [268, 756],
  [320, 767],
  [466, 769],
  [505, 762],
  [546, 750],
  [585, 758],
  [617, 769],
  [790, 760],
  [1120, 765],
  [1330, 764],
  [1410, 755],
  [1468, 731],
  [1508, 692],
  [1520, 645],
  [1506, 605],
  [1471, 571],
  [1409, 547],
  [1334, 539],
  [1100, 554],
  [780, 554],
  [505, 558],
  [458, 545],
  [425, 540],
  [390, 545],
  [354, 557],
  [264, 547],
  [194, 522],
  [158, 491],
  [146, 450],
  [162, 412],
  [209, 376],
  [277, 360],
  [367, 359],
  [406, 349],
  [438, 344],
  [474, 352],
  [508, 365],
  [835, 368],
  [1140, 375],
  [1338, 378],
  [1412, 368],
  [1465, 341],
  [1489, 306],
  [1491, 264],
  [1471, 229],
  [1424, 201],
  [1354, 188],
  [1020, 192],
  [771, 186],
  [561, 205],
  [525, 195],
  [488, 188],
  [457, 195],
  [426, 209],
  [282, 217],
  [230, 205],
  [202, 170],
];
const xy = ([x, y]) => [+(x / 16.72).toFixed(3), +(y / 9.41).toFixed(3)];
const spots = [
  [650, 652],
  [1274, 650],
  [1118, 459],
  [684, 455],
  [1002, 273],
  [957, 652],
  [1286, 273],
  [719, 273],
].map((p, i) => {
  const [x, y] = xy(p);
  return { id: "laguna-" + (i + 1), x, y };
});
add(
  base + "route.js",
  "const route = [\n  " +
    points.map((p) => JSON.stringify(xy(p))).join(",\n  ") +
    "\n];\nexport default route;\n",
);
add(
  base + "spots.js",
  "const spots = " +
    JSON.stringify(spots, null, 2) +
    ";\nexport default spots;\n",
);
add(
  base + "board.js",
  'import spots from "./spots";\nimport route from "./route";\n\nconst lagoon = { image: "/images/boards/laguna.png", spots, route: route.map(([x,y]) => ({x,y})) };\nexport default lagoon;\n',
);
change(
  "src/Game/Board/index.js",
  'import lagoon from "../../data/campaign/Plansza002/board";\n',
  [
    [
      /const shop = useRobotShop/,
      "const activeBoard = wave.boardNumber === 2 ? lagoon : board;\n  const shop = useRobotShop",
    ],
    ["spots: board.spots", "spots: activeBoard.spots"],
    ["board={board}", "board={activeBoard}"],
  ],
);
change(
  "src/Game/Balloons/index.js",
  'import lagoonRoute from "../../data/campaign/Plansza002/route";\nimport { progress as campaignProgress } from "../../data/campaign/progress";\n',
  [
    [
      /const route = buildRoute\(balloonRoute\);[\s\S]*?export function getPosition\(progress\) \{/,
      `const original = buildRoute(balloonRoute);
const lagoon = buildRoute(lagoonRoute);

export function getPosition(progress, wave = 1) {
  const route = campaignProgress(wave).boardNumber === 2 ? lagoon : original;
  const routeLength = route[route.length - 1].distance;`,
    ],
  ],
);
change("src/Game/Board/Wave/simulation.js", "", [
  ["getPosition(0)", "getPosition(0, simulation.wave)"],
  ["getPosition(progress)", "getPosition(progress, simulation.wave)"],
]);
const parser = require(
  require.resolve("@babel/parser", {
    paths: [process.cwd(), path.resolve("node_modules/react-scripts")],
  }),
);
for (const s of w.values())
  parser.parse(s, { sourceType: "module", plugins: ["jsx"] });
for (const [f, d] of old) {
  const t = backup + "/" + f;
  fs.mkdirSync(path.dirname(t), { recursive: true });
  fs.writeFileSync(t, d, { flag: "wx" });
}
const added = [];
try {
  for (const [f, s] of w) {
    fs.writeFileSync(f, s, { flag: old.has(f) ? "w" : "wx" });
    if (!old.has(f)) added.push(f);
  }
} catch (e) {
  for (const [f, d] of old) fs.writeFileSync(f, d);
  for (const f of added) fs.unlinkSync(f);
  throw e;
}
console.log("Laguna: 21-40");
