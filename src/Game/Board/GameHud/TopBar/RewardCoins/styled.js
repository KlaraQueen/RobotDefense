import styled from "styled-components";
import { IconButton } from "../../styled";

export const RewardButton = styled(IconButton)`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  min-inline-size: 64px;

  &&[aria-disabled="true"] {
    opacity: 0.55;
    cursor: default;
    transform: none;
  }
`;

export const AdIcon = styled.span`
  display: grid;
  inline-size: 17px;
  block-size: 14px;
  place-items: center;
  border: 1px solid currentColor;
  border-radius: 4px;
  color: ${({ theme }) => theme.colors.status.coins};
  font-size: 0.55rem;
  line-height: 1;
`;

export const RewardValue = styled.span`
  min-inline-size: 3ch;
  color: ${({ theme }) => theme.colors.status.coins};
  font-variant-numeric: tabular-nums;
  text-align: center;
`;
