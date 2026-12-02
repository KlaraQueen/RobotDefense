import styled from "styled-components";

const Button = styled.button.attrs(({ type }) => ({
  type: type ?? "button",
}))`
  padding: 0;
  color: inherit;
  font: inherit;
  cursor: pointer;
  touch-action: manipulation;

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.ui.focus};
    outline-offset: 3px;
  }

  &:disabled {
    cursor: default;
    opacity: 0.6;
  }
`;

export default Button;
