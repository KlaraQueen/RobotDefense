import { useRef, useState } from "react";
import { robots } from "../../Robots/catalog";
import {
  getRobotStats,
  getSalePrice,
  getUpgradeInvestment,
} from "../../Robots/upgradeSettings";

function getPlacedSpots(spots, placements) {
  return spots
    .map((spot, index) => ({ ...spot, index, upgrades: placements[spot.id] }))
    .filter((spot) => spot.upgrades);
}

export default function useRobotShop({
  spots,
  wave,
  onSelectSpot,
  initialSave = null,
}) {
  const placementsRef = useRef(initialSave?.checkpoint?.placements ?? {});
  const [placements, setPlacements] = useState(placementsRef.current);
  const [selectedId, setSelectedId] = useState(null);
  const [unlockedShips, setUnlockedShips] = useState(
    initialSave?.checkpoint?.unlockedShips ?? [],
  );

  const spot = spots.find(({ id }) => id === selectedId);
  const robot = spot ? placements[spot.id] : undefined;
  const waveNumber = wave.wave + (wave.completed ? 1 : 0);

  function updatePlacements(nextPlacements) {
    placementsRef.current = nextPlacements;
    setPlacements(nextPlacements);
  }

  function select(spotId) {
    setSelectedId(spotId);
    onSelectSpot?.(spotId);
  }

  function close() {
    select(null);
  }

  function toggle(spotId) {
    select(spotId === selectedId ? null : spotId);
  }

  function trade(amount, nextPlacements) {
    if (!wave.changeCoins(amount, getPlacedSpots(spots, nextPlacements))) {
      return false;
    }

    updatePlacements(nextPlacements);
    return true;
  }

  async function unlock(robotId) {
    const ship = robots.find(({ id }) => id === robotId);

    if (
      !wave.canShowAds ||
      wave.adPending ||
      !spot ||
      placementsRef.current[spot.id] ||
      !ship ||
      unlockedShips.includes(robotId) ||
      waveNumber !== ship.unlockWave - 1
    ) {
      return false;
    }

    const earned = await wave.earnShipUnlock();

    if (earned) {
      setUnlockedShips((previous) =>
        previous.includes(robotId) ? previous : [...previous, robotId],
      );
    }

    return earned;
  }

  function buy(robotId) {
    const current = placementsRef.current;
    const ship = robots.find(({ id }) => id === robotId);

    if (!spot || current[spot.id] || !ship) {
      return;
    }

    if (waveNumber < ship.unlockWave && !unlockedShips.includes(robotId)) {
      return;
    }

    trade(-ship.price, {
      ...current,
      [spot.id]: {
        id: ship.id,
        range: 0,
        rangeSpent: 0,
        weapon: 0,
        weaponSpent: 0,
      },
    });
  }

  function upgrade(kind) {
    const current = placementsRef.current;
    const placed = spot ? current[spot.id] : undefined;

    if (!placed || (kind !== "range" && kind !== "weapon")) {
      return;
    }

    const stats = getRobotStats(placed);
    const isRange = kind === "range";
    const price = isRange ? stats.nextRangePrice : stats.nextWeaponPrice;
    const level = isRange ? stats.rangeLevel : stats.weaponLevel;

    if (price === null) {
      return;
    }

    trade(-price, {
      ...current,
      [spot.id]: {
        ...placed,
        [kind]: level + 1,
        [`${kind}Spent`]: getUpgradeInvestment(placed, kind) + price,
      },
    });
  }

  function sell() {
    const current = placementsRef.current;
    const placed = spot ? current[spot.id] : undefined;

    if (!placed) {
      return;
    }

    const remaining = { ...current };
    delete remaining[spot.id];

    if (trade(getSalePrice(placed), remaining)) {
      close();
    }
  }

  function startWave() {
    const current = placementsRef.current;

    close();
    wave.start(getPlacedSpots(spots, current), current);
  }

  function retryWave() {
    const checkpoint = wave.repeat();

    if (checkpoint !== null) {
      updatePlacements(checkpoint);
      close();
    }
  }

  async function retryWaveWithAd() {
    const checkpoint = await wave.repeatWithAd();

    if (checkpoint === null) {
      return false;
    }

    updatePlacements(checkpoint);
    close();
    return true;
  }

  function resetGame() {
    if (wave.adPending) {
      return;
    }

    wave.reset();
    updatePlacements({});
    setUnlockedShips([]);
    close();
  }

  return {
    placements,
    selectedId,
    spot,
    robot,
    waveNumber,
    unlockedShips,
    toggle,
    close,
    unlock,
    buy,
    upgrade,
    sell,
    startWave,
    retryWave,
    retryWaveWithAd,
    resetGame,
  };
}
