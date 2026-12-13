import { AdMob } from "@capacitor-community/admob";
import { Capacitor } from "@capacitor/core";

const interstitialId = "ca-app-pub-3940256099942544/1033173712";
const rewardedId = "ca-app-pub-3940256099942544/5224354917";

let initialization;
let adInProgress = false;

async function initializeAds() {
  let consent = await AdMob.requestConsentInfo();

  if (!consent.canRequestAds && consent.isConsentFormAvailable) {
    consent = await AdMob.showConsentForm();
  }

  if (!consent.canRequestAds) {
    return false;
  }

  await AdMob.initialize();
  return true;
}

async function runAd(showAd) {
  if (Capacitor.getPlatform() !== "android" || adInProgress) {
    return false;
  }

  adInProgress = true;

  try {
    initialization ??= initializeAds();

    if (!(await initialization)) {
      initialization = undefined;
      return false;
    }

    return await showAd();
  } catch {
    initialization = undefined;
    return false;
  } finally {
    adInProgress = false;
  }
}

export function showWaveAd() {
  return runAd(async () => {
    await AdMob.prepareInterstitial({ adId: interstitialId });
    await AdMob.showInterstitial();
    return true;
  });
}

export function showRewardedAd() {
  return runAd(async () => {
    await AdMob.prepareRewardVideoAd({ adId: rewardedId });
    const reward = await AdMob.showRewardVideoAd();

    return reward.amount > 0;
  });
}
