import styled from "styled-components";
import { Balloon } from "../styled";

const layerSizes = [1, 1.18, 1.36, 1.55, 1.75];

function getBalloonSize(layers) {
  if (layers <= layerSizes.length) {
    return layerSizes[Math.max(0, layers - 1)];
  }

  return Math.min(2.2, 1.75 + (layers - 5) * 0.09);
}

export const ArmoredShell = styled(Balloon).attrs(
  ({ theme, $color, $layers = 1, $vip }) => {
    const size = getBalloonSize($layers);

    return {
      style: {
        "--balloon-size": `clamp(${14 * size}px, ${2.5 * size}%, ${34 * size}px)`,
        "--balloon-color": $vip
          ? theme.colors.status.coins
          : theme.colors.balloons[$color],
        "--balloon-rim": $vip
          ? theme.colors.hud.startBorder
          : theme.colors.hud.highlight,
      },
    };
  },
)`
  --balloon-edge: color-mix(
    in srgb,
    var(--balloon-color) 66%,
    ${({ theme }) => theme.colors.hud.menuBottom}
  );

  z-index: 1;
  width: var(--balloon-size);
  aspect-ratio: 0.84;
  border: 0;
  background:
    radial-gradient(
      ellipse at 30% 23%,
      ${({ theme }) => theme.colors.ui.text} 0%,
      transparent 26%
    ),
    radial-gradient(
      ellipse at 38% 30%,
      var(--balloon-color) 45%,
      var(--balloon-edge) 100%
    );
  box-shadow:
    inset 0 0 0 1px var(--balloon-rim),
    inset -2px -3px 4px ${({ theme }) => theme.colors.hud.shadow},
    0 2px 4px ${({ theme }) => theme.colors.hud.depth};
  transition: width 100ms ease-out;

  &::after {
    background: var(--balloon-edge);
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

export const VipLabel = styled.span`
  position: absolute;
  inset: auto auto 18% 50%;
  padding: 1px 3px;
  transform: translateX(-50%);
  border-radius: ${({ theme }) => theme.radii.control};
  background: ${({ theme }) => theme.colors.hud.menuBottom};
  color: ${({ theme }) => theme.colors.hud.startBorder};
  font-size: clamp(0.5rem, 1.35vh, 0.72rem);
  font-weight: 900;
  line-height: 1.15;
  white-space: nowrap;
`;
