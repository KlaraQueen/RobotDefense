import spots from "./spots.js";
import { routes } from "./route.js";

const board = {
  id: 9, name: "Szlak Asteroid", image: "/images/boards/rd09.webp",
  spots, routes, route: routes[0].map(([x,y]) => ({ x,y })),
};
export default board;
