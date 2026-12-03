import styled from "styled-components";
import { sidePanelLayout } from "../../../../NativeLayout/layout";

export const CompactItems = styled.section`
  display: grid;
  gap: 6px;

  @media ${sidePanelLayout} {
    display: none;
  }
`;

export const CompactStats = styled.section`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
  padding: 8px;
  border: 1px solid ${({ theme }) => theme.colors.hud.statDivider};
  border-radius: ${({ theme }) => theme.radii.control};
  text-align: center;
`;

export const AdStatus = styled.output`
  color: ${({ theme }) => theme.colors.hud.muted};
  font-size: 0.8rem;
`;
