import UnlockGlow from "./UnlockGlow";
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
        const locked = unlockAt(index, wave.roundNumber, robot, wave.boardNumber);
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
            <UnlockGlow key={spot.id} locked={locked} />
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

      {wave.links?.length > 0 && (
        <svg aria-hidden="true" viewBox="0 0 1600 900" preserveAspectRatio="none"
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none", zIndex: 2 }}>
          {wave.links.map((link, index) => {
            const color = { spring: "#92ff71", gong: "#ffb537", storm: "#93ecff" }[link.type];
            const x = link.x * 16, y = link.y * 9, a = link.tx * 16, b = link.ty * 9;
            const d = link.type === "storm" ? `M${x} ${y} L${(x+a)/2+7} ${(y+b)/2-8} l-10 14 L${a} ${b}` : `M${x} ${y} L${a} ${b}`;
            return <g key={index} fill="none" strokeLinecap="round">
              <path d={d} stroke={color} strokeWidth="9" opacity=".7" />
              <path d={d} stroke="white" strokeWidth="3" />
            </g>;
          })}
        </svg>
      )}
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
