import { deleteApp, initializeApp } from "firebase/app";
import {
  GoogleAuthProvider,
  getAuth,
  inMemoryPersistence,
  linkWithCredential,
  linkWithPopup,
  setPersistence,
  signInWithCredential,
  signInWithPopup,
} from "firebase/auth";
import {
  deleteDoc,
  doc,
  getDoc,
  getFirestore,
  runTransaction,
  serverTimestamp,
} from "firebase/firestore";
import { auth } from "../firebase";
import { leaderboard, withLeaderboardAccountChange } from "./index";

async function copyGuestRecord(guest, targetApp, targetUid) {
  const source = doc(leaderboard, guest.uid);
  const target = doc(getFirestore(targetApp), leaderboard.path, targetUid);
  const snapshot = await getDoc(source);

  if (!snapshot.exists()) {
    return;
  }

  const guestScore = snapshot.data();

  await runTransaction(target.firestore, async (transaction) => {
    const existing = await transaction.get(target);

    if (!existing.exists()) {
      transaction.set(target, {
        nickname: guestScore.nickname,
        bestPopped: guestScore.bestPopped,
        updatedAt: serverTimestamp(),
      });
    } else if (guestScore.bestPopped > existing.data().bestPopped) {
      transaction.update(target, {
        bestPopped: guestScore.bestPopped,
        updatedAt: serverTimestamp(),
      });
    }
  });

  await deleteDoc(source);
}

export async function signInForLeaderboard(getNativeIdToken) {
  return withLeaderboardAccountChange(async () => {
    await auth.authStateReady();

    const guest = auth.currentUser?.isAnonymous ? auth.currentUser : null;
    const provider = new GoogleAuthProvider();
    let credential;

    if (getNativeIdToken) {
      credential = GoogleAuthProvider.credential(await getNativeIdToken());

      if (!guest) {
        return signInWithCredential(auth, credential);
      }
    } else if (!guest) {
      return signInWithPopup(auth, provider);
    }

    try {
      return credential
        ? await linkWithCredential(guest, credential)
        : await linkWithPopup(guest, provider);
    } catch (error) {
      if (error.code !== "auth/credential-already-in-use") {
        throw error;
      }

      credential = credential ?? GoogleAuthProvider.credentialFromError(error);

      if (!credential) {
        throw error;
      }
    }

    const transferApp = initializeApp(
      auth.app.options,
      `leaderboard-transfer-${crypto.randomUUID()}`,
    );

    try {
      const transferAuth = getAuth(transferApp);
      await setPersistence(transferAuth, inMemoryPersistence);
      const { user } = await signInWithCredential(transferAuth, credential);

      await copyGuestRecord(guest, transferApp, user.uid);

      return await signInWithCredential(auth, credential);
    } finally {
      await deleteApp(transferApp);
    }
  });
}
