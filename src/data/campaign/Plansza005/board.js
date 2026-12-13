import spots from "./spots.js";
import { routes } from "./route.js";

const board = {
  id: 5, name: "Kanion Trzech Mostów", image: "/images/boards/rd05.webp",
  spots, routes, route: routes[0].map(([x,y]) => ({ x,y })),
};
export default board;
