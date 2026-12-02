import styled, { css } from "styled-components";

export const panel = css`
  box-sizing: border-box;
  border: 1px solid ${({ theme }) => theme.colors.hud.border};
  border-radius: ${({ theme }) => theme.radii.control};
  background: linear-gradient(
    180deg,
    ${({ theme }) => theme.colors.hud.barTop},
    ${({ theme }) => theme.colors.hud.barBottom}
  );
  color: ${({ theme }) => theme.colors.hud.text};
  box-shadow:
    inset 0 1px 0 ${({ theme }) => theme.colors.hud.highlight},
    0 5px 14px ${({ theme }) => theme.colors.hud.shadow};
`;

export const focus = css`
  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.hud.focus};
    outline-offset: 3px;
  }
`;

export const Stat = styled.div`
  display: grid;
  align-content: center;
  gap: 3px;
`;

export const StatLabel = styled.span`
  color: ${({ theme }) => theme.colors.hud.muted};
  font-size: clamp(0.65rem, 1.15vw, 0.8rem);
  font-weight: 600;
  line-height: 1.15;
`;

export const StatValue = styled.strong`
  color: ${({ theme }) => theme.colors.hud.text};
  font-size: clamp(0.95rem, 1.7vw, 1.25rem);
  font-variant-numeric: tabular-nums;
  line-height: 1.15;
  text-shadow: 0 2px 3px ${({ theme }) => theme.colors.hud.depth};
  white-space: nowrap;
`;

export const Heart = styled.span`
  color: ${({ theme }) => theme.colors.status.danger};
`;

export const IconButton = styled.button`
  ${focus};

  display: grid;
  box-sizing: border-box;
  min-width: 44px;
  min-height: 44px;
  place-items: center;
  padding: 4px 8px;
  border: 1px solid ${({ theme }) => theme.colors.hud.border};
  border-radius: ${({ theme }) => theme.radii.control};
  background: linear-gradient(
    180deg,
    ${({ theme }) => theme.colors.hud.buttonTop},
    ${({ theme }) => theme.colors.hud.buttonBottom}
  );
  color: ${({ theme }) => theme.colors.hud.text};
  box-shadow:
    inset 0 1px 0 ${({ theme }) => theme.colors.hud.highlight},
    0 3px 5px ${({ theme }) => theme.colors.hud.depth};
  font: inherit;
  font-weight: 800;
  font-variant-numeric: tabular-nums;
  line-height: 1;
  cursor: pointer;
  transition:
    transform 150ms ease,
    border-color 150ms ease,
    box-shadow 150ms ease;

  @media (hover: hover) {
    &:hover:not(:disabled) {
      transform: translateY(-2px);
      border-color: ${({ theme }) => theme.colors.hud.edge};
      box-shadow:
        inset 0 1px 0 ${({ theme }) => theme.colors.hud.highlight},
        0 5px 8px ${({ theme }) => theme.colors.hud.depth};
    }
  }

  &:active:not(:disabled) {
    transform: translateY(1px);
    box-shadow: inset 0 2px 4px ${({ theme }) => theme.colors.hud.depth};
  }

  &:disabled {
    opacity: 0.5;
    cursor: default;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;
