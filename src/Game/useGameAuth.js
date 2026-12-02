import { useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../firebase";

export default function useGameAuth() {
  const [isSignedIn, setIsSignedIn] = useState(false);

  useEffect(() => {
    if (!auth) {
      return undefined;
    }

    return onAuthStateChanged(auth, (user) => {
      setIsSignedIn(Boolean(user && !user.isAnonymous));
    });
  }, []);

  return isSignedIn;
}
