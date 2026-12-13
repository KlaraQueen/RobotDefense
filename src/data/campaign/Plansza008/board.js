import spots from "./spots.js";
import { routes } from "./route.js";

const board = {
  id: 8, name: "Zamarznięte Ruiny", image: "/images/boards/rd08.webp",
  spots, routes, route: routes[0].map(([x,y]) => ({ x,y })),
};
export default board;
