// Use the built-in solver: root of X² − a, starting from guess 1.
// Example: 2 sqrtNum → 1.414…
function sqrtNum(a) {
  rpl.store("A", a)
  return rpl.run("'X^2-A' 'X' 1 ROOT")
}
