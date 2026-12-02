import styled, { css, keyframes } from "styled-components";
import { focus, panel } from "../styled";

const reveal = keyframes`
  from {
    opacity: 0;
    transform: translateY(8px) scale(0.98);
  }

  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
`;

export const Dialog = styled.dialog`
  box-sizing: border-box;
  width: min(340px, calc(100% - 24px));
  max-height: calc(100% - 24px);
  margin: auto;
  padding: 0;
  overflow: auto;
  border: 0;
  border-radius: ${({ theme }) => theme.radii.panel};
  background: transparent;
  box-shadow: 0 14px 34px ${({ theme }) => theme.colors.hud.depth};

  &::backdrop {
    background: ${({ theme }) => theme.colors.hud.backdrop};
    backdrop-filter: blur(4px);
  }
`;

export const Panel = styled.div`
  ${panel};

  display: grid;
  gap: 6px;
  padding: clamp(10px, 2.5vh, 18px);
  border-color: ${({ theme }) => theme.colors.hud.edge};
  border-radius: ${({ theme }) => theme.radii.panel};
  background: linear-gradient(
    160deg,
    ${({ theme }) => theme.colors.hud.menuTop},
    ${({ theme }) => theme.colors.hud.menuBottom} 65%
  );
  box-shadow: inset 0 1px 0 ${({ theme }) => theme.colors.hud.highlight};

  ${Dialog}[open] & {
    animation: ${reveal} 180ms ease-out both;
  }

  @media (prefers-reduced-motion: reduce) {
    ${Dialog}[open] & {
      animation: none;
    }
  }
`;

export const Header = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding-bottom: 8px;
  border-bottom: 1px solid ${({ theme }) => theme.colors.hud.statDivider};
`;

export const Heading = styled.h2`
  margin: 0;
  color: ${({ theme }) => theme.colors.hud.text};
  font-size: clamp(1.1rem, 2.4vw, 1.45rem);
  line-height: 1.15;
  text-shadow: 0 2px 3px ${({ theme }) => theme.colors.hud.depth};
`;

const menuItem = css`
  ${focus};

  display: flex;
  box-sizing: border-box;
  min-height: 40px;
  align-items: center;
  padding: 6px 11px;
  border: 1px solid ${({ theme }) => theme.colors.hud.statDivider};
  border-radius: ${({ theme }) => theme.radii.control};
  background: linear-gradient(
    180deg,
    ${({ theme }) => theme.colors.hud.buttonTop},
    ${({ theme }) => theme.colors.hud.buttonBottom}
  );
  color: ${({ theme }) => theme.colors.hud.text};
  box-shadow: inset 0 1px 0 ${({ theme }) => theme.colors.hud.highlight};
  font: inherit;
  font-weight: 650;
  text-align: left;
  text-decoration: none;
  cursor: pointer;
  transition:
    border-color 150ms ease,
    box-shadow 150ms ease;

  @media (hover: hover) {
    &:hover:not(:disabled) {
      border-color: ${({ theme }) => theme.colors.hud.edge};
      box-shadow: 0 3px 6px ${({ theme }) => theme.colors.hud.shadow};
    }
  }

  &:active:not(:disabled) {
    box-shadow: inset 0 2px 5px ${({ theme }) => theme.colors.hud.depth};
  }

  &:disabled {
    opacity: 0.5;
    cursor: default;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

export const MenuLink = styled.a`
  ${menuItem};
`;

export const MenuButton = styled.button`
  ${menuItem};
`;
