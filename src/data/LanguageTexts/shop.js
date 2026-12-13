export const pl = {
  robotSkills: {
    "spring": "Co trzeci strzał odbija się do drugiego balonu.",
    "foam": "Spowalnia do dwóch balonów o 35% na 1,7 s.",
    "thorn": "Co piąty strzał zdejmuje dodatkową warstwę pancerza.",
    "frost": "Zatrzymuje balon na 0,42 s.",
    "gong": "Co drugi strzał trafia do 4 balonów w pobliżu.",
    "storm": "Co czwarty strzał przeskakuje na 2 kolejne balony."
},
  chooseRobot: "Wybierz robota",
  springRobot: "Sprężynka",
  closeShop: "Zamknij kartę robota",
  robotLevel: "Poziom",
  robotRange: "Zasięg",
  robotWeapon: "Broń",
  robotCooldown: "Przerwa między strzałami",
  sellAction: "Sprzedaj",
  notEnoughCoins: "Za mało monet.",
  maxRobotLevel: "Osiągnięto maksymalny poziom.",
  shopBetweenWaves: "Zakupy, ulepszenia i sprzedaż są dostępne między falami.",
  upgradeRange: "Ulepsz zasięg",
  upgradeWeapon: "Ulepsz broń",

  robotNames: {
    spring: "Sprężynka",
    foam: "Pianka",
    thorn: "Kolec",
    frost: "Mrozik",
    gong: "Gong",
    storm: "Burza",
  },

  robotUnlocksAt: (name, wave) => `${name} · od fali ${wave}`,
  robotComingSoon: (name) => `${name} · w przygotowaniu`,
  occupiedSpot: (number) => `Sprężynka na podeście ${number}`,
  emptySpot: (number) => `Ustaw Sprężynkę na podeście ${number}`,
  rangeValue: (value) => `${value.toLocaleString("pl-PL")} pola`,
  cooldownValue: (value) => `${(value / 1000).toLocaleString("pl-PL")} s`,
  upgradePreview: (range, cooldown) =>
    `Poziom 2 · zasięg ${range} · strzał co ${cooldown}`,
  buyRobot: (price) => `Kup · ${price} monet`,
  upgradeRobot: (price) => `Ulepsz · ${price} monet`,
  sellRobot: (price) => `Sprzedaj · +${price} monet`,
};

export const en = {
  robotSkills: {
    "spring": "Every third shot bounces to a second balloon.",
    "foam": "Slows up to two balloons by 35% for 1.7 s.",
    "thorn": "Every fifth hit strips an extra armor layer.",
    "frost": "Freezes a balloon for 0.42 s.",
    "gong": "Every second shot hits up to four nearby balloons.",
    "storm": "Every fourth shot chains to two more balloons."
},
  chooseRobot: "Choose a robot",
  springRobot: "Spring Robot",
  closeShop: "Close robot card",
  robotLevel: "Level",
  robotRange: "Range",
  robotWeapon: "Weapon",
  robotCooldown: "Time between shots",
  sellAction: "Sell",
  notEnoughCoins: "Not enough coins.",
  maxRobotLevel: "Maximum level reached.",
  shopBetweenWaves: "Buy, upgrade or sell robots between waves.",
  upgradeRange: "Upgrade range",
  upgradeWeapon: "Upgrade weapon",

  robotNames: {
    spring: "Spring Robot",
    foam: "Foam Robot",
    thorn: "Thorn Robot",
    frost: "Frost Robot",
    gong: "Gong Robot",
    storm: "Storm Robot",
  },

  robotUnlocksAt: (name, wave) => `${name} · unlocks at wave ${wave}`,
  robotComingSoon: (name) => `${name} · coming soon`,
  occupiedSpot: (number) => `Spring Robot on pad ${number}`,
  emptySpot: (number) => `Place a Spring Robot on pad ${number}`,
  rangeValue: (value) => `${value.toLocaleString("en-GB")} pads`,
  cooldownValue: (value) => `${(value / 1000).toLocaleString("en-GB")} s`,
  upgradePreview: (range, cooldown) =>
    `Level 2 · ${range} range · fires every ${cooldown}`,
  buyRobot: (price) => `Buy · ${price} coins`,
  upgradeRobot: (price) => `Upgrade · ${price} coins`,
  sellRobot: (price) => `Sell · +${price} coins`,
};
