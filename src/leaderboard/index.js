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

export const bots = sampleNames.map((nickname, index) => {
  const scoreIndex = (index * 73 + 41) % sampleNames.length;

  return {
    id: `sample-${index}`,
    nickname,
    bestPopped:
      8 + Math.round((scoreIndex / (sampleNames.length - 1)) ** 3 * 12300),
    bot: true,
  };
});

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
    const nickname = makeGuestName();

    await runTransaction(leaderboard.firestore, async (transaction) => {
      const previous = await transaction.get(entry);

      if (!previous.exists()) {
        transaction.set(entry, {
          nickname,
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
