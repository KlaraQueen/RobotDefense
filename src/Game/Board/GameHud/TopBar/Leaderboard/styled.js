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
  font-size: 0.9rem;
  white-space: normal;overflow-wrap:anywhere;background:#164942;color:#9cf3d7;border-color:#499f8d;
`;

export const Panel = styled.dialog`
  box-sizing:border-box;
  width:min(540px,94vw);
  max-height:90vh;
  max-height:90dvh;
  margin:auto;
  padding:0 clamp(10px,3vw,22px) 14px;
  color:#f0fbf9;
  background:linear-gradient(160deg,#183d43,#0a1e2b);
  border:1px solid #63978c;
  border-radius:20px;
  box-shadow:0 20px 60px #0008;
  overflow:auto;
  overscroll-behavior:contain;
  &::backdrop {background:#021018b8;backdrop-filter:blur(5px);}
  header {
    position:sticky;top:0;display:flex;align-items:center;
    justify-content:space-between;padding:10px 0;background:#173940;
  }
  header small {color:#81f1cc;letter-spacing:2px;font-weight:bold;}
  h2 {margin:0;font-size:clamp(18px,3vmin,25px);}
  header button {
    border:1px solid #5b898c;border-radius:50%;width:44px;height:44px;
    background:#0b2833;color:white;font-size:26px;cursor:pointer;
  }
`;

export const RankingList = styled.ol`
  display: grid;
  gap: 3px;
  max-block-size: min(46vh, 460px);
  margin: 0;
  padding: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  list-style: none;
`;

export const RankingRow = styled.li`
  content-visibility:auto;
  contain-intrinsic-block-size:auto 19px;
  line-height:19px;
  display: grid;
  grid-template-columns: max-content minmax(0, 1fr) max-content;
  align-items: center;
  gap: 4px;
  padding: 10px 6px;
  background:#08242e;
  &:nth-child(-n+3) {background:#29484a;color:#ffdb8d;}
  border-radius: 4px;
  font-size: 0.9rem;
  text-align: start;
  box-shadow: ${({ $current, theme }) =>
    $current ? `inset 0 0 0 1px ${theme.colors.hud.start}` : "none"};
`;

export const PlayerPosition = styled.span`
  font-variant-numeric: tabular-nums;
`;

export const PlayerName = styled.span`
  min-inline-size: 0;
  overflow:hidden;text-overflow:ellipsis;white-space:nowrap;
`;

export const Score = styled.strong`
  color: ${({ theme }) => theme.colors.hud.start};
  font-variant-numeric: tabular-nums;
`;

export const Status = styled.p`
  margin: 10px 0 0;line-height:1.4;
  font-size: 0.85rem;
  overflow-wrap: anywhere;
`;

export const NameForm = styled.form`
  display: grid;
  gap: 4px;
  margin-block-start: 12px;
  @media(min-width:420px) {
    grid-template-columns:minmax(0,1fr) auto;
    label { grid-column:1/-1; }
  }
`;

export const NameLabel = styled.label`
  font-size: 0.9rem;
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
  font: inherit;min-height:44px;font-size:16px;
`;

export const SaveNameButton = styled(IconButton)`
  inline-size: 100%;
  font-size: 0.9rem;
`;
