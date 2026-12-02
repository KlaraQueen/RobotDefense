import styled from "styled-components";
import Button from "../../../components/Button";

const polishFlag = "linear-gradient(#fff 50%, #dc143c 50%)";

const britishFlag = `
  linear-gradient(90deg, transparent 42%, #c8102e 42% 58%, transparent 58%),
  linear-gradient(transparent 39%, #c8102e 39% 61%, transparent 61%),
  linear-gradient(90deg, transparent 36%, #fff 36% 64%, transparent 64%),
  linear-gradient(transparent 30%, #fff 30% 70%, transparent 70%),
  linear-gradient(34deg, transparent 45%, #c8102e 45% 51%, transparent 51%),
  linear-gradient(-34deg, transparent 49%, #c8102e 49% 55%, transparent 55%),
  linear-gradient(34deg, transparent 41%, #fff 41% 59%, transparent 59%),
  linear-gradient(-34deg, transparent 41%, #fff 41% 59%, transparent 59%),
  #012169
`;

export const FlagButton = styled(Button)`
  display: inline-grid;
  place-items: center;
  min-width: 44px;
  min-height: 44px;
  padding: 6px;
`;

export const Flag = styled.span`
  display: block;
  width: 26px;
  aspect-ratio: 3 / 2;
  border: 1px solid rgb(255 255 255 / 55%);
  border-radius: 3px;
  background: ${({ $language }) =>
    $language === "pl" ? polishFlag : britishFlag};
`;

export const TrialActions = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
`;
