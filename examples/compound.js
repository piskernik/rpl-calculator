// Compound interest with input dialogs (3 % per year).
// Run it from the PRG menu or the command line – dialogs don't work inside RPL programs.
// Example: compound → asks for capital and years → 1159.27 (1000, 5 years)
async function compound() {
  const capital = await input("Capital?", 1000)
  const years = Number(await choose("Years?", ["5", "10", "20"]))
  const result = _roundTo(capital * 1.03 ** years, 2)
  print(`After ${years} years:`, result.toFixed(2))
  return result
}

// Helper: names starting with _ don't become commands.
function _roundTo(x, digits) {
  const f = 10 ** digits
  return Math.round(x * f) / f
}
