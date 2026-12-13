import { lazy, Suspense } from "react";
import { Capacitor } from "@capacitor/core";
import islandBoard from "../data/islandBoard";
import Board from "./Board";
import { NativeScreen } from "./NativeLayout/styled";

const WebGame = lazy(() => import("./WebGame"));
const isAndroid = Capacitor.getPlatform() === "android";

const MapPreview =
  process.env.NODE_ENV === "development"
    ? lazy(() => import("./MapPreview"))
    : null;

export default function Game() {
  if (
    MapPreview &&
    !isAndroid &&
    new URLSearchParams(window.location.search).get("test") === "1"
  ) {
    return (
      <NativeScreen>
        <Suspense fallback={null}>
          <MapPreview board={islandBoard} />
        </Suspense>
      </NativeScreen>
    );
  }
  return (
    <NativeScreen>
      {isAndroid ? (
        <Board board={islandBoard} />
      ) : (
        <Suspense fallback={null}>
          <WebGame board={islandBoard} />
        </Suspense>
      )}
    </NativeScreen>
  );
}
