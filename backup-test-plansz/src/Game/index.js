import { lazy, Suspense } from "react";
import { Capacitor } from "@capacitor/core";
import islandBoard from "../data/islandBoard";
import Board from "./Board";
import { NativeScreen } from "./NativeLayout/styled";

const WebGame = lazy(() => import("./WebGame"));
const isAndroid = Capacitor.getPlatform() === "android";

export default function Game() {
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
