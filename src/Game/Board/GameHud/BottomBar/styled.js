import styled from "styled-components";
import Button from "../../../../components/Button";
import { focus, panel } from "../styled";

export const Actions = styled.div`
  position: absolute;
  z-index: 5;
  right: clamp(6px, 1.4%, 16px);
  bottom: clamp(6px, 1.4%, 16px);
  display: flex;
  align-items: stretch;
  gap: 6px;
`;

export const ChancesPanel = styled.div`
  ${panel};

  display: grid;
  align-content: center;
  padding: 4px 9px;
  text-align: center;
`;

export const StartButton = styled(Button)`
  ${focus};

  && {
    min-height: 44px;
    padding: 6px clamp(10px, 2vw, 24px);
    border: 1px solid ${({ theme }) => theme.colors.hud.startBorder};
    border-radius: ${({ theme }) => theme.radii.control};
    background: ${({ theme }) => theme.colors.hud.start};
    color: ${({ theme }) => theme.colors.hud.startText};
    font-size: clamp(0.78rem, 1.4vw, 1rem);
    font-weight: 800;
  }

  &&:hover:not(:disabled) {
    background: ${({ theme }) => theme.colors.hud.startHover};
  }

  &&:disabled {
    opacity: 0.75;
    cursor: default;
  }
`;
