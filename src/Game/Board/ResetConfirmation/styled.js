import styled from "styled-components";
import { IconButton } from "../GameHud/styled";
import { RetryButton } from "../GameOver/styled";

export const Heading = styled.h2`
  margin: 0;
  color: ${({ theme }) => theme.colors.hud.text};
  font-size: clamp(1.05rem, 2.4vw, 1.45rem);
  line-height: 1.25;
  text-align: center;
`;

export const Actions = styled.div`
  display: grid;
  width: 100%;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
  margin-top: 8px;
`;

export const ConfirmButton = styled(RetryButton)``;

export const CancelButton = styled(IconButton)`
  width: 100%;
`;
