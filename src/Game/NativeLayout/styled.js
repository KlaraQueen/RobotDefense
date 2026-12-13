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
  container-type: size;
  &:has(> [data-sync]) {padding-top:max(42px, env(safe-area-inset-top));}
  box-sizing: border-box;
  padding: max(5px,env(safe-area-inset-top)) max(5px,env(safe-area-inset-right))
    max(5px,env(safe-area-inset-bottom)) max(5px,env(safe-area-inset-left));
  background: radial-gradient(ellipse at top, #153938, #08151c 73%);
  grid-template: minmax(0,1fr) / minmax(0,1fr);

  ${RotateNotice}, ${ChancesPanel} { display:none; }
  ${Island} {
    --head: 148px;
    --foot: clamp(44px, 7cqh, 68px);
    --board-width: min(100cqw, max(0px, calc((100cqh - var(--head) - var(--foot) - 12px) * 16 / 9)));
    display:block;

    margin: calc(var(--head) + 6px) 0 calc(var(--foot) + 6px);
    border-radius:12px;
    box-shadow:0 6px 26px #0005;
  }
  ${Bar} {
    inset:auto 0 calc(100% + 6px);
    height:var(--head);
    min-height:0;
    display:flex;
    flex-direction:column;
    align-items:stretch;
    gap:5px;
    padding:6px;
    background:linear-gradient(155deg,#20454a,#0c212a);
    border:1px solid #568282;
    border-radius:14px;
    overflow:auto;
    overscroll-behavior:contain;
    scrollbar-width:thin;
    scrollbar-color:#548a87 #10282e;
  }
  && ${Stats}, && ${Controls} {
    display:grid;
    grid-template-columns:repeat(3,minmax(0,1fr));
    gap:4px;
    margin:0;
    flex:none;
  }
  && ${Stats} {
    flex:1 0 auto;
    > * {
      box-sizing:border-box;
      min-width:0;
      align-content:center;
      padding:3px;
      border-radius:9px;
      background:#081d26aa;
      text-align:center;
      overflow-wrap:anywhere;
    }
    > :first-child > div { flex-direction:column; gap:1px; white-space:normal; }
    > :first-child { grid-template-columns:repeat(2,minmax(0,1fr)); grid-column:span 2; }
    > :nth-child(3) { grid-row:2; }
    > :nth-child(6) { grid-column:auto; grid-row:1; padding:0; }
    > :nth-child(2) { grid-row:2; }
    > :nth-child(5) { display:none; }
    > :not(:nth-child(6)) span { font-size:clamp(10px,1.4vmin,13px); line-height:1.15; }
    > :not(:nth-child(6)) strong { font-size:clamp(13px,2vmin,18px); white-space:normal; }
    > :first-child strong { color:#80f4d0; }
    > :nth-child(6) > button { height:100%; min-height:38px; font-size:clamp(11px,1.5vmin,14px); }
  }
  && ${Controls} > button {
    min-inline-size:0;
    min-block-size:clamp(40px,5vmin,44px);
    padding:3px;
    font-size:clamp(13px,1.7vmin,16px);
    overflow-wrap:anywhere;
  }
  && ${Controls} > button:nth-of-type(3),
  && ${Controls} > button:nth-of-type(4) { display:none; }
  ${StartActions} { inset:calc(100% + 6px) 0 auto; height:var(--foot); }
  && ${StartButton} {
    width:100%; height:100%; min-height:0;
    padding:3px;
    background:linear-gradient(#ffda83,#f8aa46);
    font-size:clamp(14px,2vmin,18px);
    box-shadow:inset 0 -3px 0 #b77630;
  }

  @media (min-width:500px) and (max-aspect-ratio: 1249/1000) and (min-height:421px) {
    ${Island} { --head:98px; }
    ${Bar} { padding:4px; gap:4px; }
    && ${Stats} {
      grid-template-columns:1.75fr .86fr 1.15fr .82fr 1.24fr;
      grid-template-rows:minmax(40px,auto);
      > :first-child, > :nth-child(2), > :nth-child(3), > :nth-child(4), > :nth-child(6) {
        grid-column:auto; grid-row:1; min-width:0; padding:1px;
      }
      > :not(:nth-child(6)) span { font-size:10px; }
      > :not(:nth-child(6)) strong { font-size:13px; }
      > :nth-child(6) > button { padding:2px; font-size:11px; }
    }
    && ${Controls} > button { min-block-size:40px; }
  }

  @media ${sidePanelLayout}, (max-height:420px) and (min-width:460px) {
    ${Island} {
      --rail:clamp(152px,15cqw,236px);
      --gap:clamp(5px,0.8cqw,18px);
      --space:calc(var(--rail) + var(--gap));
      --board-width:min(calc(100cqw - var(--space)),calc(100cqh * 16 / 9));
      --foot:clamp(44px,5.5cqh,50px);
      --extra:0px;
      margin:0 var(--space) 0 0;
    }
    ${Bar} {
      inset:calc(0px - var(--extra)) auto calc(var(--foot) + 6px - var(--extra)) calc(100% + var(--gap));
      height:auto;
      width:var(--rail);
      padding:clamp(4px,.9vmin,8px);
      gap:clamp(4px,.9vmin,8px);
    }
    ${StartActions} {
      inset:auto auto calc(0px - var(--extra)) calc(100% + var(--gap));
      width:var(--rail);
    }
    && ${Stats} {
      grid-template-columns:repeat(2,minmax(0,1fr));
      gap:clamp(3px,.7vmin,6px);
      > :nth-child(5) { display:grid; }
      > :nth-child(6) { grid-column:1/-1; grid-row:auto; }
  
    }
    @media (min-height:740px) and (min-width:1200px) {
      &&& ${Stats} {
        grid-template-columns:minmax(0,1fr);
        grid-template-rows:1.25fr repeat(4,1fr) minmax(44px,.9fr);
        > :nth-child(n) { grid-row:auto; grid-column:1; }
        > :nth-child(n+2):nth-child(-n+5) {
          display:flex; align-items:center; justify-content:space-between;
          padding-inline:clamp(7px,.8vw,16px); text-align:left;
          strong { text-align:right; min-width:0; }
        }
      }
    }
    @media (min-height:570px) and (min-width:920px) {
      && ${Stats} {
        > :nth-child(2), > :nth-child(3) { grid-row:2; }
        > * { gap:3px; }
      }
      && ${Controls} {
        gap:6px;
        grid-template-columns:1fr 1.4fr 1fr;
        > button:nth-of-type(3), > button:nth-of-type(4) {
          display:flex; grid-column:1/-1; order:1;
          font-size:clamp(12px,1.5vmin,14px);
          span:last-child { display:inline; }
        }
      }
    }
    @media (max-height:440px), (max-width:1120px) {
      && ${Stats} > * { gap:1px; padding:2px; }
      && ${Stats} > :nth-child(6) { padding:0; }
      && ${Controls} { grid-template-columns:1fr 1.55fr 1fr; }
      && ${Controls} > button { font-size:13px; padding:1px; gap:2px; }
    }
  }
`;
