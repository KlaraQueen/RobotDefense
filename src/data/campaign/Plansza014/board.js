import spots from "./spots.js";
import { routes } from "./route.js";

const board = {
  id: 14, name: "Piaskowa Twierdza", image: "/images/boards/rd14.webp",
  spots, routes, route: routes[0].map(([x,y]) => ({ x,y })),
};
export default board;
