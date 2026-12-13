import spots from "./spots.js";
import { routes } from "./route.js";

const board = {
  id: 18, name: "Podniebne Wyspy", image: "/images/boards/rd18.webp",
  spots, routes, route: routes[0].map(([x,y]) => ({ x,y })),
};
export default board;
