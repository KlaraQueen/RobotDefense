import spots from "./spots.js";
import { routes } from "./route.js";

const board = {
  id: 15, name: "Fort Polarny", image: "/images/boards/rd15.webp",
  spots, routes, route: routes[0].map(([x,y]) => ({ x,y })),
};
export default board;
