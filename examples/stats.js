// Mean and sample standard deviation of a list (two results).
// Example: { 1 2 3 4 } stats → 2.5 1.29…
function stats(list) {
  const n = list.length
  const mean = list.reduce((s, x) => s + x, 0) / n
  const variance = list.reduce((s, x) => s + (x - mean) ** 2, 0) / (n - 1)
  return [mean, Math.sqrt(variance)]
}
