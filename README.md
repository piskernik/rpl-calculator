# RPL Calculator – Scripts, Docs & Community

**RPL Calculator** is an app for iPhone, iPad and Mac modelled on the HP 48G: RPN with an unlimited stack and programming in RPL –
and, beyond the original, your own commands written in **JavaScript**.

This repository does not contain the app's source code. It is the home for:

- the **scripting documentation** (English and German)
- **example scripts** you can copy into the app
- **Discussions** – questions, ideas, bug reports and shared scripts

> **Beta:** The app is currently in testing via TestFlight → [Join the beta](https://testflight.apple.com/join/MHC4zEGJ)

---

## What the app does

- RPN with an unlimited stack, UNDO/REDO, LAST ARG
- real, complex (also polar) and binary numbers, lists, vectors and matrices (real and complex), ~110 units,
  algebraic expressions, tagged objects, variables and directories
- RPL programs with IF/CASE/IFERR, START/FOR/DO/WHILE, local variables, single-step debugging, custom menus
- ROOT, SOLVE, Σ, ∫, ∂, polynomials, multiple-equation solver, equation and constants library
- TVM finance solver, differential equations (RKF, RRK), statistics and regression
- plotting: FUNCTION, POLAR, PARAMETRIC, CONIC, TRUTH, SLOPEFIELD, DIFFEQ, BAR, HISTOGRAM, SCATTER
- about 96–97 % of the HP 48G commands that make sense on a phone

Deliberately left out: symbolic algebra, GROB graphics, EquationWriter/MatrixWriter, alarms, I/O ports.

---

## Scripting in 30 seconds

Every top-level function in a script becomes a command. Its parameters are taken from the stack – the **first
parameter is the deeper level**, the last one is level 1 (x) – and the return value goes back on the stack.

```js
// Area of a triangle (Heron): 3 ENTER 4 ENTER 5 heron → 6
function heron(a, b, c) {
  const s = (a + b + c) / 2
  return Math.sqrt(s * (s - a) * (s - b) * (s - c))
}
```

Script functions can be used from the keypad, the command line and inside RPL programs. The `rpl` object gives
access to the calculator:

```js
// Use the built-in solver: 2 sqrtNum → 1.414…
function sqrtNum(a) {
  rpl.store("A", a)
  return rpl.run("'X^2-A' 'X' 1 ROOT")
}

// Return several values (a flat array): { 1 2 3 4 } stats → 2.5 1.29…
function stats(list) {
  const n = list.length
  const mean = list.reduce((s, x) => s + x, 0) / n
  const variance = list.reduce((s, x) => s + (x - mean) ** 2, 0) / (n - 1)
  return [mean, Math.sqrt(variance)]
}
```

| Calculator | JavaScript |
|---|---|
| real number | `number` |
| binary integer `# FFh` | `BigInt` |
| complex `(1, 2)` | `{ re: 1, im: 2 }` |
| name / text | `string` |
| list, vector | `Array` |
| matrix | array of row arrays |

Highlights: `rpl.push`, `rpl.pop`, `rpl.run` (any command line), `rpl.store`/`rpl.recall`, trig in the current
angle mode (`rpl.sin` …), dialogs with `await input(…)`, `choose(…)`, `alert(…)` and `form(…)`, output with `print`.

**Live forms** calculate while you type: give `form` an `update` callback for results shown right in the form and a
`solve` callback for **=** buttons that compute one field from the others – enough to build your own finance
solver (see [loanCalculator.js](examples/loanCalculator.js)):

```js
const [w, h] = await form("Rectangle", [
  { label: "Width", value: 2 },
  { label: "Height", value: 3 },
  { label: "Area", output: true }
], {
  update([w, h]) { return { Area: w * h } }
})
```

Also possible: real-time **games** with `await game({ update, draw })` (drawing, taps, D-pad and calculator keys),
and help for your commands as a doc comment (`/** … @label @stack @example */`) – shown in menus, the command
search and on favorite keys.

Scripts are plain `.js` files, organised in folders, individually enabled, optionally synced via **iCloud Drive**,
and edited in the built-in editor with syntax highlighting, completions and an optional on-device
**Apple Intelligence** assistant (generate, fix, explain and document functions; nothing is inserted without
your tap).

> **RPL Plus:** running and editing scripts, games and the Apple Intelligence assistant are part of the one-time
> in-app purchase “RPL Plus” (with Family Sharing). Without it you can still view all scripts.

---

## Documentation

| | English | Deutsch |
|---|---|---|
| User guide (with an introduction to JavaScript) | [Scripting-Guide.md](docs/Scripting-Guide.md) | [Skripte-Anleitung.md](docs/Skripte-Anleitung.md) |
| Guide for AI assistants | [Scripting-Guide-AI.md](docs/Scripting-Guide-AI.md) | [Skripte-KI-Anleitung.md](docs/Skripte-KI-Anleitung.md) |

**Writing scripts with AI:** paste the AI guide into ChatGPT, Claude or Copilot, describe the function you need,
and you get code that you can paste straight into the app.

---

## Example scripts

Ready-to-use scripts are in [`examples/`](examples/):

| Script | What it shows | Example |
|---|---|---|
| [heron.js](examples/heron.js) | parameters from the stack | `3 4 5 heron` → `6` |
| [stats.js](examples/stats.js) | a list as input, several results | `{ 1 2 3 4 } stats` → `2.5 1.29…` |
| [csquare.js](examples/csquare.js) | complex numbers | `(1, 2) csquare` → `(-3, 4)` |
| [multiples3.js](examples/multiples3.js) | returning a vector via `rpl.run` | `2 multiples3` → `[2 4 6]` |
| [sqrtNum.js](examples/sqrtNum.js) | calling the built-in solver | `2 sqrtNum` → `1.414…` |
| [compound.js](examples/compound.js) | input dialogs, helper functions | asks for capital and years |
| [pipe.js](examples/pipe.js) | lookup tables, dialogs, functions with and without dialog | `'A' 25 pipeID` → `29 26` (DIN 11866 tube OD and ID) |
| [loanCalculator.js](examples/loanCalculator.js) | live form with `update` and `solve` (= buttons) | N 360, I%YR 6, PV 100000, = at PMT → `-599.55` |

To use one, open the script library in the app, create a new
script and paste the code – or open the `.js` file with the app from the Files app.

Contributions are welcome: open a pull request or share your script in
[Discussions → Show and tell](../../discussions/categories/show-and-tell).

---

## Feedback

- **Questions and ideas:** [Discussions](../../discussions)
- **Bugs:** a discussion in *Q&A*, or the feedback button in TestFlight (with screenshot)

When reporting a problem, please include the stack contents, the keys or command line you used and the result
you expected.

---

## Privacy

The app collects no personal data. Details: [Privacy Policy](PRIVACY.md) · [Datenschutzerklärung](DATENSCHUTZ.md)

---

## License

The documentation and example scripts in this repository are licensed under the [MIT License](LICENSE).
The RPL Calculator app itself is proprietary.

HP 48 is a trademark of HP Inc. This project is not affiliated with or endorsed by HP.
