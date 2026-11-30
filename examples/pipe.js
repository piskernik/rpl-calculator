// Tube dimensions per DIN 11866 (series A, B, C) – also valid for fittings per DIN 11865
// and connections per DIN 11864, as these are based on DIN 11866 tubes.
// Table: size designation → [outside diameter mm, wall thickness mm]
const _PIPE_DIN11866 = {
  A: { // metric, formerly DIN 11850 series 2 / EN 10357 series A
    "DN 6": [8, 1], "DN 8": [10, 1], "DN 10": [13, 1.5], "DN 15": [19, 1.5],
    "DN 20": [23, 1.5], "DN 25": [29, 1.5], "DN 32": [35, 1.5], "DN 40": [41, 1.5],
    "DN 50": [53, 1.5], "DN 65": [70, 2], "DN 80": [85, 2], "DN 100": [104, 2],
    "DN 125": [129, 2], "DN 150": [154, 2], "DN 200": [204, 2]
  },
  B: { // ISO 1127 / EN 10357 series C
    "DN 8": [13.5, 1.6], "DN 10": [17.2, 1.6], "DN 15": [21.3, 1.6], "DN 20": [26.9, 1.6],
    "DN 25": [33.7, 2], "DN 32": [42.4, 2], "DN 40": [48.3, 2], "DN 50": [60.3, 2],
    "DN 65": [76.1, 2], "DN 80": [88.9, 2.3], "DN 100": [114.3, 2.3],
    "DN 125": [139.7, 2.6], "DN 150": [168.3, 2.6], "DN 200": [219.1, 2.6]
  },
  C: { // inch, ASME BPE (OD tubing) / EN 10357 series D
    "1/4\"": [6.35, 0.89], "3/8\"": [9.53, 0.89], "1/2\"": [12.7, 1.65],
    "3/4\"": [19.05, 1.65], "1\"": [25.4, 1.65], "1 1/2\"": [38.1, 1.65],
    "2\"": [50.8, 1.65], "2 1/2\"": [63.5, 1.65], "3\"": [76.2, 1.65],
    "4\"": [101.6, 2.11], "6\"": [152.4, 2.77]
  }
}

// Series labels for the selection dialog
const _PIPE_SERIES = {
  "A (DIN)": "A",
  "B (ISO)": "B",
  "C (ASME BPE - OD)": "C"
}

// Helper: round to 2 decimals (avoids 9.399999…)
function _pipeRound(x) {
  return Math.round(x * 100) / 100
}

// Helper: get dimensions → [OD, wall, ID]; unknown combination → error
function _pipeDims(series, size) {
  const tab = _PIPE_DIN11866[String(series).toUpperCase()]
  if (!tab) throw new Error(`Unknown series: ${series} (A, B or C)`)
  const m = tab[size]
  if (!m) throw new Error(`${size} does not exist in series ${series}`)
  const [od, s] = m
  return [od, s, _pipeRound(od - 2 * s)]
}

// Dialog: choose series and nominal size → outside and inside diameter
// pipeDN → e.g. A (DIN), DN 25 → stack: 29 (OD)  26 (ID)
async function pipeDN() {
  const label = await choose("DIN 11866 series?", Object.keys(_PIPE_SERIES))
  const series = _PIPE_SERIES[label]
  const size = await choose(`Series ${label} – nominal size?`,
    Object.keys(_PIPE_DIN11866[series]))
  const [od, s, id] = _pipeDims(series, size)
  print(`DIN 11866-${series} ${size}: OD ${od} mm × wall ${s} mm`)
  print(`Inside diameter: ${id} mm`)
  return [od, id]
}

// Without dialog (also usable from RPL programs): series as name, size as number.
// Series C: size in inches as decimal (1.5 = 1 1/2").
// 'A' ENTER 25 pipeID → 29  26      'C' ENTER 1.5 pipeID → 38.1  34.8
function pipeID(series, dn) {
  const r = String(series).toUpperCase()
  const [od, , id] = _pipeDims(r, _pipeSize(r, dn))
  return [od, id]
}

// Helper: numeric size → table key ("DN 25" or "1 1/2\"")
function _pipeSize(series, dn) {
  if (series !== "C") return `DN ${dn}`
  const whole = Math.floor(dn)
  const rest = _pipeRound(dn - whole)
  const frac = { 0.25: "1/4", 0.38: "3/8", 0.5: "1/2", 0.75: "3/4" }[rest]
  if (rest !== 0 && !frac) throw new Error(`Invalid inch size: ${dn}`)
  return (whole > 0 ? String(whole) : "") + (whole > 0 && frac ? " " : "") + (frac || "") + "\""
}

// Helper: mean velocity [m/s] from inside diameter [mm] and flow rate [m³/h]
// v = Q / A = (Q / 3600) / (π · (d/1000)² / 4)
function _pipeVel(idMm, q) {
  if (idMm <= 0) throw new Error("Inside diameter must be > 0")
  const area = Math.PI * (idMm / 1000) ** 2 / 4
  return q / 3600 / area
}

// Mean velocity from inside diameter [mm] and flow rate [m³/h]
// 26 ENTER 5 flowVel → 2.616 (m/s)
function flowVel(idMm, q) {
  return _pipeRound(_pipeVel(idMm, q) * 10) / 10
}

// Mean velocity without dialog: series as name, size as number, flow rate in m³/h
// 'A' ENTER 25 ENTER 5 pipeVel → 2.616 (m/s)    'C' ENTER 1.5 ENTER 10 pipeVel → 2.92
function pipeVel(series, dn, q) {
  const r = String(series).toUpperCase()
  const [, , id] = _pipeDims(r, _pipeSize(r, dn))
  return _pipeRound(_pipeVel(id, q) * 10) / 10
}

// Dialog: series, nominal size and flow rate → mean velocity in m/s
// pipeVelocity → A (DIN), DN 25, 5 m³/h → stack: 2.616
async function pipeVelocity() {
  const label = await choose("DIN 11866 series?", Object.keys(_PIPE_SERIES))
  const series = _PIPE_SERIES[label]
  const size = await choose(`Series ${label} – nominal size?`,
    Object.keys(_PIPE_DIN11866[series]))
  const q = await input("Flow rate [m³/h]?", 1)
  if (typeof q !== "number" || q < 0) throw new Error("Flow rate must be a number ≥ 0")
  const [od, s, id] = _pipeDims(series, size)
  const v = _pipeRound(_pipeVel(id, q) * 10) / 10
  print(`DIN 11866-${series} ${size}: OD ${od} × ${s} mm, ID ${id} mm`)
  print(`Q = ${q} m³/h → v = ${v} m/s`)
  return v
}

// Water at 20 °C: density [kg/m³], dynamic viscosity [mPa·s]
const _WATER20 = { rho: 998.2, mu: 1.002 }

// Helper: Reynolds number Re = ρ · v · d / η  (d in m, η in Pa·s)
function _pipeRe(idMm, q, rho, mu) {
  if (rho <= 0 || mu <= 0) throw new Error("Density and viscosity must be > 0")
  return rho * _pipeVel(idMm, q) * (idMm / 1000) / (mu / 1000)
}

// Helper: flow regime for pipe flow
function _pipeRegime(re) {
  return re < 2300 ? "laminar" : re <= 4000 ? "transitional" : "turbulent"
}

// Reynolds number from inside diameter [mm] and flow rate [m³/h], water 20 °C
// 26 ENTER 5 flowRe → 67757
function flowRe(idMm, q) {
  return Math.round(_pipeRe(idMm, q, _WATER20.rho, _WATER20.mu))
}

// Reynolds number without dialog (water 20 °C): series as name, size as number, Q in m³/h
// 'A' ENTER 25 ENTER 5 pipeRe → 67757
function pipeRe(series, dn, q) {
  const r = String(series).toUpperCase()
  const [, , id] = _pipeDims(r, _pipeSize(r, dn))
  return Math.round(_pipeRe(id, q, _WATER20.rho, _WATER20.mu))
}

// Dialog: series, size, flow rate, density, viscosity (default water 20 °C)
// pipeReynolds → A (DIN), DN 25, 5 m³/h, 998.2, 1.002 → stack: 2.616 (v)  67757 (Re)
async function pipeReynolds() {
  const label = await choose("DIN 11866 series?", Object.keys(_PIPE_SERIES))
  const series = _PIPE_SERIES[label]
  const size = await choose(`Series ${label} – nominal size?`,
    Object.keys(_PIPE_DIN11866[series]))
  const q = await input("Flow rate [m³/h]?", 1)
  const rho = await input("Density [kg/m³]? (water 20 °C)", _WATER20.rho)
  const mu = await input("Dynamic viscosity [mPa·s]? (water 20 °C)", _WATER20.mu)
  for (const [n, x] of [["Flow rate", q], ["Density", rho], ["Viscosity", mu]])
    if (typeof x !== "number" || x < 0) throw new Error(`${n} must be a number ≥ 0`)
  const [od, s, id] = _pipeDims(series, size)
  const v = _pipeRound(_pipeVel(id, q) * 10) / 10
  const re = Math.round(_pipeRe(id, q, rho, mu))
  print(`DIN 11866-${series} ${size}: OD ${od} × ${s} mm, ID ${id} mm`)
  print(`Q = ${q} m³/h, ρ = ${rho} kg/m³, η = ${mu} mPa·s`)
  print(`v = ${v} m/s, Re = ${re} (${_pipeRegime(re)})`)
  return [v, re]
}
