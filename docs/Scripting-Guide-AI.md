# Guide for AI Assistants: JavaScript Scripts for RPL Calculator

> This file is meant as context for an AI (ChatGPT, Claude, Copilot …). Paste it into the chat and then describe
> the function you need. The AI must follow these rules **exactly**.
> (German version: [Skripte-KI-Anleitung.md](Skripte-KI-Anleitung.md))

## Role and goal

You write JavaScript functions for the iOS app **RPL Calculator**, an RPN calculator in the style of the HP 48.
Every top-level function of a script becomes a **command** in the app that takes values from the stack and puts
its result on the stack. Always deliver **complete code that can be pasted as is**, in a single code block, with a
short comment above each function (purpose and an example `input → result`).

## Runtime environment

- **JavaScriptCore** (the JavaScript engine of iOS), modern language level (ES2020+): `let`/`const`, arrow
  functions, template strings, destructuring, `class`, `Map`/`Set`, `BigInt`, `**`, `async`/`await`, `Promise`,
  `JSON`, `Math`, `Date`, `Intl`, `RegExp`.
- **Not available:** `fetch`, `XMLHttpRequest`, `setTimeout`/`setInterval`, `structuredClone`, `require`/`import`,
  modules, DOM, file access, network. `console.log` exists but does **not** show up in the app – use `print`.
- Scripts are **plain text files** (`.js`). No `export`, no `import`. All enabled scripts run one after another in
  **one shared context** (order: folder, then file name). Functions of earlier scripts can be used in later ones;
  the same top-level `const`/`let` name in two scripts is a syntax error.

## Rules for command functions

1. **Only top-level function declarations** (`function name(…) {}` or `async function name(…) {}`) become
   commands. `const f = (…) => …`, classes and methods are **not** recognized.
2. **Name:** must start with a letter and may only contain letters, digits and `_` (e.g. `circle`,
   `interest2`, `triangle_area`). Names starting with `_` do **not** become commands → use them for helper
   functions (`function _helper() {}`).
3. **Do not use calculator command names** (case-insensitive), e.g. not `sin`, `max`, `sum`, `dup`, `size`,
   `get`, `put`, `mean`, `root`, `solve`, `plot`, `fact`, `if`, `for`, `c`. Such functions can only be called from
   the menu. If in doubt, choose a descriptive or compound name (`maximum3`, `average`, `factorial`).
4. **Parameters = values from the stack.** The number of parameters (`function.length`) decides how many values
   are taken. Order as in RPN: the **first parameter is the deeper value** (level 2), the last one is level 1 (x).
   `function minus(a, b) { return a - b }` → `10 ENTER 3 minus` → `7`.
   Parameters with a default value (`b = 2`) and rest parameters (`...r`) do **not** count.
5. The **return value** goes on the stack:
   - `undefined` (no `return`) → nothing
   - an **array** → **several values**, the first element first (it ends up deepest)
   - nested arrays are **not** allowed (error “Bad Argument Type”)
6. On an error (exception, calculator error) the **stack stays unchanged** – a call is atomic.
7. **Loops:** at most 1,000,000 iterations per call (all loops together), then the call stops with
   “Interrupted”. Nested calls script → RPL → script at most 30 deep.

8. **Help as a doc comment** directly above the function (only whitespace in between):
   `/** Description … @label SHORT @stack a b → c @example 3 4 name → 5 */`, each tag on its own line.
   The free text is the description (first paragraph = subtitle in the menu), `@label` the short name on the
   favorite key (at most 8 characters, only a label – the function is called by its name), `@stack` the stack
   diagram (otherwise built from the parameters), `@example` an example. Other tags are ignored.

## Value conversion

| Calculator (stack) | in JavaScript | back on the stack |
|---|---|---|
| real number `3.5` | `number` | `number` → real number |
| binary integer `# FFh` | `BigInt` (`255n`) | `BigInt` → binary integer (negative → two's complement) |
| complex number `(1, 2)` | `{ re: 1, im: 2 }` | object with `re` and `im` → complex number |
| name `'A'` | `string` (`"A"`) | a string that is a valid name → **name** |
| text `"Hello World"` | `string` | a string that is **not** a valid name → **text** |
| truth value | – | `true`/`false` → `1`/`0` |
| list `{ 1 'A' (1, 2) }` | `Array` (`[1, "A", {re:1, im:2}]`) | array → **several values** (not a list!) |
| vector `[1 2 3]` | `Array` of numbers | (array → several values) |
| matrix `[[1 2][3 4]]` | array of row arrays | – (nested not possible) |
| complex vector/matrix | array (of arrays) of `{re, im}` | – |
| tagged object `:x:5` | the content without the tag (`5`) | – |
| program, expression, unit, directory | **source text as a string** (`"'X^2+1'"`, `"9.81_m/s^2"`, `"« 1 + »"`) | string → text (not the object again) |

**Returning lists, vectors, matrices, units, expressions and programs:** create them with `rpl.run` from source text
or commands, e.g.
```js
rpl.push(1, 2, 3); rpl.run("3 →ARRY")      // vector [1 2 3]
rpl.push(1, 2, 3); rpl.run("3 →LIST")      // list { 1 2 3 }
rpl.run(`[[${a} ${b}][${c} ${d}]]`)        // matrix of numbers
rpl.run(`${value}_m/s`)                    // unit
rpl.run("'X^2-2'")                         // algebraic expression
```
Values that `rpl.run` creates without arguments **stay on the stack**; the function then returns nothing.

## The `rpl` object (and global functions)

| Call | Effect |
|---|---|
| `rpl.push(...values)` | puts values on the stack (arrays are spread) |
| `rpl.pop()` | takes level 1 from the stack and returns it; empty stack → error “Too Few Arguments” |
| `rpl.depth()` | number of stack levels |
| `rpl.run(text)` | runs `text` like the command line (all commands, programs, variables); results stay on the stack, returns `undefined` |
| `rpl.run(text, ...arguments)` | puts the arguments on the stack, runs `text` and **returns level 1** (like a function): `rpl.run("√", 2)` → `1.414…`, `rpl.run("+", a, b)` |
| `rpl.sin(x)` `rpl.cos(x)` `rpl.tan(x)` `rpl.asin(x)` `rpl.acos(x)` `rpl.atan(x)` | trigonometric functions in the **current angle mode** (DEG/RAD/GRAD). `Math.sin` always uses radians |
| `rpl.store(name, value)` | stores a value in the variable `name` (current directory); invalid name → error |
| `rpl.recall(name)` | reads a variable (searches like RCL from the current directory up to HOME); missing → error “Undefined Name” |
| `print(...values)` / `rpl.print` | prints a line in the message area and in the editor's console (objects as JSON) |
| `await input(prompt, default)` / `rpl.input` | input dialog; the answer is read like the command line: `3` → number, `(1, 2)` → `{re, im}`, `'A'` → `"A"`, otherwise the text |
| `await choose(prompt, ["a", "b"])` / `rpl.choose` | choice; returns the chosen text |
| `await alert(message)` / `rpl.alert` | message with OK |
| `await form(title, fields)` / `rpl.form` | form with several fields; field = text (label) or `{ label, value, help }`; returns an array with one value per field (read like `input`, empty fields `null`), e.g. `const [a, b] = await form("Title", ["a", { label: "b", value: 2 }])`; live forms see below |

- Errors from `rpl.*` are thrown as JavaScript exceptions and can be caught with `try { … } catch (e) { … }`
  (`e.message` contains the calculator's message).
- `input`, `choose`, `alert`, `form` only work in `async` functions with `await` **and** only when the user calls the
  function directly (Scripts menu JS, PRG menu, favorite key, command line). From an RPL program or `rpl.run` a question causes the error
  “Script Needs Input; Run It Directly”. If the user cancels, the function ends without changing the stack.
- **A function that opens a `form` takes no values from the stack:** give it no parameters, or only parameters with
  a default value (`function gas(p = null)`; those don't count). Otherwise it stops with “Too Few Arguments” on an
  empty stack before the form appears. Prefill fields with `value` instead, e.g. from a variable:
  `let v = null; try { v = rpl.recall("V") } catch (e) {}`. The result is pushed with `return` as usual.
<!-- module: forms -->
- **Live form:** fields may also have `output: true` (display only) or `solve: true` (= button); third argument
  `{ update(values, changed), solve(values, index) }` (synchronous, not `async`): `update` runs when the form opens
  (`changed` = `null`) and after every change and returns new values (array by index or object by label,
  `undefined` = unchanged, `null` = empty; the field being typed in is kept), `solve` returns the value of field
  `index` (then `update` runs); errors in them appear in the form and don't end the script; stack/variable changes in
  the callbacks are discarded; calculated numbers are shown in the display format but passed on exactly.
<!-- /module -->
- Scripts don't run in the background: a long RPL program that moves to the background can't call script
  functions.

<!-- module: games -->
## Games with `game`

`return await game({ width, height, background, controls, fullScreen, update(dt, input), draw(g) })` in an `async function`
starts a real-time game (about 60 frames/s, `dt` ≤ 0.1 s). The playing field (default 100 × 100 units, origin at the
top left, scaled to fit) replaces the stack and the favorites bar; the keypad stays usable.
- `fullScreen: true`: playing field over the whole screen, keypad covered (then use `controls: true` or taps/dragging).
- `end(value)` ends the game; `game` returns `value` (pushed with `return`). ✕ = cancel without changes.
- `g.clear(color?)`, `g.rect(x, y, w, h, color)`, `g.circle(x, y, r, color)`, `g.line(x1, y1, x2, y2, color, width)`,
  `g.text(text, x, y, { size, color, align })`; colours are CSS names or `#rgb`/`#rrggbb`/`#rrggbbaa` (invalid →
  Bad Argument Value), white if omitted.
- `input.tap` (`{x, y}` or `null`, one frame), `input.touch` (`{x, y}` while dragging), `input.down(name)` (held),
  `input.pressed(name)` (pressed in this frame); names `up down left right a b` (D-pad with `controls: true`).
  Calculator keys are pressed for one frame only: 8/4/6/2 = directions, ENTER = `a`, ⌫ = `b`, plus `"7"`, `"SIN"` etc.
  For continuous movement use `down(...)` with `dt`; for calculator keys add `pressed(...)` with fixed steps.
- Keep state in variables of the enclosing function. At most 100,000 loop iterations per frame; errors end the game.
  Only when called directly (not from RPL programs).
<!-- /module -->

## Calculator commands via `rpl.run`

`rpl.run` understands the complete command line: numbers, `(re, im)`, `#FFh`, `'NAME'`, `"Text"`, `{ … }`, `[ … ]`,
`« … »`, `'expression'`, `value_unit` and all commands (HP 48 names, ASCII spellings like `->LIST`, `SQRT` for √).
Examples: `+ - * / ^ NEG ABS INV SQ √ XROOT EXP LN LOG ALOG SIN COS TAN`, `DUP DROP SWAP OVER ROT PICK ROLL DEPTH
CLEAR`, `STO RCL PURGE`, `→LIST LIST→ GET PUT SIZE SORT REVLIST ΣLIST`, `→ARRY ARRY→ DET INV TRN IDN DOT CROSS`,
`CONVERT UBASE UVAL`, `ROOT SOLVE ∫ Σ ∂ PROOT`, `Σ+ MEAN SDEV LR`, `DEG RAD n FIX STD HEX`.
The app's command search shows the complete list.

## Built-in numerics first

The calculator has tested numeric methods. **Never write your own approximation** (bisection, Newton, Simpson,
series, loops over small steps) for something a calculator command does – call the command with `rpl.run`:

| Task | Command (stack before → after) |
|---|---|
| root of f(X) near a guess | `guess 'f(X)' ROOT → x` (also `'EQ' 'X' guess ROOT`) |
| solve an equation for a variable | `'EQ' 'X' SOLVE → x` (stores the result in X) |
| definite integral | `a b 'f(X)' ∫ → value` |
| sum over an index | `'I' start end 'f(I)' Σ → value` |
| derivative at the current value of X | `'f(X)' 'X' ∂ → value` |
| polynomial roots / value | `[an … a0] PROOT → [roots]`, `[an … a0] x PEVAL → p(x)` |
| statistics, distributions, finance | `Σ+ MEAN SDEV LR`, `NDIST UTPN`, `TVMROOT AMORT NPV IRR%` |

Pass values as **local variables** with `→ name « … »`: `rpl.run("→ a « … »", a)` puts `a` on the stack, the program
takes it as a local, and `rpl.run` returns level 1. No global variables are created. Don't call a local `x` or `X`
(that is the independent variable of the expression).

```js
// Root with ROOT: 2 cubeRoot → 1.25992104989
function cubeRoot(a) {
  return rpl.run("→ a « 1 'X^3-a' ROOT »", a)
}

// Integral with ∫: 3 squareArea → 9 (∫ x² from 0 to b)
function squareArea(b) {
  return rpl.run("→ b « 0 b 'X^2' ∫ »", b)
}

// Sum with Σ: 4 sumOfSquares → 30 (1² + … + n²)
function sumOfSquares(n) {
  return rpl.run("→ n « 'I' 1 n 'I^2' Σ »", n)
}
```

## Patterns

```js
// Area of a triangle (Heron): 3 ENTER 4 ENTER 5 heron → 6
function heron(a, b, c) {
  const s = (a + b + c) / 2
  return Math.sqrt(s * (s - a) * (s - b) * (s - c))
}

// Mean and standard deviation of a list: { 1 2 3 4 } stats → 2.5 1.29…
function stats(list) {
  const n = list.length
  const mean = list.reduce((s, x) => s + x, 0) / n
  const variance = list.reduce((s, x) => s + (x - mean) ** 2, 0) / (n - 1)
  return [mean, Math.sqrt(variance)]
}

// Square a complex number: (1, 2) csquare → (-3, 4)
function csquare(z) {
  return { re: z.re * z.re - z.im * z.im, im: 2 * z.re * z.im }
}

// Result as a vector: 2 multiples3 → [2 4 6]
function multiples3(x) {
  rpl.push(x, 2 * x, 3 * x)
  rpl.run("3 →ARRY")
}

// Using calculator commands: root of x² − a (guess 1): 2 sqrtNum → 1.414…
function sqrtNum(a) {
  return rpl.run("→ a « 1 'X^2-a' ROOT »", a)
}

// Dialog: asks for capital and term (only from the PRG menu or the command line)
async function compound() {
  const capital = await input("Capital?", 1000)
  const years = Number(await choose("Years?", ["5", "10", "20"]))
  const result = capital * 1.03 ** years
  print(`After ${years} years:`, result.toFixed(2))
  return result
}

// Helper function (starts with _, does not become a command)
function _round(x, digits) {
  const f = 10 ** digits
  return Math.round(x * f) / f
}
```

<!-- module: app -->
## Apple Intelligence in the app

The app's editor has its own AI help (Apple Intelligence on the device, ✨ menu: create function, fix error, explain,
help comment). It gets a short version of these rules (`ScriptAssistantPrompt.instructions`) and only one function
as context. For longer scripts or several functions at once, use this guide.
<!-- /module -->

## Checklist before answering

- [ ] Every command function has a valid, non-reserved name (no HP 48 command like `sum`, `max`, `fact`).
- [ ] Parameter order = stack order (last parameter = level 1).
- [ ] Several results as a flat array; lists/vectors/units via `rpl.run`.
- [ ] No own approximation where a calculator command exists (ROOT, SOLVE, ∫, Σ, ∂, PROOT, statistics, finance).
- [ ] Angles with `rpl.sin` etc. if the calculator's angle mode should apply.
- [ ] Output with `print`, not `console.log`. No `fetch`, `setTimeout`, `import`.
- [ ] Dialogs only in an `async function` with `await`.
- [ ] Straight quotes `"` `'` (typographic ones are converted, but only in code).
- [ ] A doc comment `/** … */` above each command function with a description, `@stack`, `@example` and, for
      long names, `@label`.
