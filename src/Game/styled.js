import styled from "styled-components";

export const GameScreen = styled.main`
  display: grid;
  grid-template-rows: auto minmax(0, 1fr);
  gap: clamp(6px, 1.5vh, 14px);
  height: 100vh;
  height: 100dvh;
  padding: max(8px, env(safe-area-inset-top))
    max(8px, env(safe-area-inset-right)) max(8px, env(safe-area-inset-bottom))
    max(8px, env(safe-area-inset-left));
  overflow: hidden;
  background: ${({ theme }) => theme.colors.ui.background};
  color: ${({ theme }) => theme.colors.ui.text};
`;

export const GameTitle = styled.h1`
  margin: 0;
  font-size: clamp(1.15rem, 4vw, 2rem);
  line-height: 1.15;
  text-align: center;
`;

export const BoardArea = styled.div`
  display: grid;
  min-width: 0;
  min-height: 0;
  place-items: center;
  container-type: size;
`;
