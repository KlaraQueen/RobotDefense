import spots from "./spots.js";
import { routes } from "./route.js";

const board = {
  id: 16, name: "Miedziany Wąwóz", image: "/images/boards/rd16.webp",
  spots, routes, route: routes[0].map(([x,y]) => ({ x,y })),
};
export default board;
