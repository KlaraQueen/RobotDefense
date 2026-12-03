import Balloons from "../../Balloons";
import PlacedRobot from "../../Robots/PlacedRobot";
import SpringShot from "../../Robots/SpringRobot/SpringShot";
import { BoardImage, BuildSpot } from "../styled";

export default function Playfield({
  board,
  wave,
  placements,
  selectedId,
  onSelect,
  text,
}) {
  return (
    <>
      <BoardImage
        src={`${process.env.PUBLIC_URL || ""}${board.image}`}
        alt=""
        draggable={false}
      />

      {board.spots.map((spot, index) => {
        const robot = placements[spot.id];
        const label = robot
          ? text.robotNames[robot.id ?? "spring"]
          : text.chooseRobot;

        return (
          <BuildSpot
            key={spot.id}
            type="button"
            data-spot-index={index}
            $x={spot.x}
            $y={spot.y}
            aria-pressed={selectedId === spot.id}
            aria-label={`${label} · ${index + 1}`}
            disabled={wave.adPending}
            onClick={() => onSelect(spot.id)}
          >
            {robot && (
              <PlacedRobot
                placement={robot}
                angle={wave.angles[spot.id] ?? 0}
              />
            )}
          </BuildSpot>
        );
      })}

      {wave.balloons.map((balloon) => (
        <Balloons key={`balloon-${balloon.id}`} position={balloon} />
      ))}

      {wave.bursts.map((burst) => (
        <Balloons key={`burst-${burst.id}`} burst={burst} />
      ))}

      {wave.projectiles.map((projectile) => (
        <SpringShot key={`shot-${projectile.id}`} position={projectile} />
      ))}
    </>
  );
}
