import spots from "./spots";
import route from "./route";

const lagoon = { image: "/images/boards/laguna.png", spots, route: route.map(([x,y]) => ({x,y})) };
export default lagoon;
