import styled from "styled-components";

const portraitPhone =
  "(orientation: portrait) and (max-width: 760px) and (pointer: coarse)";

export const Island = styled.section.attrs({
  style: {
    position: "relative",
    boxSizing: "border-box",
    aspectRatio: "16 / 9",
    width: "var(--board-width, min(100vw, calc(100vh * 16 / 9)))",
  },
})`
  --top-bar-height: 56px;
  --board-width: min(
    100vw,
    calc(max(0px, 100vh - var(--top-bar-height)) * 16 / 9),
    1440px
  );

  height: calc(var(--board-width) * 9 / 16);
  margin-block-start: var(--top-bar-height);
  overflow: visible;
  border-radius: 0 0 ${({ theme }) => theme.radii.board}
    ${({ theme }) => theme.radii.board};
  background: ${({ theme }) => theme.colors.board.grass};
  box-shadow: 0 14px 40px ${({ theme }) => theme.colors.ui.shadow};

  @media ${portraitPhone} {
    display: none;
  }
`;

export const BoardImage = styled.img.attrs({
  style: {
    position: "absolute",
    inset: 0,
    display: "block",
    width: "100%",
    height: "100%",
    objectFit: "fill",
    pointerEvents: "none",
    userSelect: "none",
  },
})`
  border-radius: inherit;
`;

export const BuildSpot = styled.button.attrs(({ $x, $y }) => ({
  style: {
    position: "absolute",
    left: `${$x}%`,
    top: `${$y}%`,
    display: "block",
    boxSizing: "border-box",
    width: "max(28px, 6%)",
    height: "auto",
    aspectRatio: "1",
    margin: 0,
    padding: 0,
    border: 0,
    background: "transparent",
    transform: "translate(-50%, -50%)",
  },
}))`
  appearance: none;
  border-radius: ${({ theme }) => theme.radii.round};
  cursor: pointer;

  &:disabled {
    cursor: default;
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.ui.focus};
    outline-offset: 2px;
  }

  @media (hover: hover) {
    &:hover:not(:disabled) {
      box-shadow: inset 0 0 0 2px ${({ theme }) => theme.colors.ui.focus};
    }
  }

  &[aria-pressed="true"] {
    box-shadow: inset 0 0 0 3px ${({ theme }) => theme.colors.ui.accent};
  }
`;

export const RotateNotice = styled.p.attrs({ role: "status" })`
  display: none;
  margin: 0;
  padding: 16px;
  text-align: center;
  font-weight: 700;

  @media ${portraitPhone} {
    display: block;
  }
`;
