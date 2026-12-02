import { Heart, Stat, StatLabel, StatValue } from "../styled";

export default function Chances({ value, label, announce = false }) {
  return (
    <Stat aria-live={announce ? "polite" : undefined}>
      <StatLabel>{label}</StatLabel>
      <StatValue>
        <Heart aria-hidden="true">♥</Heart> {value}/10
      </StatValue>
    </Stat>
  );
}
