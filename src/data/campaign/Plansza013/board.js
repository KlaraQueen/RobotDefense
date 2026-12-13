import spots from "./spots.js";
import { routes } from "./route.js";

const board = {
  id: 13, name: "Kopalnia Gwiazd", image: "/images/boards/rd13.webp",
  spots, routes, route: routes[0].map(([x,y]) => ({ x,y })),
};
export default board;
