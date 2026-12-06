import styled from "styled-components";
import { Island, RotateNotice } from "../Board/styled";
import {
  Actions as StartActions,
  ChancesPanel,
  StartButton,
} from "../Board/GameHud/BottomBar/styled";
import { Bar, Controls, Stats } from "../Board/GameHud/TopBar/styled";
import { sidePanelLayout } from "./layout";

export const NativeScreen = styled.main.attrs({
  style: {
    position: "fixed",
    inset: 0,
    display: "grid",
    placeItems: "center",
    overflow: "hidden",
  },
})`
  --game-hud-height: 56px;

  container-type: size;
  background: ${({ theme }) => theme.colors.board.backdrop};

  ${Island} {
    --top-bar-height: var(--game-hud-height);
    --board-width: min(
      100vw,
      calc(max(0px, 100vh - var(--top-bar-height)) * 16 / 9)
    );

    display: block;
    height: calc(var(--board-width) * 9 / 16);
    max-width: none;
    margin: var(--top-bar-height) 0 0;
    border-radius: 0 0 ${({ theme }) => theme.radii.control}
      ${({ theme }) => theme.radii.control};
    box-shadow: none;
  }

  ${RotateNotice} {
    display: none;
  }

  ${Bar} {
    inset: auto 0 100%;
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    min-height: var(--game-hud-height);
    align-items: center;
    gap: 6px;
  }

  ${Stats} {
    justify-content: space-between;
  }

  ${Controls} {
    justify-self: end;
    flex-wrap: wrap;
  }

  @media (aspect-ratio < 5/4) {
    ${Bar} {
      gap: 4px;
      padding-inline: 5px;
    }

    ${Stats} {
      flex-wrap: nowrap;

      > * {
        min-width: 0;
        padding-inline: clamp(2px, 0.9vw, 8px);
        text-align: center;
      }

      > * > span {
        font-size: clamp(0.55rem, 1.65vw, 0.75rem);
        overflow-wrap: anywhere;
      }

      > * > strong {
        font-size: clamp(0.74rem, 2.3vw, 1rem);
      }
    }

    ${Controls} {
      flex-wrap: nowrap;
      gap: 3px;

      > button:not(:first-child):not(:last-child) {
        display: none;
      }

      > button {
        min-width: clamp(32px, 8vw, 44px);
        min-height: 40px;
        padding-inline: 4px;
      }
    }
  }

  @media (max-aspect-ratio: 4/5) {
    ${Island} {
      display: none;
    }

    ${RotateNotice} {
      display: block;
      box-sizing: border-box;
      width: min(360px, calc(100% - 32px));
      margin: 0;
      padding: 18px;
      border: 1px solid ${({ theme }) => theme.colors.hud.edge};
      border-radius: ${({ theme }) => theme.radii.panel};
      background: ${({ theme }) => theme.colors.hud.surface};
      color: ${({ theme }) => theme.colors.hud.text};
      box-shadow: 0 8px 24px ${({ theme }) => theme.colors.hud.shadow};
      text-align: center;
      line-height: 1.4;
    }
  }

  @media ${sidePanelLayout} {
    --game-hud-height: 0px;
    --side-panel-width: min(34vw, clamp(122px, 16vw, 190px));
    --side-panel-gap: clamp(6px, 1vw, 14px);
    --side-panel-space: calc(var(--side-panel-width) + var(--side-panel-gap));
    --side-panel-padding: clamp(6px, 1vw, 12px);
    --start-row-height: 48px;
    --start-row-gap: 6px;

    ${Island} {
      --board-width: min(
        max(0px, calc(100vw - var(--side-panel-space))),
        calc(100vh * 16 / 9)
      );

      margin: 0 var(--side-panel-space) 0 0;
      border-radius: ${({ theme }) => theme.radii.control};
    }

    ${Bar} {
      inset: 0 auto calc(var(--start-row-height) + var(--start-row-gap))
        calc(100% + var(--side-panel-gap));
      display: flex;
      inline-size: var(--side-panel-width);
      min-height: 0;
      flex-direction: column;
      align-items: stretch;
      justify-content: flex-start;
      gap: clamp(5px, 2vh, 12px);
      padding: var(--side-panel-padding);
      overflow-y: auto;
      overscroll-behavior-y: contain;
      border-radius: ${({ theme }) => theme.radii.control};
    }

    ${Stats} {
      display: grid;
      flex: 0 0 auto;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 4px;

      > * {
        display: grid;
        min-width: 0;
        place-content: center;
        justify-items: center;
        padding: 4px;
        border: 1px solid ${({ theme }) => theme.colors.hud.statDivider};
        border-radius: 6px;
        background: ${({ theme }) => theme.colors.hud.surface};
        text-align: center;
      }

      > :nth-child(3) {
        grid-column: 1 / -1;
      }
    }

    ${Controls} {
      display: grid;
      flex: 0 0 auto;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 4px;
      margin-inline-start: 0;

      > button {
        min-inline-size: 0;
        min-block-size: 36px;
        padding: 3px;
      }

      > button:last-child {
        grid-column: 1 / -1;
      }
    }

    ${StartActions} {
      z-index: 7;
      inset: auto auto 0 calc(100% + var(--side-panel-gap));
      inline-size: var(--side-panel-width);
      block-size: var(--start-row-height);
    }

    ${ChancesPanel} {
      display: none;
    }

    ${StartButton} {
      box-sizing: border-box;
      inline-size: 100%;
      block-size: 100%;
    }
  }
`;
