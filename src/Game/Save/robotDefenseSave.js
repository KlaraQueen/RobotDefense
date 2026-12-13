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

const key = (user) => "rd.checkpoint.v30." + user.uid;

function readLocal(user) {
  try {
    const data = JSON.parse(localStorage.getItem(key(user)));
    return data?.checkpoint?.campaignFormat === 30 && Number.isSafeInteger(data.round)
      ? data : null;
  } catch {
    return null;
  }
}

export async function loadRobotDefenseSave(user) {
  const ref = getSaveRef(user);
  const local = readLocal(user);
  let snapshot;
  try {
    snapshot = await getDocFromServer(ref);
  } catch (error) {
    if (local) return { ...local, localOnly: true, stage: "read", reason: error.code };
    throw error;
  }
  const save = snapshot.exists() ? snapshot.data() : null;
  if (save && save.campaignFormat !== 30 && save.checkpoint?.campaignFormat !== 30) {
    const old = Math.max(0, save.round - 1);
    save.round = old >= 340 ? 511 + old - 340 : 1 + Math.floor(old / 20) * 30 + old % 20;
  }
  if (local && (!save || local.round > save.round ||
    (local.round === save.round && local.score > save.score))) {
    return { ...local, localOnly: true };
  }
  return save;
}

export async function saveCompletedWave(user, { wave, placements, unlockedShips }) {
  if (!wave.completed || wave.running || wave.gameOver) return null;
  const ref = getSaveRef(user);
  const data = JSON.parse(JSON.stringify({
    round: wave.wave + 1,
    coins: wave.coins,
    score: wave.popped,
    checkpoint: {
      campaignFormat: 30,
      escaped: wave.escaped,
      placements: placements ?? {},
      unlockedShips: unlockedShips ?? [],
      angles: wave.angles ?? {},
    },
  }));
  let backedUp = false;
  try {
    localStorage.setItem(key(user), JSON.stringify(data));
    backedUp = true;
  } catch {
    // The account save can still succeed without browser storage.
  }
  let stage = "read";
  try {
    const result = await runTransaction(ref.firestore, async (transaction) => {
      stage = "read";
      const snapshot = await transaction.get(ref);
      stage = snapshot.exists() ? "update" : "create";
      getSaveRef(user);
      const previous = snapshot.exists() ? snapshot.data() : null;
      const save = {
        ...data,
        bestScore: Math.max(previous?.bestScore ?? 0, data.score),
        version: (previous?.version ?? 0) + 1,
      };
      transaction.set(ref, save);
      return save;
    });
    try {
      if (localStorage.getItem(key(user)) === JSON.stringify(data)) {
        localStorage.removeItem(key(user));
      }
    } catch {
      // The server already acknowledged this checkpoint.
    }
    return result;
  } catch (error) {
    if (backedUp) return { localOnly: true, stage, reason: error.code };
    throw error;
  }
}
