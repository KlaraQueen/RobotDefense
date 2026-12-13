import { createRobots } from "./combat";

export function keepOccupiedAngles(angles, spots) {
  const occupiedIds = new Set(spots.map(({ id }) => String(id)));

  return Object.fromEntries(
    Object.entries(angles).filter(([id]) => occupiedIds.has(id)),
  );
}

export function updatePlacedRobots(simulation, island, spots) {
  const previousRobots = new Map(
    simulation.robots.map((robot) => [robot.spot.id, robot]),
  );

  simulation.robots = createRobots(island, spots, simulation.angles).map(
    (robot) => {
      const previous = previousRobots.get(robot.spot.id);

      if (!previous) {
        return robot;
      }

      return {
        ...robot,
        angle: previous.angle,
        fired: previous.type === robot.type ? previous.fired : 0,
        readyAt: previous.readyAt,
        targetId: previous.targetId,
      };
    },
  );

  simulation.angles = keepOccupiedAngles(simulation.angles, spots);
}
