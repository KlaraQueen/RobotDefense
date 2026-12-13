import { AdMob } from "@capacitor-community/admob";
import { Capacitor } from "@capacitor/core";
import { liveUnits } from "./units";

const demo = {
  interstitial: "ca-app-pub-3940256099942544/1033173712",
  rewarded: "ca-app-pub-3940256099942544/5224354917",
};
const units = process.env.NODE_ENV === "production" && liveUnits ? liveUnits : demo;
let initialized = false;
let busy = false;

async function requestPermission() {
  let consent = await AdMob.requestConsentInfo();
  if (!consent.canRequestAds && consent.isConsentFormAvailable) {
    consent = await AdMob.showConsentForm();
  }
  if (!consent.canRequestAds) return false;
  await AdMob.initialize();
  initialized = true;
  return true;
}

async function exclusive(action) {
  if (Capacitor.getPlatform() !== "android" || busy) return false;
  busy = true;
  try {
    return await action();
  } catch (error) {
    console.warn("[AdMob]", error);
    return false;
  } finally {
    busy = false;
  }
}

export function showPrivacy() {
  return exclusive(async () => {
    initialized = false;
    await AdMob.requestConsentInfo();
    await AdMob.showPrivacyOptionsForm();
    return true;
  });
}

export function showWaveAd() {
  return exclusive(async () => {
    if (!initialized && !(await requestPermission())) return false;
    await AdMob.prepareInterstitial({ adId: units.interstitial });
    await AdMob.showInterstitial();
    return true;
  });
}

export function showRewardedAd() {
  return exclusive(async () => {
    if (!initialized && !(await requestPermission())) return false;
    await AdMob.prepareRewardVideoAd({ adId: units.rewarded });
    const reward = await AdMob.showRewardVideoAd();
    return Number(reward?.amount) > 0;
  });
}
