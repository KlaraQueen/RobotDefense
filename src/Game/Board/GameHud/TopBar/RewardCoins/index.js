import { useState } from "react";
import { AdIcon, RewardButton, RewardValue } from "./styled";

export default function RewardCoins({ pending, onEarn, text }) {
  const [failed, setFailed] = useState(false);
  const available = typeof onEarn === "function";
  const disabled = pending || !available;

  async function handleClick() {
    if (disabled) {
      return;
    }

    setFailed(false);
    const earned = await onEarn();
    setFailed(!earned);
  }

  let message = text.adCoins;

  if (!available) {
    message = text.adUnavailableOnWeb;
  } else if (pending) {
    message = text.adLoading;
  } else if (failed) {
    message = `${text.adCoins}. ${text.adNoReward}`;
  }

  return (
    <RewardButton
      type="button"
      aria-label={message}
      title={message}
      aria-disabled={disabled}
      onClick={handleClick}
    >
      <AdIcon aria-hidden="true">▶</AdIcon>
      <RewardValue aria-hidden="true">{pending ? "…" : "+50"}</RewardValue>
    </RewardButton>
  );
}
