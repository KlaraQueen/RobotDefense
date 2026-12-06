import Board from "./Board";
import useGameAuth from "./useGameAuth";

export default function WebGame({ board }) {
  const isSignedIn = useGameAuth();

  return <Board board={board} isSignedIn={isSignedIn} />;
}
