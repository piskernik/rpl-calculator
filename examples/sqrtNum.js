// Use the built-in solver: root of X² − a, starting from guess 1.
// → a « … » takes the value as a local variable, so no global variable is left behind.
// Example: 2 sqrtNum → 1.414…
function sqrtNum(a) {
  return rpl.run("→ a « 1 'X^2-a' ROOT »", a)
}
