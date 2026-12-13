import spots from "./spots.js";
import { routes } from "./route.js";

const board = {
  id: 11, name: "Cukrowa Rzeka", image: "/images/boards/rd11.webp",
  spots, routes, route: routes[0].map(([x,y]) => ({ x,y })),
};
export default board;
