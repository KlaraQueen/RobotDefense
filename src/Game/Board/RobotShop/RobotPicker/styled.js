import styled from "styled-components";
import { panel } from "../../GameHud/styled";
import { RestartButton, RetryButton } from "../../GameOver/styled";

export const RobotImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: contain;
  pointer-events: none;
  filter: ${({ $locked }) => ($locked ? "grayscale(1)" : "none")};
`;

export const PurchaseCard = styled.section`
  ${panel};

  position: absolute;
  inset-block-end: 22px;
  inset-inline-start: 0;
  display: grid;
  width: max-content;
  max-width: min(185px, 60vw);
  gap: 5px;
  padding: 6px;
  border-color: ${({ theme }) => theme.colors.hud.edge};
  transform: translateX(-50%);
`;

export const PurchaseName = styled.strong`
  padding-inline: 3px;
  font-size: 0.85rem;
`;

export const PurchaseActions = styled.section`
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: 4px;
`;

export const BuyButton = styled(RetryButton)`
  && {
    min-height: 36px;
    padding: 4px 6px;
    font-size: 0.72rem;
  }
`;

export const CancelButton = styled(RestartButton)`
  && {
    min-height: 36px;
    padding: 4px 6px;
    font-size: 0.72rem;
  }
`;
