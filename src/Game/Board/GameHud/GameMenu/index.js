import { useState } from "react";
import ResetConfirmation from "../../ResetConfirmation";
import Chances from "../Chances";
import { IconButton } from "../styled";
import AccountMenuItem from "./AccountMenuItem";
import { AdStatus, CompactItems } from "./CompactItems/styled";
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
  wave,
}) {
  const pl = nextLanguage === "en";
  const [privacyError, setPrivacyError] = useState(false);
  const titleId = `${id}-title`;
  const [confirming, setConfirming] = useState(false);
  const [adFailed, setAdFailed] = useState(false);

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

  async function earnCoins() {
    setAdFailed(false);

    if (await wave.earnAdCoins()) {
      closeMenu();
    } else {
      setAdFailed(true);
    }
  }

  function handleCancel(event) {
    if (wave.adPending || confirming) {
      event.preventDefault();
    }

    if (!wave.adPending && confirming) {
      setConfirming(false);
    }
  }

  function handleClose() {
    setConfirming(false);
    setAdFailed(false);
  }

  return (
    <Dialog
      id={id}
      ref={dialogRef}
      aria-labelledby={titleId}
      onCancel={handleCancel}
      onClose={handleClose}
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
                disabled={wave.adPending}
                onClick={closeMenu}
              >
                ×
              </IconButton>
            </Header>

            <Chances value={chancesLost} label={text.chancesLost} />

            <CompactItems>
              <MenuButton
                type="button"
                disabled={wave.adPending || !wave.canShowAds}
                title={!wave.canShowAds ? text.adUnavailableOnWeb : undefined}
                onClick={earnCoins}
              >
                {wave.adPending ? text.adLoading : `▶ ${text.adCoins}`}
              </MenuButton>

              {adFailed && <AdStatus>{text.adNoReward}</AdStatus>}

              <MenuButton
                type="button"
                disabled={wave.adPending || !onRetry}
                onClick={retryWave}
              >
                {text.retryWave}
              </MenuButton>

              <MenuButton
                type="button"
                disabled={wave.adPending || !onReset}
                onClick={() => setConfirming(true)}
              >
                {text.resetGame}
              </MenuButton>
            </CompactItems>

            <details style={{ color: "white", fontSize: 14, lineHeight: 1.4 }}>
              <summary style={{ cursor: "pointer", color: "#ffdb87" }}>
                {pl ? "Umiejętności robotów" : "Robot abilities"}
              </summary>
              {Object.entries(text.robotSkills).map(([key, description]) => (
                <div key={key} style={{ marginTop: 6 }}>
                  <strong>{text.robotNames[key]}</strong> · {description}
                </div>
              ))}
              <small>{pl ? "VIP skraca działanie lodu i piany o połowę." : "VIPs resist half of ice and foam effects."}</small>
            </details>
            {wave.canShowAds && (
              <MenuButton type="button" disabled={wave.adPending}
                onClick={async () => setPrivacyError(!(await wave.privacy()))}>
                {pl ? "Prywatność reklam" : "Ad privacy"}
              </MenuButton>
            )}
            {privacyError && <AdStatus>{pl ? "Formularz niedostępny." : "Form unavailable."}</AdStatus>}
            <MenuLink href="https://gamevibe.pl/" target="_top">
              {text.moreGames}
            </MenuLink>

            <AccountMenuItem isSignedIn={isSignedIn} text={text} />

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
