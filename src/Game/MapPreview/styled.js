import styled from "styled-components";

export const Toolbar = styled.div`
  position: fixed;
  z-index: 9999;
  left: 50%;
  transform: translateX(-50%);
  top: ${p => p.$bottom ? "auto" : "4px"};
  bottom: ${p => p.$bottom ? "4px" : "auto"};
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  width: max-content;
  max-width: 96vw;
  background: #102b37f5;
  color: white;
  border: 1px solid #61d9c3;
  border-radius: 12px;
  padding: 5px 9px;
  gap: 8px;
  font: 600 13px system-ui;
  strong, a { color: #7ef6dc; }
  button, select { font: inherit; background: #ffcd70; color: #132d37; border: 0; padding: 6px; border-radius: 6px; cursor: pointer; }
  button:disabled { opacity: .55; }
`;
