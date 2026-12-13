import spots from "./spots.js";
import { routes } from "./route.js";

const board = {
  id: 7, name: "Zatoka Surferów", image: "/images/boards/rd07.webp",
  spots, routes, route: routes[0].map(([x,y]) => ({ x,y })),
};
export default board;
