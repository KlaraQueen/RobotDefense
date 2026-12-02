import styled from "styled-components";
import { IconButton } from "../../GameHud/styled";

const slotPositions = [
  [0, -1],
  [0.866, -0.5],
  [0.866, 0.5],
  [0, 1],
  [-0.866, 0.5],
  [-0.866, -0.5],
];

export const RadialButton = styled(IconButton)`
  position: absolute;
  left: ${({ $slot }) =>
    `calc(var(--ring-radius) * ${slotPositions[$slot][0]})`};
  top: ${({ $slot }) =>
    `calc(var(--ring-radius) * ${slotPositions[$slot][1]})`};
  translate: -50% -50%;
  inline-size: var(--action-size);
  block-size: var(--action-size);
  min-inline-size: 0;
  min-block-size: 0;
  grid-template-rows: ${({ $labeled }) =>
    $labeled ? "auto auto auto" : "minmax(0, 1fr)"};
  align-content: ${({ $labeled }) => ($labeled ? "center" : "stretch")};
  gap: 2px;
  padding: 4px;
  border: 1px solid ${({ theme }) => theme.colors.hud.edge};
  border-radius: ${({ theme }) => theme.radii.round};
  background: radial-gradient(
    ellipse at 35% 20%,
    ${({ theme }) => theme.colors.hud.buttonTop},
    ${({ theme }) => theme.colors.hud.buttonBottom} 65%,
    ${({ theme }) => theme.colors.hud.menuBottom}
  );
  box-shadow:
    inset 0 1px 2px ${({ theme }) => theme.colors.hud.highlight},
    inset 0 -3px 6px ${({ theme }) => theme.colors.hud.shadow},
    0 4px 0 ${({ theme }) => theme.colors.hud.shadow},
    0 7px 12px ${({ theme }) => theme.colors.hud.depth};
  transition:
    scale 120ms ease,
    border-color 120ms ease;

  &&:hover:not(:disabled),
  &&:active:not(:disabled) {
    transform: none;
  }

  &&:focus-visible:not(:disabled):not([aria-disabled="true"]) {
    border-color: ${({ theme }) => theme.colors.hud.startBorder};
  }

  @media (hover: hover) {
    &&:hover:not(:disabled):not([aria-disabled="true"]) {
      border-color: ${({ theme }) => theme.colors.hud.startBorder};
    }
  }

  &&:active:not(:disabled):not([aria-disabled="true"]) {
    scale: 1.06;
  }

  &:disabled,
  &[aria-disabled="true"] {
    opacity: 0.72;
    cursor: default;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

export const ActionSymbol = styled.span`
  color: ${({ theme, $sell }) =>
    $sell ? theme.colors.hud.focus : theme.colors.hud.start};
  font-size: clamp(0.75rem, 2cqh, 1.15rem);
  line-height: 1;
  text-shadow: 0 2px 3px ${({ theme }) => theme.colors.hud.depth};
`;

export const ActionLabel = styled.span`
  color: ${({ theme }) => theme.colors.hud.text};
  font-size: clamp(0.6rem, 1.55cqh, 0.78rem);
  font-weight: 800;
  line-height: 1.05;
  white-space: nowrap;
`;

export const ActionPrice = styled.small`
  color: ${({ theme }) => theme.colors.status.coins};
  font-size: clamp(0.62rem, 1.6cqh, 0.8rem);
  font-weight: 800;
  font-variant-numeric: tabular-nums;
  line-height: 1;
`;

export const ButtonBadge = styled.small`
  position: absolute;
  inset: auto auto -4px 50%;
  min-inline-size: 16px;
  padding: 2px 4px;
  border: 1px solid ${({ theme }) => theme.colors.hud.edge};
  border-radius: ${({ theme }) => theme.radii.control};
  background: ${({ theme }) => theme.colors.hud.surface};
  color: ${({ theme }) => theme.colors.status.coins};
  box-shadow: 0 2px 5px ${({ theme }) => theme.colors.hud.depth};
  font-size: 0.65rem;
  font-variant-numeric: tabular-nums;
  transform: translateX(-50%);
`;
