import { useState } from "react";
import { Capacitor } from "@capacitor/core";
import { MenuButton, MenuLink } from "./styled";

export default function AccountMenuItem({ isSignedIn, text }) {
  const [pending, setPending] = useState(false);
  const [failed, setFailed] = useState(false);

  async function signIn() {
    setPending(true);
    setFailed(false);

    try {
      const { signInForLeaderboard } =
        await import("../../../../leaderboard/googleSignIn");
      await signInForLeaderboard();
    } catch (error) {
      if (error?.code !== "auth/popup-closed-by-user") {
        console.warn("Google sign-in failed:", error?.code ?? error?.name);
        setFailed(true);
      }
    } finally {
      setPending(false);
    }
  }

  if (Capacitor.getPlatform() === "android") {
    return null;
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
      onClick={signIn}
    >
      {label}
    </MenuButton>
  );
}
