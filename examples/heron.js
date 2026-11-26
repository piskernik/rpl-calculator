// Heron's formula: area of a triangle from its three sides.
// Example: 3 ENTER 4 ENTER 5 heron → 6
function heron(a, b, c) {
  const s = (a + b + c) / 2
  return Math.sqrt(s * (s - a) * (s - b) * (s - c))
}
