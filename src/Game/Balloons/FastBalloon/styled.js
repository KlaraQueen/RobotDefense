import styled from "styled-components";
import { Balloon } from "../styled";

export const FastBalloon = styled(Balloon)`
  width: clamp(13px, 2.2%, 31px);
  aspect-ratio: 0.72;

  background:
    linear-gradient(
      155deg,
      transparent 42%,
      ${({ theme }) => theme.colors.hud.highlight} 43% 51%,
      transparent 52%
    ),
    radial-gradient(
      ellipse at 32% 24%,
      ${({ theme }) => theme.colors.ui.text} 0%,
      ${({ theme }) => theme.colors.status.info} 13%,
      ${({ theme }) => theme.colors.balloons.blue} 46%,
      ${({ theme }) => theme.colors.hud.buttonBottom} 100%
    );

  box-shadow:
    inset -2px -3px 4px ${({ theme }) => theme.colors.hud.shadow},
    1px 3px 4px ${({ theme }) => theme.colors.hud.depth};

  &::after {
    background: ${({ theme }) => theme.colors.balloons.blue};
  }
`;
