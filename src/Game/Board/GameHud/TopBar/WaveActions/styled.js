import styled from "styled-components";
import { IconButton } from "../../styled";

const sidePanelLayout =
  "(min-width: 640px) and (min-height: 280px) and (min-aspect-ratio: 16/10)";

export const WaveActionButton = styled(IconButton)`
  display: inline-flex;
  justify-content: center;
  align-items: center;
  gap: 5px;

  @media ${sidePanelLayout} {
    order: 1;
    grid-column: 1 / -1;
    width: 100%;
    font-size: clamp(0.7rem, 1.3cqw, 0.9rem);
  }
`;

export const ActionIcon = styled.span`
  flex: 0 0 auto;
  font-size: 1.1rem;
  line-height: 1;
`;

export const ActionLabel = styled.span`
  display: none;

  @media ${sidePanelLayout} {
    display: inline;
    line-height: 1.2;
    text-align: center;
  }
`;
