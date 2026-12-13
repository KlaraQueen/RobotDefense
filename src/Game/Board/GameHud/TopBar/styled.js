import styled from "styled-components";
import { IconButton, panel, Stat, StatLabel, StatValue } from "../styled";

export const Bar = styled.div`
  ${panel};

  position: absolute;
  z-index: 6;
  inset: auto 0 100%;
  display: flex;
  box-sizing: border-box;
  min-height: var(--top-bar-height);
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  padding: 3px clamp(6px, 1.2vw, 14px);
  border-color: ${({ theme }) => theme.colors.hud.edge};
  border-end-start-radius: 0;
  border-end-end-radius: 0;

  box-shadow:
    inset 0 1px 0 ${({ theme }) => theme.colors.hud.highlight},
    0 -3px 12px ${({ theme }) => theme.colors.hud.shadow};

  @media (max-width: 900px), (max-height: 500px) {
    ${StatLabel} {
      font-size: 0.65rem;
    }

    ${StatValue} {
      font-size: 0.9rem;
    }
  }
`;

export const Stats = styled.div`
  display: flex;
  min-width: 0;
  align-items: stretch;

  > ${Stat} {
    min-width: 0;
    padding-inline: clamp(4px, 1.5vw, 20px);
  }

  > ${Stat}:first-child {
    padding-inline-start: 2px;
  }

  > ${Stat} + ${Stat} {
    border-inline-start: 1px solid
      ${({ theme }) => theme.colors.hud.statDivider};
  }
`;

export const CampaignStat = styled(Stat)`
  display: grid;
  align-content: center;
  gap: 4px;
  flex-shrink: 0;
`;

export const CampaignRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 7px;
  white-space: nowrap;

  ${StatLabel} {
    font-size: clamp(0.65rem, 1vw, 0.78rem);
    font-weight: 700;
  }

  @media (max-width: 900px), (max-height: 500px) {
    gap: 4px;

    ${StatLabel} {
      font-size: 0.62rem;
    }
  }
`;

export const CampaignValue = styled.strong`
  color: ${({ $final, theme }) => ($final ? "#ffb347" : theme.colors.hud.text)};

  font-size: clamp(0.8rem, 1.3vw, 1rem);
  font-weight: 800;
  font-variant-numeric: tabular-nums;
  line-height: 1.15;
  white-space: nowrap;

  text-shadow: 0 2px 3px ${({ theme }) => theme.colors.hud.depth};

  @media (max-width: 900px), (max-height: 500px) {
    font-size: 0.75rem;
  }
`;

export const CoinsValue = styled(StatValue)`
  color: ${({ theme }) => theme.colors.status.coins};
`;

export const Controls = styled.div`
  display: flex;
  flex-shrink: 0;
  gap: 5px;
  margin-inline-start: auto;

  ${IconButton} {
    min-width: 44px;
    min-height: 44px;
  }

  @media (max-width: 900px), (max-height: 500px) {
    gap: 4px;

    ${IconButton} {
      padding: 4px;
    }
  }
`;
