import styled from "styled-components";

const Projectile = styled.div.attrs(({ $x, $y, $angle }) => {
  const angle = Number.isFinite($angle) ? $angle : 0;

  return {
    style: {
      left: Number.isFinite($x) ? `${$x}%` : undefined,
      top: Number.isFinite($y) ? `${$y}%` : undefined,
      transform: `translate(-50%, -50%) rotate(${angle}deg)`,
    },
  };
})`
  position: absolute;
  z-index: 2;
  box-sizing: border-box;
  width: clamp(12px, 1.8%, 24px);
  aspect-ratio: 2;
  pointer-events: none;
`;

export const SpringCoil = styled(Projectile)`
  border-radius: 30%;
  background: repeating-linear-gradient(
    115deg,
    ${({ theme }) => theme.colors.hud.startBorder} 0 2px,
    ${({ theme }) => theme.colors.status.coins} 2px 3px,
    transparent 3px 5px
  );
  filter: drop-shadow(0 1px 2px ${({ theme }) => theme.colors.hud.depth});
`;

export const FoamShot = styled(Projectile)`
  width: clamp(9px, 1.25%, 16px);
  aspect-ratio: 1;
  border-radius: 50%;
  background: radial-gradient(
    circle at 35% 30%,
    ${({ theme }) => theme.colors.ui.text},
    ${({ theme }) => theme.colors.balloons.teal} 48%,
    ${({ theme }) => theme.colors.hud.buttonBottom} 100%
  );
  box-shadow: 0 0 5px ${({ theme }) => theme.colors.balloons.teal};
`;

export const ThornShot = styled(Projectile)`
  background: linear-gradient(
    90deg,
    ${({ theme }) => theme.colors.status.success},
    ${({ theme }) => theme.colors.balloons.lime}
  );
  clip-path: polygon(0 24%, 100% 50%, 0 76%, 23% 50%);
`;

export const FrostShot = styled(Projectile)`
  background: linear-gradient(
    145deg,
    ${({ theme }) => theme.colors.ui.text},
    ${({ theme }) => theme.colors.balloons.blue} 85%
  );
  clip-path: polygon(0 50%, 33% 0, 100% 50%, 33% 100%);
`;

export const GongShot = styled(Projectile)`
  width: clamp(11px, 1.6%, 21px);
  aspect-ratio: 1;
  border: 2px solid ${({ theme }) => theme.colors.status.coins};
  border-radius: 50%;
  box-shadow:
    inset 0 0 4px ${({ theme }) => theme.colors.hud.startBorder},
    0 0 6px ${({ theme }) => theme.colors.status.coins};
`;

export const StormShot = styled(Projectile)`
  width: clamp(14px, 2.2%, 28px);
  background: linear-gradient(
    90deg,
    ${({ theme }) => theme.colors.balloons.violet},
    ${({ theme }) => theme.colors.ui.text}
  );
  clip-path: polygon(
    0 20%,
    61% 20%,
    51% 47%,
    100% 47%,
    37% 100%,
    47% 65%,
    0 65%
  );
`;
