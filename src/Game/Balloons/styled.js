import styled, { keyframes } from "styled-components";

const balloonBackground = `radial-gradient(
  ellipse at 32% 24%,
  #fff5eb 0%,
  #ff8e74 15%,
  #ed4634 47%,
  #a91c30 100%
)`;

export const Balloon = styled.div.attrs(({ $x, $y, style }) => ({
  style: {
    left: Number.isFinite($x) ? `${$x}%` : undefined,
    top: Number.isFinite($y) ? `${$y}%` : undefined,
    ...style,
  },
}))`
  position: absolute;
  width: clamp(14px, 2.5%, 34px);
  aspect-ratio: 0.84;
  transform: translate(-50%, -68%);
  border-radius: 50% 50% 46% 46%;
  background: ${balloonBackground};
  box-shadow:
    inset -2px -3px 4px rgb(75 9 25 / 40%),
    1px 3px 4px rgb(23 24 15 / 40%);
  pointer-events: none;

  &::after {
    content: "";
    position: absolute;
    top: 96%;
    left: 50%;
    width: 18%;
    height: 12%;
    transform: translateX(-50%);
    border-radius: 25% 25% 40% 40%;
    background: #a91c30;
  }
`;

const snap = keyframes`
  0% {
    opacity: 1;
    transform: scale(1);
  }

  55% {
    opacity: 1;
    transform: scale(1.3, 0.85);
  }

  100% {
    opacity: 0;
    transform: scale(1.5, 0.7);
  }
`;

const scatter = keyframes`
  0% {
    opacity: 0;
    transform: translate(-50%, -50%) scale(0.3);
  }

  18% {
    opacity: 1;
  }

  100% {
    opacity: 0;
    transform: translate(-50%, -50%) scale(1.6);
  }
`;

export const BalloonBurst = styled(Balloon)`
  z-index: 3;
  background: none;
  box-shadow: none;

  &::before {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: inherit;
    background: ${balloonBackground};
    animation: ${snap} 75ms ease-out both;
  }

  &::after {
    top: 50%;
    left: 50%;
    width: 100%;
    height: 100%;
    border-radius: 0;
    background:
      radial-gradient(ellipse at 16% 26%, #ff8e74 0 7%, transparent 8%),
      radial-gradient(ellipse at 68% 12%, #ed4634 0 8%, transparent 9%),
      radial-gradient(ellipse at 90% 44%, #ffb59d 0 6%, transparent 7%),
      radial-gradient(ellipse at 76% 82%, #ed4634 0 8%, transparent 9%),
      radial-gradient(ellipse at 36% 87%, #ff8e74 0 7%, transparent 8%),
      radial-gradient(ellipse at 9% 62%, #ed4634 0 6%, transparent 7%);
    animation: ${scatter} 180ms ease-out 60ms both;
  }

  @media (prefers-reduced-motion: reduce) {
    display: none;
  }
`;
