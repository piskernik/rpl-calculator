// Loan calculator like the built-in finance solver, as a live form.
// The = button next to a field calculates it from the others; the total interest updates while you type.
// Run it from the Scripts menu or the command line – forms don't work inside RPL programs.
// Example: loanCalculator → N 360, I%YR 6, PV 100000, = next to PMT → -599.55, OK pushes PMT
async function loanCalculator() {
  const values = await form("Loan", [
    { label: "N", value: 360, solve: true, help: "number of monthly payments" },
    { label: "I%YR", value: 6, solve: true, help: "interest per year in %" },
    { label: "PV", value: 100000, solve: true, help: "loan amount" },
    { label: "PMT", solve: true, help: "monthly payment (negative = you pay)" },
    { label: "FV", value: 0, solve: true, help: "balance at the end" },
    { label: "Interest", output: true }
  ], {
    update([n, rate, pv, pmt, fv]) {
      if ([n, rate, pv, pmt, fv].includes(null)) return { Interest: null }
      return { Interest: -(n * pmt + pv + fv) }
    },
    solve([n, rate, pv, pmt, fv], index) {
      const i = rate / 100 / 12
      const q = Math.pow(1 + i, n)
      switch (index) {
        case 0: return Math.log((pmt - fv * i) / (pmt + pv * i)) / Math.log(1 + i)
        case 2: return -(fv + pmt * (q - 1) / i) / q
        case 3: return -(pv * q + fv) * i / (q - 1)
        case 4: return -(pv * q + pmt * (q - 1) / i)
      }
      // I%YR: bisection between 0 and 100 % per year
      let low = 1e-9, high = 100
      const f = r => _tvmBalance(n, r / 1200, pv, pmt, fv)
      if (f(low) * f(high) > 0) throw new Error("no interest rate found")
      for (let step = 0; step < 100; step++) {
        const mid = (low + high) / 2
        if (f(low) * f(mid) <= 0) high = mid; else low = mid
      }
      return (low + high) / 2
    }
  })
  return values[3]
}

// Helper: the TVM equation, 0 when the five values fit together. Names starting with _ don't become commands.
function _tvmBalance(n, i, pv, pmt, fv) {
  if (i === 0) return pv + pmt * n + fv
  const q = Math.pow(1 + i, n)
  return pv * q + pmt * (q - 1) / i + fv
}
