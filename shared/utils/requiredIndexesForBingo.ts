type RequiredIndexesForBingo = [number, number, number, number, number][]

const requiredIndexesForBingoHorizontally: RequiredIndexesForBingo = [
  ...new Array(5),
].map((x, i) => [i * 5, i * 5 + 1, i * 5 + 2, i * 5 + 3, i * 5 + 4])
const requiredIndexesForBingoVertically: RequiredIndexesForBingo = [
  ...new Array(5),
].map((x, i) => [i, i + 5, i + 10, i + 15, i + 20])

export const requiredIndexesForBingo: RequiredIndexesForBingo = [
  ...requiredIndexesForBingoHorizontally,
  ...requiredIndexesForBingoVertically,
  [0, 6, 12, 18, 24],
  [4, 8, 12, 16, 20],
]
