import { sampleNames } from "./names";

const size = 1000;
export const sampleRows = Array.from({ length: size }, (_, index) => {
  const num = (index * 7919 + 173) % size;
  const name = sampleNames[num % sampleNames.length];
  const suffix = String(num).padStart(3, "0");
  return {
    id: `sample-${String(index).padStart(3, "0")}`,
    nickname: `${name.slice(0, 15)}${suffix}`,
    bestPopped: 8 + Math.round(31992 * (1 - index / (size - 1)) ** 3),
    sample: true,
    bot: true,
  };
});
export const topBots = sampleRows.slice(0, 100);

export function countAhead(score) {
  let lo = 0;
  let hi = size;
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (sampleRows[mid].bestPopped > score) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}

export function getTopRows(entries) {
  const sorted = [...entries].sort(
    (left, right) =>
      right.bestPopped - left.bestPopped || left.id.localeCompare(right.id),
  );

  let position = 1;

  return sorted.slice(0, 100).map((entry, index) => {
    if (index > 0 && entry.bestPopped !== sorted[index - 1].bestPopped) {
      position = index + 1;
    }

    return { ...entry, position };
  });
}
