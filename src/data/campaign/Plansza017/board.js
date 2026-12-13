import spots from "./spots.js";
import { routes } from "./route.js";

const board = {
  id: 17, name: "Dyniowa Zapora", image: "/images/boards/rd17.webp",
  spots, routes, route: routes[0].map(([x,y]) => ({ x,y })),
};
export default board;
