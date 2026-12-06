import { sampleNames } from "./names";

export const sampleRows = sampleNames.map((nickname, index) => {
  const scoreIndex = (index * 73 + 41) % sampleNames.length;
  const progression = scoreIndex / Math.max(1, sampleNames.length - 1);

  return {
    id: `sample-${index}`,
    nickname,
    bestPopped: 8 + Math.round(progression ** 3 * 12300),
    sample: true,
  };
});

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
