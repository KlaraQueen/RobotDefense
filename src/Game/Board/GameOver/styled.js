import styled from "styled-components";
import Button from "../../../components/Button";
import { focus, panel } from "../GameHud/styled";

export const Dialog = styled.dialog`
  box-sizing: border-box;
  width: min(390px, calc(100% - 24px));
  max-height: calc(100% - 24px);
  margin: auto;
  padding: 0;
  overflow: auto;
  border: 0;
  border-radius: ${({ theme }) => theme.radii.panel};
  background: transparent;

  &::backdrop {
    background: ${({ theme }) => theme.colors.hud.shadow};
    backdrop-filter: blur(3px);
  }
`;

export const Panel = styled.div`
  ${panel};

  display: grid;
  justify-items: center;
  gap: 8px;
  padding: clamp(14px, 4vh, 30px) clamp(14px, 4vw, 28px);
  border-top: 3px solid ${({ theme }) => theme.colors.status.danger};
  border-radius: ${({ theme }) => theme.radii.panel};
  text-align: center;
`;

export const ChanceBadge = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 5px 12px;
  border: 1px solid ${({ theme }) => theme.colors.hud.border};
  border-radius: ${({ theme }) => theme.radii.control};
  background: ${({ theme }) => theme.colors.hud.hover};
  font-variant-numeric: tabular-nums;
`;

export const Heart = styled.span`
  color: ${({ theme }) => theme.colors.status.danger};
  font-size: 1.25rem;
  line-height: 1;
`;

export const WaveLabel = styled.p`
  margin: 0;
  color: ${({ theme }) => theme.colors.hud.muted};
  font-size: 0.85rem;
`;

export const Heading = styled.h2`
  margin: 0;
  font-size: clamp(1.55rem, 4vw, 2.15rem);
  line-height: 1.1;
`;

export const Description = styled.p`
  margin: 0;
  color: ${({ theme }) => theme.colors.hud.muted};
  line-height: 1.4;
`;

export const RetryCount = styled.p`
  margin: 4px 0;
  font-size: 0.9rem;
  font-variant-numeric: tabular-nums;

  strong {
    margin-inline-start: 4px;
    color: ${({ theme }) => theme.colors.hud.start};
  }
`;

export const Actions = styled.div`
  display: flex;
  width: 100%;
  flex-wrap: wrap;
  gap: 8px;
`;

export const RestartButton = styled(Button)`
  ${focus};

  && {
    flex: 1 1 135px;
    min-height: 44px;
    padding: 8px 12px;
    border: 1px solid ${({ theme }) => theme.colors.hud.border};
    border-radius: ${({ theme }) => theme.radii.control};
    background: ${({ theme }) => theme.colors.hud.surface};
    color: ${({ theme }) => theme.colors.hud.text};
    font-weight: 700;
  }

  &&:hover:not(:disabled) {
    background: ${({ theme }) => theme.colors.hud.hover};
  }

  &&:disabled {
    opacity: 0.45;
    cursor: default;
  }
`;

export const RetryButton = styled(RestartButton)`
  && {
    border-color: ${({ theme }) => theme.colors.hud.startBorder};
    background: ${({ theme }) => theme.colors.hud.start};
    color: ${({ theme }) => theme.colors.hud.startText};
  }

  &&:hover:not(:disabled) {
    background: ${({ theme }) => theme.colors.hud.startHover};
  }
`;
