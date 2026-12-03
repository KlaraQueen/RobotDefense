import { useState } from "react";
import { Capacitor, registerPlugin } from "@capacitor/core";
import { signInForLeaderboard } from "../../../../leaderboard/googleSignIn";
import { MenuButton, MenuLink } from "./styled";

const RobotGoogleSignIn = registerPlugin("RobotGoogleSignIn");

async function getNativeIdToken() {
  const { idToken } = await RobotGoogleSignIn.signIn();

  if (!idToken) {
    throw new Error("missing-google-id-token");
  }

  return idToken;
}

export default function AccountMenuItem({ isSignedIn, text }) {
  const [pending, setPending] = useState(false);
  const [failed, setFailed] = useState(false);

  async function handleGoogleSignIn() {
    setPending(true);
    setFailed(false);

    try {
      await signInForLeaderboard(
        Capacitor.getPlatform() === "android" ? getNativeIdToken : undefined,
      );
    } catch (error) {
      const cancelled =
        error?.code === "SIGN_IN_CANCELLED" ||
        error?.code === "auth/popup-closed-by-user";

      if (!cancelled) {
        console.warn("Google sign-in failed:", error?.code ?? error?.name);
        setFailed(true);
      }
    } finally {
      setPending(false);
    }
  }

  if (isSignedIn) {
    return (
      <MenuLink href="https://gamevibe.pl/konto/" target="_top">
        {text.myAccount}
      </MenuLink>
    );
  }

  let label = text.signIn;

  if (pending) {
    label = `${text.signIn}…`;
  } else if (failed) {
    label = `${text.signIn} ↻`;
  }

  return (
    <MenuButton
      type="button"
      disabled={pending}
      aria-busy={pending}
      onClick={handleGoogleSignIn}
    >
      {label}
    </MenuButton>
  );
}
