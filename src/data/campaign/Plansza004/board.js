import spots from "./spots.js";
import { routes } from "./route.js";

const board = {
  id: 4, name: "Dyniowa Kotłownia", image: "/images/boards/rd04.webp",
  spots, routes, route: routes[0].map(([x,y]) => ({ x,y })),
};
export default board;
