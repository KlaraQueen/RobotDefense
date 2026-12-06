import { memo } from "react";
import {
  PlayerName,
  PlayerPosition,
  RankingList,
  RankingRow,
  Score,
} from "./styled";

function RankingRows({ rows, playerId }) {
  return (
    <RankingList tabIndex={0}>
      {rows.map((entry) => (
        <RankingRow
          key={entry.id}
          $current={!entry.sample && entry.id === playerId}
        >
          <PlayerPosition>#{entry.position}</PlayerPosition>
          <PlayerName>{entry.nickname}</PlayerName>
          <Score>{entry.bestPopped}</Score>
        </RankingRow>
      ))}
    </RankingList>
  );
}

export default memo(RankingRows);
