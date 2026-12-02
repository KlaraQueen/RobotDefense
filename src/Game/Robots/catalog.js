export const robots = [
  {
    id: "spring",
    image: "/images/robots/spring-robot.png",
    unlockWave: 1,
    price: 50,
    range: 1.5,
    cooldown: 750,
    pivotX: "44%",
    pivotY: "52%",
  },
  {
    id: "foam",
    image: "/images/robots/foam-robot.png",
    unlockWave: 1,
    price: 60,
    range: 1.75,
    cooldown: 1050,
  },
  {
    id: "thorn",
    image: "/images/robots/thorn-robot.png",
    unlockWave: 1,
    price: 70,
    range: 1.25,
    cooldown: 490,
  },
  {
    id: "frost",
    image: "/images/robots/frost-robot.png",
    unlockWave: 4,
    price: 100,
    range: 2.1,
    cooldown: 850,
  },
  {
    id: "gong",
    image: "/images/robots/gong-robot.png",
    unlockWave: 7,
    price: 140,
    range: 2.25,
    cooldown: 1150,
  },
  {
    id: "storm",
    image: "/images/robots/storm-robot.png",
    unlockWave: 10,
    price: 190,
    range: 1.85,
    cooldown: 480,
  },
];

const robotsById = Object.fromEntries(robots.map((robot) => [robot.id, robot]));

export function getRobot(id = "spring") {
  return robotsById[id] ?? robotsById.spring;
}
