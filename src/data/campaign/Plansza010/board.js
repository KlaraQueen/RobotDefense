import spots from "./spots.js";
import { routes } from "./route.js";

const board = {
  id: 10, name: "Lodowa Przełęcz", image: "/images/boards/rd10.webp",
  spots, routes, route: routes[0].map(([x,y]) => ({ x,y })),
};
export default board;
