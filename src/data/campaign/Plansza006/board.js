import spots from "./spots.js";
import { routes } from "./route.js";

const board = {
  id: 6, name: "Orbita Kryształów", image: "/images/boards/rd06.webp",
  spots, routes, route: routes[0].map(([x,y]) => ({ x,y })),
};
export default board;
