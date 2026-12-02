import { useRef, useState } from "react";
import Balloons from "../Balloons";
import { useGameLanguage } from "../Language";
import { robots } from "../Robots/catalog";
import PlacedRobot from "../Robots/PlacedRobot";
import SpringShot from "../Robots/SpringRobot/SpringShot";
import {
  getRobotStats,
  getSalePrice,
  getUpgradeInvestment,
} from "../Robots/upgradeSettings";
import GameHud from "./GameHud";
import GameOver from "./GameOver";
import RobotShop from "./RobotShop";
import { BoardImage, BuildSpot, Island, RotateNotice } from "./styled";
import useWave from "./useWave";

function getPlacedSpots(spots, placements) {
  return spots
    .map((spot, index) => ({ ...spot, index, upgrades: placements[spot.id] }))
    .filter((spot) => spot.upgrades);
}

export default function Board({ board, onSelectSpot, isSignedIn = false }) {
  const islandRef = useRef(null);
  const placementsRef = useRef({});
  const [robotsBySpot, setRobotsBySpot] = useState(placementsRef.current);
  const [shopSpotId, setShopSpotId] = useState(null);
  const { language, nextLanguage, text, toggleLanguage } = useGameLanguage();
  const wave = useWave(islandRef);
  const { image, spots } = board;
  const shopSpot = spots.find((spot) => spot.id === shopSpotId);
  const shopRobot = shopSpot ? robotsBySpot[shopSpot.id] : undefined;
  const shopWave = wave.wave + (wave.completed ? 1 : 0);

  function updatePlacements(placements) {
    placementsRef.current = placements;
    setRobotsBySpot(placements);
  }

  function trade(amount, placements) {
    if (!wave.changeCoins(amount, getPlacedSpots(spots, placements))) {
      return false;
    }

    updatePlacements(placements);
    return true;
  }

  function selectShop(spotId) {
    setShopSpotId(spotId);
    onSelectSpot?.(spotId);
  }

  function closeShop() {
    selectShop(null);
  }

  function buyRobot(robotId) {
    const current = placementsRef.current;
    const robot = robots.find(({ id }) => id === robotId);

    if (
      !shopSpot ||
      current[shopSpot.id] ||
      !robot ||
      shopWave < robot.unlockWave
    ) {
      return;
    }

    trade(-robot.price, {
      ...current,
      [shopSpot.id]: {
        id: robot.id,
        range: 0,
        rangeSpent: 0,
        weapon: 0,
        weaponSpent: 0,
      },
    });
  }

  function upgradeRobot(kind) {
    const current = placementsRef.current;
    const robot = shopSpot ? current[shopSpot.id] : undefined;

    if (!robot || (kind !== "range" && kind !== "weapon")) {
      return;
    }

    const stats = getRobotStats(robot);
    const isRange = kind === "range";
    const price = isRange ? stats.nextRangePrice : stats.nextWeaponPrice;
    const level = isRange ? stats.rangeLevel : stats.weaponLevel;

    if (price === null) {
      return;
    }

    trade(-price, {
      ...current,
      [shopSpot.id]: {
        ...robot,
        [kind]: level + 1,
        [`${kind}Spent`]: getUpgradeInvestment(robot, kind) + price,
      },
    });
  }

  function sellRobot() {
    if (!shopSpot) {
      return;
    }

    const current = placementsRef.current;
    const robot = current[shopSpot.id];

    if (!robot) {
      return;
    }

    const remaining = { ...current };
    delete remaining[shopSpot.id];

    if (trade(getSalePrice(robot), remaining)) {
      closeShop();
    }
  }

  function startWave() {
    const placements = placementsRef.current;

    closeShop();
    wave.start(getPlacedSpots(spots, placements), placements);
  }

  function retryWave() {
    const placements = wave.repeat();

    if (placements !== null) {
      updatePlacements(placements);
      closeShop();
    }
  }

  function resetGame() {
    wave.reset();
    updatePlacements({});
    closeShop();
  }

  return (
    <>
      <Island ref={islandRef} lang={language}>
        <BoardImage
          src={`${process.env.PUBLIC_URL || ""}${image}`}
          alt=""
          draggable={false}
        />

        {spots.map((spot, index) => {
          const robot = robotsBySpot[spot.id];

          return (
            <BuildSpot
              key={spot.id}
              type="button"
              data-spot-index={index}
              $x={spot.x}
              $y={spot.y}
              aria-pressed={shopSpotId === spot.id}
              aria-label={
                robot
                  ? `${text.robotNames[robot.id ?? "spring"]} · ${index + 1}`
                  : `${text.chooseRobot} · ${index + 1}`
              }
              onClick={() =>
                selectShop(shopSpotId === spot.id ? null : spot.id)
              }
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

        <GameHud
          wave={wave}
          text={text}
          nextLanguage={nextLanguage}
          onToggleLanguage={toggleLanguage}
          onStart={startWave}
          onRetry={retryWave}
          onReset={resetGame}
          isSignedIn={isSignedIn}
        />

        {shopSpot && !wave.gameOver && (
          <RobotShop
            key={shopSpot.id}
            spot={shopSpot}
            robot={shopRobot}
            coins={wave.coins}
            waveNumber={shopWave}
            text={text}
            onBuy={buyRobot}
            onUpgrade={upgradeRobot}
            onSell={sellRobot}
            onClose={closeShop}
          />
        )}

        {wave.gameOver && (
          <GameOver
            wave={wave}
            text={text}
            onRetry={retryWave}
            onReset={resetGame}
          />
        )}
      </Island>

      <RotateNotice lang={language}>{text.rotatePhone}</RotateNotice>
    </>
  );
}
