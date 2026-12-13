import { signInAnonymously } from "firebase/auth";
import {
  collection,
  doc,
  getFirestore,
  runTransaction,
  serverTimestamp,
} from "firebase/firestore";
import { auth } from "../firebase";
import { sampleNames } from "./names";

export const leaderboard = collection(
  getFirestore(auth.app),
  "robotDefenseLeaderboard",
);

export { sampleRows as bots } from "./sampleRows";

let guestSignIn;
let activeSaves = 0;
let accountChange;

async function getPlayer() {
  await auth.authStateReady();

  if (auth.currentUser) {
    return auth.currentUser;
  }

  if (!guestSignIn) {
    guestSignIn = signInAnonymously(auth)
      .then(({ user }) => user)
      .finally(() => {
        guestSignIn = undefined;
      });
  }

  return guestSignIn;
}

function makeGuestName() {
  const name = sampleNames[Math.floor(Math.random() * sampleNames.length)];
  const suffix = 100 + Math.floor(Math.random() * 900);

  return `${name.slice(0, 20)}${suffix}`;
}

// A nickname change and a record increase must be separate Firestore writes.
export async function syncProfileName(uid, initialScore = 0) {
  const db = leaderboard.firestore;
  const entry = doc(leaderboard, uid);
  const profile = doc(db, "playerProfiles", uid);
  const reservation = (name) => doc(db, "robotDefenseLeaderboardNicknames", name);
  return runTransaction(db, async (tx) => {
    if (auth.currentUser?.uid !== uid || auth.currentUser.isAnonymous) {
      throw new Error("account-changed");
    }
    const profileData = await tx.get(profile);
    const nickname = profileData.data()?.nickname;
    if (!nickname || !/^[a-z0-9_]{3,20}$/.test(nickname)) {
      throw new Error("profile-missing");
    }
    const previous = await tx.get(entry);
    if (!previous.exists() && !initialScore) return null;
    const old = previous.data()?.nickname;
    if (old === nickname) return nickname;
    const target = await tx.get(reservation(nickname));
    if (target.exists() && target.data().uid !== uid) throw new Error("nickname-taken");
    const prior = old && /^[a-z0-9_]{3,24}$/.test(old)
      ? await tx.get(reservation(old)) : null;
    if (auth.currentUser?.uid !== uid) throw new Error("account-changed");
    if (!target.exists()) tx.set(reservation(nickname), { uid });
    const data = { nickname, updatedAt: serverTimestamp() };
    if (previous.exists()) tx.update(entry, data);
    else tx.set(entry, { ...data, bestPopped: initialScore });
    if (prior?.data()?.uid === uid) tx.delete(prior.ref);
    return nickname;
  });
}

export async function saveLeaderboardScore(popped) {
  if (!Number.isSafeInteger(popped) || popped <= 0) {
    return;
  }

  while (accountChange) {
    await accountChange;
  }

  activeSaves += 1;

  try {
    const user = await getPlayer();
    const entry = doc(leaderboard, user.uid);
    if (!user.isAnonymous) {
      try {
        await syncProfileName(user.uid, popped);
      } catch (error) {
        // Keep saving an existing record while a nickname conflict is resolved.
        if (!["nickname-taken", "profile-missing"].includes(error.message)) throw error;
      }
    }

    await runTransaction(leaderboard.firestore, async (transaction) => {
      const previous = await transaction.get(entry);

      if (!previous.exists()) {
        if (!user.isAnonymous) throw new Error("entry-changed");
        transaction.set(entry, {
          nickname: makeGuestName(),
          bestPopped: popped,
          updatedAt: serverTimestamp(),
        });
      } else if (popped > previous.data().bestPopped) {
        transaction.update(entry, {
          bestPopped: popped,
          updatedAt: serverTimestamp(),
        });
      }
    });
    window.dispatchEvent(new Event("rd-score-saved"));
  } finally {
    activeSaves -= 1;
  }
}

export async function withLeaderboardAccountChange(changeAccount) {
  if (accountChange) {
    throw new Error("account-change-in-progress");
  }

  let release;

  accountChange = new Promise((resolve) => {
    release = resolve;
  });

  try {
    while (activeSaves > 0) {
      await new Promise((resolve) => window.setTimeout(resolve, 50));
    }

    return await changeAccount();
  } finally {
    accountChange = undefined;
    release();
  }
}
