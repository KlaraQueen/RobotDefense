import {
  collection,
  doc,
  getDocs,
  query,
  runTransaction,
  serverTimestamp,
  where,
} from "firebase/firestore";
import { auth } from "../firebase";
import { leaderboard } from "./index";
import { sampleNames } from "./names";

const nicknamePattern = /^[a-z0-9_]{3,24}$/;
const sampleNicknames = new Set(sampleNames.map((name) => name.toLowerCase()));

const reservations = collection(
  leaderboard.firestore,
  "robotDefenseLeaderboardNicknames",
);

export async function changeLeaderboardNickname(value) {
  const enteredName = value.trim();
  const nickname = enteredName.toLowerCase();
  const user = auth.currentUser;

  if (!user || user.isAnonymous) {
    throw new Error("sign-in-required");
  }

  if (!nicknamePattern.test(nickname)) {
    throw new Error("invalid-nickname");
  }

  if (sampleNicknames.has(nickname)) {
    throw new Error("nickname-taken");
  }

  const legacyMatches = await getDocs(
    query(
      leaderboard,
      where("nickname", "in", [...new Set([enteredName, nickname])]),
    ),
  );

  if (legacyMatches.docs.some((entry) => entry.id !== user.uid)) {
    throw new Error("nickname-taken");
  }

  const entry = doc(leaderboard, user.uid);
  const reservation = doc(reservations, nickname);

  await runTransaction(leaderboard.firestore, async (transaction) => {
    const currentEntry = await transaction.get(entry);
    const requestedName = await transaction.get(reservation);

    if (!currentEntry.exists()) {
      throw new Error("score-required");
    }

    if (requestedName.exists() && requestedName.data().uid !== user.uid) {
      throw new Error("nickname-taken");
    }

    const oldNickname = currentEntry.data().nickname;
    let oldReservation;

    if (oldNickname !== nickname && nicknamePattern.test(oldNickname)) {
      oldReservation = await transaction.get(doc(reservations, oldNickname));
    }

    if (!requestedName.exists()) {
      transaction.set(reservation, { uid: user.uid });
    }

    if (oldNickname !== nickname) {
      transaction.update(entry, {
        nickname,
        updatedAt: serverTimestamp(),
      });
    }

    if (oldReservation?.exists() && oldReservation.data().uid === user.uid) {
      transaction.delete(oldReservation.ref);
    }
  });
}
