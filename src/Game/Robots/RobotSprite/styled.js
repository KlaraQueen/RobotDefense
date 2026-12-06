import styled, { css } from "styled-components";

const centeredLayer = css`
  position: absolute;
  top: 50%;
  left: 50%;
  pointer-events: none;
  user-select: none;
`;

const rangeCircle = css`
  ${centeredLayer};

  box-sizing: border-box;
  width: var(--range-diameter);
  aspect-ratio: 1;
  transform: translate(-50%, -50%);
  border-radius: 50%;
  opacity: 0;
  transition: opacity 140ms ease;

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

function rangeAttributes({ $diameter }) {
  return {
    style: { "--range-diameter": $diameter },
  };
}

export const RangeGlow = styled.div.attrs(rangeAttributes)`
  ${rangeCircle};

  border: 2px solid ${({ theme }) => theme.colors.hud.focus};
  background: radial-gradient(
    circle,
    transparent 55%,
    ${({ theme }) => theme.colors.hud.highlight}
  );
  box-shadow: 0 0 0 1px ${({ theme }) => theme.colors.hud.shadow};

  button[aria-pressed="true"] > &,
  button:focus-visible > & {
    opacity: 0.9;
  }
`;

export const RangePreview = styled.div.attrs(rangeAttributes)`
  ${rangeCircle};

  border: 1px dashed ${({ theme }) => theme.colors.hud.focus};

  section:has([data-range-upgrade]:focus-visible)
    button[aria-pressed="true"]
    > & {
    opacity: 0.65;
  }

  @media (hover: hover) {
    section:has([data-range-upgrade]:hover) button[aria-pressed="true"] > & {
      opacity: 0.65;
    }
  }
`;

export const RobotBase = styled.div`
  ${centeredLayer};

  box-sizing: border-box;
  width: 96%;
  aspect-ratio: 1.4;
  transform: translate(-50%, -50%);
  border: 1px solid ${({ theme }) => theme.colors.hud.startBorder};
  border-radius: ${({ theme }) => theme.radii.round};

  background: linear-gradient(
    145deg,
    ${({ theme }) => theme.colors.hud.edge} 4%,
    ${({ theme }) => theme.colors.hud.startBorder} 26%,
    ${({ theme }) => theme.colors.status.coins} 43%,
    ${({ theme }) => theme.colors.hud.edge} 61%,
    ${({ theme }) => theme.colors.hud.startHover} 80%,
    ${({ theme }) => theme.colors.hud.edge} 100%
  );

  box-shadow:
    inset 0 1px 2px ${({ theme }) => theme.colors.hud.startBorder},
    inset 0 -2px 3px ${({ theme }) => theme.colors.hud.startText},
    0 2px 0 ${({ theme }) => theme.colors.hud.startText},
    0 4px 7px ${({ theme }) => theme.colors.hud.depth};

  &::before {
    content: "";
    position: absolute;
    inset: 12%;
    border: 1px solid ${({ theme }) => theme.colors.hud.edge};
    border-radius: inherit;
    background: radial-gradient(
      ellipse at 35% 20%,
      ${({ theme }) => theme.colors.hud.buttonTop},
      ${({ theme }) => theme.colors.hud.menuBottom} 75%
    );
    box-shadow: inset 0 2px 4px ${({ theme }) => theme.colors.hud.depth};
  }

  &::after {
    content: "";
    position: absolute;
    inset: 3%;
    border: 1px solid transparent;
    border-top-color: ${({ theme }) => theme.colors.hud.edge};
    border-bottom-color: ${({ theme }) => theme.colors.hud.start};
    border-radius: inherit;
  }
`;

export const SpriteImage = styled.img.attrs(
  ({ $angle, $size, $pivotX, $pivotY }) => ({
    style: {
      "--sprite-angle": `${Number.isFinite($angle) ? $angle : 0}deg`,
      "--sprite-size": $size,
      "--sprite-pivot-x": $pivotX,
      "--sprite-pivot-y": $pivotY,
    },
  }),
)`
  ${centeredLayer};

  display: block;
  width: var(--sprite-size, 100%);
  max-width: 175%;
  height: auto;
  transform-origin: 0 0;
  transform: rotate(var(--sprite-angle, 0deg))
    translate(
      calc(-1 * var(--sprite-pivot-x, 50%)),
      calc(-1 * var(--sprite-pivot-y, 50%))
    );

  button[data-spot-index] > & {
    max-width: 100%;
  }

  filter: drop-shadow(0 1px 1px ${({ theme }) => theme.colors.hud.depth})
    drop-shadow(0 2px 3px ${({ theme }) => theme.colors.hud.shadow});
`;
