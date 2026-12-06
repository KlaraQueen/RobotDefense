import styled from "styled-components";
import Button from "../../components/Button";
import "./board.css";

const portraitPhone =
  "(orientation: portrait) and (max-width: 760px) and (pointer: coarse)";

export const Island = styled.section.attrs({
  className: "robot-defense-island",
})`
  border-radius: 0 0 ${({ theme }) => theme.radii.board}
    ${({ theme }) => theme.radii.board};
  background: ${({ theme }) => theme.colors.board.grass};
  box-shadow: 0 14px 40px ${({ theme }) => theme.colors.ui.shadow};

  @media ${portraitPhone} {
    display: none;
  }
`;

export const BoardImage = styled.img.attrs({
  className: "robot-defense-board-image",
})``;

export const BuildSpot = styled(Button).attrs(({ $x, $y }) => ({
  className: "robot-defense-build-spot",
  style: {
    "--spot-x": `${$x}%`,
    "--spot-y": `${$y}%`,
  },
}))`
  border-radius: ${({ theme }) => theme.radii.round};

  @media (hover: hover) {
    &:hover {
      box-shadow: inset 0 0 0 2px ${({ theme }) => theme.colors.ui.focus};
    }
  }

  &[aria-pressed="true"] {
    box-shadow: inset 0 0 0 3px ${({ theme }) => theme.colors.ui.accent};
  }
`;

export const RotateNotice = styled.p.attrs({
  className: "robot-defense-rotate-notice",
})`
  margin: 0;
  padding: 16px;
  text-align: center;
  font-weight: 700;

  @media ${portraitPhone} {
    display: block;
  }
`;
