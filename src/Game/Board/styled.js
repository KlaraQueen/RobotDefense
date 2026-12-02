import styled from "styled-components";
import Button from "../../components/Button";

const portraitPhone =
  "(orientation: portrait) and (max-width: 760px) and (pointer: coarse)";

export const Island = styled.section`
  --top-bar-height: 56px;

  position: relative;
  box-sizing: border-box;
  inline-size: min(
    100cqw,
    calc((100cqh - var(--top-bar-height)) * 16 / 9),
    1440px
  );
  aspect-ratio: 16 / 9;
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

export const BoardImage = styled.img`
  position: absolute;
  inset: 0;
  display: block;
  width: 100%;
  height: 100%;
  object-fit: fill;
  border-radius: inherit;
  pointer-events: none;
  user-select: none;
`;

export const BuildSpot = styled(Button)`
  position: absolute;
  left: ${({ $x }) => $x}%;
  top: ${({ $y }) => $y}%;
  width: max(28px, 6%);
  aspect-ratio: 1;
  transform: translate(-50%, -50%);
  border: 0;
  border-radius: ${({ theme }) => theme.radii.round};
  background: transparent;

  @media (hover: hover) {
    &:hover {
      box-shadow: inset 0 0 0 2px ${({ theme }) => theme.colors.ui.focus};
    }
  }

  &[aria-pressed="true"] {
    box-shadow: inset 0 0 0 3px ${({ theme }) => theme.colors.ui.accent};
  }
`;

export const RotateNotice = styled.p`
  display: none;
  margin: 0;
  padding: 16px;
  text-align: center;
  font-weight: 700;

  @media ${portraitPhone} {
    display: block;
  }
`;
