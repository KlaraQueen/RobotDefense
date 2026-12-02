import { useState } from "react";
import ResetConfirmation from "../../ResetConfirmation";
import Chances from "../Chances";
import { IconButton } from "../styled";
import LanguageFlag from "./LanguageFlag";
import { Dialog, Header, Heading, MenuButton, MenuLink, Panel } from "./styled";

export default function GameMenu({
  dialogRef,
  id,
  chancesLost,
  nextLanguage,
  onToggleLanguage,
  onRetry,
  onReset,
  isSignedIn,
  text,
}) {
  const [confirming, setConfirming] = useState(false);
  const titleId = `${id}-title`;

  function closeMenu() {
    dialogRef.current.close();
  }

  function retryWave() {
    closeMenu();
    onRetry();
  }

  function resetGame() {
    closeMenu();
    onReset();
  }

  function handleCancel(event) {
    if (confirming) {
      event.preventDefault();
      setConfirming(false);
    }
  }

  return (
    <Dialog
      id={id}
      ref={dialogRef}
      aria-labelledby={titleId}
      onCancel={handleCancel}
      onClose={() => setConfirming(false)}
    >
      <Panel>
        {confirming ? (
          <ResetConfirmation
            titleId={titleId}
            text={text}
            onConfirm={resetGame}
            onCancel={() => setConfirming(false)}
          />
        ) : (
          <>
            <Header>
              <Heading id={titleId}>{text.menu}</Heading>
              <IconButton
                type="button"
                aria-label={text.closeMenu}
                onClick={closeMenu}
              >
                ×
              </IconButton>
            </Header>

            <Chances value={chancesLost} label={text.chancesLost} />

            <MenuButton type="button" disabled={!onRetry} onClick={retryWave}>
              {text.retryWave}
            </MenuButton>

            <MenuButton
              type="button"
              disabled={!onReset}
              onClick={() => setConfirming(true)}
            >
              {text.resetGame}
            </MenuButton>

            <MenuLink href="https://gamevibe.pl/" target="_top">
              {text.moreGames}
            </MenuLink>

            <MenuLink href="https://gamevibe.pl/konto/" target="_top">
              {isSignedIn ? text.myAccount : text.signIn}
            </MenuLink>

            <LanguageFlag
              language={nextLanguage}
              label={text.switchLanguage}
              onClick={() => onToggleLanguage(nextLanguage)}
            />
          </>
        )}
      </Panel>
    </Dialog>
  );
}
