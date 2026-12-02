import { useState } from "react";

export default function useRobotPlacement() {
  const [occupiedSpots, setOccupiedSpots] = useState([]);

  function placeRobot(spotId) {
    setOccupiedSpots((spots) =>
      spots.includes(spotId) ? spots : [...spots, spotId],
    );
  }

  return { occupiedSpots, placeRobot };
}
