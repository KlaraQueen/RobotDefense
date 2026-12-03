import styled from "styled-components";
import { IconButton } from "../../styled";

export const RankingSection = styled.div`
  grid-column: 1 / -1;
  inline-size: 100%;
  min-inline-size: 0;
`;

export const RankButton = styled(IconButton)`
  inline-size: 100%;
  min-inline-size: 0;
  padding-inline: 8px;
  font-size: 0.75rem;
  white-space: normal;
`;

export const Panel = styled.section`
  box-sizing: border-box;
  min-inline-size: 0;
  margin-block-start: 4px;
  padding: 4px;
  border: 1px solid currentColor;
  border-radius: 8px;
`;

export const RankingList = styled.ol`
  display: grid;
  gap: 3px;
  max-block-size: min(24dvh, 12rem);
  margin: 0;
  padding: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  list-style: none;
`;

export const RankingRow = styled.li`
  display: grid;
  grid-template-columns: max-content minmax(0, 1fr) max-content;
  align-items: baseline;
  gap: 4px;
  padding: 4px;
  border-radius: 4px;
  font-size: 0.75rem;
  text-align: start;
  box-shadow: ${({ $current, theme }) =>
    $current ? `inset 0 0 0 1px ${theme.colors.hud.start}` : "none"};
`;

export const PlayerPosition = styled.span`
  font-variant-numeric: tabular-nums;
`;

export const PlayerName = styled.span`
  min-inline-size: 0;
  overflow-wrap: anywhere;
`;

export const Score = styled.strong`
  color: ${({ theme }) => theme.colors.hud.start};
  font-variant-numeric: tabular-nums;
`;

export const Status = styled.p`
  margin: 4px 0 0;
  font-size: 0.7rem;
  overflow-wrap: anywhere;
`;

export const NameForm = styled.form`
  display: grid;
  gap: 4px;
  margin-block-start: 8px;
`;

export const NameLabel = styled.label`
  font-size: 0.75rem;
`;

export const NameField = styled.input`
  box-sizing: border-box;
  inline-size: 100%;
  min-inline-size: 0;
  padding: 5px;
  border: 1px solid currentColor;
  border-radius: 4px;
  background: transparent;
  color: inherit;
  font: inherit;
`;

export const SaveNameButton = styled(IconButton)`
  inline-size: 100%;
  font-size: 0.75rem;
`;
