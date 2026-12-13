import SpotLock from "./SpotLock";
import RoundBadge from "./RoundBadge";
import { unlockAt } from "../../../data/campaign/progress.js";
import Balloons from "../../Balloons";
import BalloonLayer from "../../Balloons/BalloonLayer";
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

      <RoundBadge wave={wave} />
      {board.spots.map((spot, index) => {
        const robot = placements[spot.id];
        const locked = unlockAt(index, wave.roundNumber, robot);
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
            aria-label={locked ? (text.round ?? "Runda") + " " + locked : label + " · " + (index + 1)}
            disabled={Boolean(locked || wave.adPending || wave.campaignCompleted)}
            title={locked ? "🔒 " + locked : undefined}
            onClick={() => onSelect(spot.id)}
          >
            {locked > 0 && <SpotLock round={locked} />}
            {robot && (
              <PlacedRobot
                placement={robot}
                angle={wave.angles[spot.id] ?? 0}
              />
            )}
          </BuildSpot>
        );
      })}

      <BalloonLayer balloons={wave.balloons} />

      {wave.bursts.map((burst) => (
        <Balloons key={`burst-${burst.id}`} burst={burst} />
      ))}

      {wave.projectiles.map((projectile) => (
        <SpringShot key={`shot-${projectile.id}`} position={projectile} />
      ))}
    </>
  );
}
