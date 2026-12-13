import styled from "styled-components";
import { IconButton } from "../GameHud/styled";

export const Ring = styled.section`
  --action-size: clamp(60px, 11cqh, 84px);
  --ring-radius: calc(var(--action-size) + 10px);
  --ring-edge: calc(var(--ring-radius) + var(--action-size) / 2 + 8px);

  @media (max-width: 500px) {
    && {
      --action-size:clamp(42px,calc(var(--board-width) * .17 - 10px),62px);
      --ring-radius:calc(var(--action-size) + 10px);
    }
  }

  position: absolute;
  z-index: 4;
  inset-inline-start: ${({ $x }) =>
    `clamp(var(--ring-edge), ${$x}%, calc(100% - var(--ring-edge)))`};
  inset-block-start: ${({ $y }) =>
    `clamp(var(--ring-edge), ${$y}%, calc(100% - var(--ring-edge)))`};
  inline-size: 0;
  block-size: 0;

  @media (max-height: 420px) {
    --action-size: 52px;
    --ring-radius: 61px;
  }
`;

export const CloseButton = styled(IconButton)`
  position: absolute;
  z-index: 1;
  inset: 0 auto auto 0;
  inline-size: 40px;
  block-size: 40px;
  min-inline-size: 0;
  min-block-size: 0;
  padding: 0;
  border-color: ${({ theme }) => theme.colors.hud.edge};
  border-radius: ${({ theme }) => theme.radii.round};
  translate: -50% -50%;

  &&:hover:not(:disabled),
  &&:active:not(:disabled) {
    transform: none;
  }
`;
