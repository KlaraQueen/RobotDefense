import islandBoard from "../data/islandBoard";
import Board from "./Board";
import { NativeScreen } from "./NativeLayout/styled";
import useGameAuth from "./useGameAuth";

export default function Game() {
  const isSignedIn = useGameAuth();

  return (
    <NativeScreen>
      <Board board={islandBoard} isSignedIn={isSignedIn} />
    </NativeScreen>
  );
}
