import styled from "styled-components";
import { roundsPerBoard } from "../../../data/campaign/settings.js";

const Badge = styled.div`
  position: absolute;
  top: 1%;
  left: 50%;
  transform: translateX(-50%);
  z-index: 3;
  pointer-events: none;
  width: clamp(128px, 21%, 270px);
  filter: drop-shadow(0 3px 4px #001c24aa);
`;

export default function RoundBadge({ wave }) {
  const n = wave.roundNumber;
  const final = n % roundsPerBoard === 0;
  const mini = n % 10 === 0;
  const color = final ? "#ff8668" : mini ? "#ffce63" : "#62ebca";
  const label = final ? "BOSS · " + n : mini ? "MINIBOSS · " + n :
    "◆ " + wave.boardNumber + "  •  " + n + " / " + (wave.boardNumber === 18 ? "∞" : roundsPerBoard);
  return (
    <Badge role="status">
      <svg viewBox="0 0 240 48" width="100%">
        <path d="M2 5H238L222 43H18Z" fill="#102e39" stroke={color} strokeWidth="2"/>
        <path d="M33 13l8 6 6-10 6 10 8-6-4 13H37Z" fill={color}/>
        <text x="132" y="25" fill="#fff6dc" fontSize="16" fontWeight="900" textAnchor="middle">{label}</text>
        {Array.from({ length: roundsPerBoard }, (_, i) => (
          <rect key={i} x={22 + i * 6.55} y="32" width="5" height="5" rx="2"
            fill={i <= (n - 1) % roundsPerBoard ? color : "#44616a"} />
        ))}
      </svg>
    </Badge>
  );
}
