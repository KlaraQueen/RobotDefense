import styled from "styled-components";
import { IconButton } from "../../styled";

export const FlagButton = styled(IconButton)`
  justify-self: start;
`;

const Flag = styled.svg`
  display: block;
  width: 28px;
  height: 19px;
  overflow: hidden;
  border: 1px solid ${({ theme }) => theme.colors.hud.border};
  border-radius: 3px;
`;

export const PolishFlag = styled(Flag)`
  path:first-child {
    fill: ${({ theme }) => theme.colors.flags.white};
  }

  path:last-child {
    fill: ${({ theme }) => theme.colors.flags.polishRed};
  }
`;

export const BritishFlag = styled(Flag)`
  path:first-child {
    fill: ${({ theme }) => theme.colors.flags.britishBlue};
  }

  path:nth-child(n + 2) {
    fill: none;
  }

  path:nth-child(2),
  path:nth-child(4) {
    stroke: ${({ theme }) => theme.colors.flags.white};
  }

  path:nth-child(3),
  path:nth-child(5) {
    stroke: ${({ theme }) => theme.colors.flags.britishRed};
  }

  path:nth-child(2) {
    stroke-width: 5;
  }

  path:nth-child(3) {
    stroke-width: 2;
  }

  path:nth-child(4) {
    stroke-width: 7;
  }

  path:nth-child(5) {
    stroke-width: 4;
  }
`;
