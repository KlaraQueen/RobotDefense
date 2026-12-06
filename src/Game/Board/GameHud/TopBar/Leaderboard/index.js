import { lazy, Suspense } from "react";
import { Capacitor } from "@capacitor/core";
import LocalRanking from "./LocalRanking";

const WebRanking = lazy(() => import("./WebRanking"));
const isAndroid = Capacitor.getPlatform() === "android";

export default function Leaderboard({ popped, bestPopped }) {
  if (isAndroid) {
    return <LocalRanking bestPopped={bestPopped} />;
  }

  return (
    <Suspense fallback={null}>
      <WebRanking popped={popped} />
    </Suspense>
  );
}
