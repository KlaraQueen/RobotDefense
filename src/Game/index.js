import islandBoard from "../data/islandBoard";
import Board from "./Board";
import { BoardArea, GameScreen, GameTitle } from "./styled";
import useGameAuth from "./useGameAuth";

export default function Game() {
  const isSignedIn = useGameAuth();

  return (
    <GameScreen>
      <GameTitle>Monkey Defense</GameTitle>

      <BoardArea>
        <Board board={islandBoard} isSignedIn={isSignedIn} />
      </BoardArea>
    </GameScreen>
  );
}
