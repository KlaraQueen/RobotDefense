import spots from "./spots.js";
import { routes } from "./route.js";

const board = {
  id: 12, name: "Młyn Złotych Liści", image: "/images/boards/rd12.webp",
  spots, routes, route: routes[0].map(([x,y]) => ({ x,y })),
};
export default board;
