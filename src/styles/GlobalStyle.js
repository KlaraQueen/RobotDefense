import { createGlobalStyle } from "styled-components";

const GlobalStyle = createGlobalStyle`
  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }

  html,
  body,
  #root {
    min-height: 100%;
  }

  body {
    margin: 0;
    background: ${({ theme }) => theme.colors.ui.background};
    color: ${({ theme }) => theme.colors.ui.text};
    font-family: system-ui, sans-serif;
  }

  button,
  input,
  select,
  textarea {
    font: inherit;
  }
`;

export default GlobalStyle;
