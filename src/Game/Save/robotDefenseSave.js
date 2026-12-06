import {
  doc,
  getDocFromServer,
  getFirestore,
  runTransaction,
} from "firebase/firestore";
import { auth } from "../../firebase";

function getSaveRef(user) {
  if (
    !user ||
    user.isAnonymous ||
    auth.currentUser?.uid !== user.uid ||
    auth.currentUser.isAnonymous
  ) {
    throw new Error("robot-defense-account-required");
  }

  return doc(
    getFirestore(auth.app),
    "playerSaves",
    user.uid,
    "games",
    "robot-defense",
  );
}

export async function loadRobotDefenseSave(user) {
  const snapshot = await getDocFromServer(getSaveRef(user));

  return snapshot.exists() ? snapshot.data() : null;
}

export async function saveCompletedWave(
  user,
  { wave, placements, unlockedShips },
) {
  if (!wave.completed || wave.running || wave.gameOver) {
    return null;
  }

  const saveRef = getSaveRef(user);
  const completedWave = {
    round: wave.wave + 1,
    coins: wave.coins,
    score: wave.popped,
    checkpoint: {
      escaped: wave.escaped,
      placements,
      unlockedShips,
      angles: wave.angles,
    },
  };

  return runTransaction(saveRef.firestore, async (transaction) => {
    const snapshot = await transaction.get(saveRef);
    const previous = snapshot.exists() ? snapshot.data() : null;

    const save = {
      ...completedWave,
      bestScore: Math.max(previous?.bestScore ?? 0, completedWave.score),
      version: (previous?.version ?? 0) + 1,
    };

    transaction.set(saveRef, save);
    return save;
  });
}
