# Your Own Commands with JavaScript – Guide for RPL Calculator

With scripts you extend the calculator with your own commands. You write a small function in JavaScript, and you
can use it like any other command: in the PRG menu, on the command line, in RPL programs and as a favorite. This
guide assumes **no programming knowledge**.
(German version: [Skripte-Anleitung.md](Skripte-Anleitung.md))

> **RPL Plus:** running and editing scripts, games and Apple Intelligence in the editor are part of the one-time
> in-app purchase “RPL Plus” (Settings → RPL Plus, with Family Sharing). Without Plus you can view all scripts,
> including the examples, but not run or change them.

**Contents**

1. [Quick start](#1-quick-start)
2. [Managing scripts](#2-managing-scripts)
3. [Introduction to JavaScript](#3-introduction-to-javascript)
4. [How scripts work with the calculator](#4-how-scripts-work-with-the-calculator)
5. [All functions available to scripts](#5-all-functions-available-to-scripts)
6. [Using calculator commands in scripts](#6-using-calculator-commands-in-scripts)
7. [Examples](#7-examples)
8. [Finding errors and limits](#8-finding-errors-and-limits)
9. [Having an AI write scripts](#9-having-an-ai-write-scripts)

---

## 1. Quick start

1. Open the scripts: press **⇧**, then the **VAR/PRG** key → **Edit Scripts…** (or in the “…” menu of the
   favorites bar under PRG).
2. Tap **+** → **New Script** and enter a name (empty keeps “Untitled”); the script opens right away in the editor.
   It starts with a template: a small function `newFunction` (doubles x)
   with a help comment and explanations. Adapt it or replace it.
3. Type for example:
   ```js
   // Area of a circle: 5 circle → 78.54
   function circle(r) {
     return Math.PI * r * r
   }
   ```
4. Below the editor you see `circle (1)` – the command is ready (the number is how many values it takes from the
   stack).
5. Back in the calculator: enter `5`, then choose **PRG → Scripts → circle** or type `circle` on the command line.
   The stack now shows `78.5398…`.

---

## 2. Managing scripts

- **Script list:** Every script is a file (`.js`). Folders group scripts. The circle on the left turns a script
  **off** (its commands disappear) or back **on**.
- **Actions:** swipe left (delete, duplicate), long press (rename, move, share, delete), **+** at the top (new
  script, new folder, import).
- **Location:** The scripts are in the Files app in the folder **RPL Calculator**. At the bottom of the list you can
  turn on **iCloud Drive** – then they are the same on all your devices and you can also edit them on a Mac.
- **Opening from elsewhere:** long-press a `.js` file in the Files app → **Share** → **RPL Calculator**.
- **All enabled scripts work together:** a function from one script can be used in another. If two scripts use
  the same function name, the later one counts (the list shows a hint).

**The editor** colours the code (keywords, texts, numbers, comments, calculator commands), indents new lines
automatically and has a bar above the keyboard with `{ } ( ) [ ] ; = =>` and more characters. While you type, the bar
also suggests completions in front of them: after `rpl.`, `Math.`, `g.` and `input.` their members, after two letters
names from your scripts, global functions and keywords, inside `rpl.run("…")` calculator commands and after `@` in a
doc comment `label`, `stack`, `example`. A tap completes the word (functions with `()` and the cursor inside); on a
hardware keyboard **Tab** takes the first suggestion. When there is an
error, the line is highlighted in red; tapping the error message jumps there. The magnifying glass at the top opens
the search.

---

## 3. Introduction to JavaScript

JavaScript is a widely used programming language. For calculator commands you only need a small part of it.

### 3.1 Comments

Everything after `//` up to the end of the line is a comment – a note for you that isn't executed. Longer comments
go between `/*` and `*/`.

```js
// This is a comment
/* So is this,
   over several lines */
```

### 3.2 Values and variables

A **variable** is a named storage place. With `const` you set a value that doesn't change any more; with `let` one
that you want to change later.

```js
const g = 9.81        // number
let count = 0         // number, changed later
count = count + 1     // now 1
const name = "Anna"   // text (in "…" or '…')
const done = true     // truth value: true or false
```

The most important **data types**:

| Type | Examples |
|---|---|
| number (`number`) | `3`, `-2.5`, `1e6` (= 1,000,000), `Infinity`, `NaN` (invalid) |
| text (`string`) | `"Hello"`, `'World'`, `` `Result: ${x}` `` (template with an inserted value) |
| truth value (`boolean`) | `true`, `false` |
| list (`Array`) | `[1, 2, 3]`, `["a", "b"]`; access with `list[0]` (first element), length `list.length` |
| object | `{ re: 1, im: 2 }`; access with `z.re` |
| big integer (`BigInt`) | `255n` (for binary integers) |

### 3.3 Calculating

```js
1 + 2        // 3
7 - 10       // -3
3 * 4        // 12
7 / 2        // 3.5
7 % 2        // 1  (remainder of the division)
2 ** 10      // 1024 (power)
(1 + 2) * 3  // 9  (parentheses first)
```

Mathematical functions are provided by the **`Math`** object:

| Expression | Meaning |
|---|---|
| `Math.sqrt(x)`, `Math.cbrt(x)` | square root, cube root |
| `Math.abs(x)` | absolute value |
| `Math.round(x)`, `Math.floor(x)`, `Math.ceil(x)`, `Math.trunc(x)` | round, round down, round up, truncate |
| `Math.min(a, b, …)`, `Math.max(a, b, …)` | smallest, largest value |
| `Math.exp(x)`, `Math.log(x)`, `Math.log10(x)`, `Math.log2(x)` | eˣ, ln, log₁₀, log₂ |
| `Math.sin(x)`, `Math.cos(x)`, `Math.tan(x)`, `Math.atan2(y, x)` … | trigonometric functions **in radians** (for degrees: `rpl.sin` etc., see section 5) |
| `Math.hypot(a, b)` | √(a² + b²) |
| `Math.PI`, `Math.E` | π, e |
| `Math.random()` | random number between 0 and 1 |

Texts and numbers: `Number("3.5")` turns text into a number, `x.toFixed(2)` gives a number with two decimals as
text, `String(x)` turns a number into text.

### 3.4 Comparisons and decisions

```js
x > 0      // greater
x >= 0     // greater or equal
x === 0    // equal (always use three equals signs)
x !== 0    // not equal
a && b     // and
a || b     // or
!a         // not
```

With **`if`** you decide what happens:

```js
if (x < 0) {
  return -x
} else if (x === 0) {
  return 0
} else {
  return x
}
```

Short form for choosing between two values: `const magnitude = x < 0 ? -x : x`.

### 3.5 Loops

A **loop** repeats statements.

```js
// for: counts from 1 to 10
let sum = 0
for (let i = 1; i <= 10; i++) {
  sum += i            // short for: sum = sum + i
}

// for … of: goes through all elements of a list
for (const value of [3, 5, 7]) {
  sum += value
}

// while: repeats as long as the condition holds
let n = 100
while (n > 1) {
  n = n / 2
}
```

### 3.6 Functions

A **function** is a named piece of code with inputs (**parameters**) and a result (**`return`**).

```js
function square(x) {
  return x * x
}

function average(a, b) {
  return (a + b) / 2
}
```

Functions can call other functions: `return square(a) + square(b)`.

You can also write short functions as **arrow functions**, e.g. inside another function:
`const double = (x) => 2 * x`. But only functions that start with `function` become calculator commands.

### 3.7 Working with lists

```js
const values = [4, 8, 15, 16, 23, 42]
values.length                          // 6
values[0]                              // 4
values.push(99)                        // append at the end
values.map((x) => x * 2)               // [8, 16, 30, …] double every element
values.filter((x) => x > 10)           // [15, 16, 23, 42, …] only the large ones
values.reduce((s, x) => s + x, 0)      // sum of all elements
values.sort((a, b) => a - b)           // sort ascending
Math.max(...values)                    // largest element
```

### 3.8 Raising and catching errors

With `throw` you stop with your own message; with `try … catch` you catch errors:

```js
if (x < 0) throw new Error("x must be positive")

try {
  risky()
} catch (error) {
  print("That didn't work:", error.message)
}
```

### 3.9 Waiting for the user: `async` and `await`

For dialogs (input, choice, message) the function has to **wait** until you have answered. For this you write
`async` before `function` and `await` before the dialog:

```js
async function greeting() {
  const name = await input("What's your name?", "")
  await alert(`Hello ${name}!`)
}
```

---

## 4. How scripts work with the calculator

### 4.1 Which functions become commands?

- Every function defined at the **top level** with `function` (or `async function`).
- The name must start with a **letter** and may contain letters, digits and `_`.
- **Helper functions** that shouldn't become commands start with `_`: `function _round(x) { … }`.
- If a function has the name of a calculator command (e.g. `sin`, `max`, `sum`, `size`, `mean`, `fact`), it can
  only be called from the PRG menu – on the command line the built-in command wins. The editor points this out.

### 4.2 Values from the stack: the parameters

The function takes **as many values from the stack as it has parameters**. The order is the same as in RPN: the
**last** parameter is what's at the bottom of the stack (level 1, “x”), the one before it is level 2 (“y”), and so
on.

```js
// 10 ENTER 3 minus → 7   (a = 10 from level 2, b = 3 from level 1)
function minus(a, b) {
  return a - b
}
```

If there are fewer values on the stack, the calculator reports “Too Few Arguments”.
Parameters with a default value (`function f(a, b = 2)`) aren't taken from the stack.

### 4.3 Results on the stack: `return`

- `return value` puts one value on the stack.
- `return [a, b]` puts **several** values on the stack (first `a`, then `b` – `b` is in level 1 afterwards).
- Without `return` nothing is put on the stack.
- If an error occurs, the stack stays **exactly as before** – nothing is lost.

### 4.4 How values arrive

| On the stack | In the script | Returned, it becomes |
|---|---|---|
| number `3.5` | number `3.5` | number |
| binary integer `# FFh` | BigInt `255n` | binary integer |
| complex number `(1, 2)` | object `{ re: 1, im: 2 }` | complex number |
| name `'A'` | text `"A"` | a text that is a valid name becomes a **name** |
| text `"Hello World"` | text | any other text becomes a **text object** |
| `true` / `false` | – | `1` / `0` |
| list `{ 1 2 3 }` | array `[1, 2, 3]` | an array puts its elements on the stack **one by one** |
| vector `[1 2 3]` | array `[1, 2, 3]` | (as above) |
| matrix `[[1 2][3 4]]` | array of rows `[[1, 2], [3, 4]]` | – |
| tagged `:Length:5` | only the value `5` | – |
| unit, expression, program | its text, e.g. `"9.81_m/s^2"`, `"'X^2+1'"` | text |

You create lists, vectors, matrices, units and expressions as a **result** with `rpl.run` (section 6).

### 4.5 Where you can use script commands

- **Scripts menu (JS)**: all functions grouped by script file, plus “Edit Scripts…”. Reach it via **… → Scripts**
  or put it on a favorite key (“Add to Favorites” in the menu).
- **PRG menu → Scripts** (the same list) – dialogs work from these menus, favorite keys and the command line.
- **A single function as a favorite key:** set its star under **Favorite Functions** in the Scripts menu (or in
  **Edit Favorites → Script Functions**).
- **Command line:** just type the name, e.g. `5 circle`.
- **RPL programs:** `« 5 circle 2 * »`.
- **Favorites bar** and **program entry** with the keypad (⇧−).
- Every call is **one UNDO step**.

### 4.6 Help and short name

A `/** … */` comment **directly above** a function is its help – just like the built-in keys:

```js
/**
 * Area of a circle from its radius.
 * @label CIRC
 * @stack r → area
 * @example 5 circle → 78.54
 */
function circle(r) {
  return Math.PI * r * r
}
```

| Entry | Effect |
|---|---|
| free text | description on the help card; the first paragraph is the subtitle in the Scripts menu and the command search (a blank line starts a new paragraph) |
| `@label` | short name on the favorite key (at most 8 characters); without it the key shows the function name |
| `@stack` | stack diagram; without it one is built from the parameters (`r → result`) |
| `@example` | example line |

Other tags such as `@param` or `@returns` do no harm, they are ignored. The help card appears on a **long press** on
the function's favorite key and via ⓘ in the **command search** (script functions have their own section there,
searchable by name, short name and description).

The short name is **only the label** – the function is still called by its name (`5 circle`), so a short name can
never clash with a calculator command.

---

## 5. All functions available to scripts

Besides normal JavaScript these functions are available.

### Stack

#### `rpl.push(value, …)`
Puts one or more values on the stack. An array is split into its elements.
```js
rpl.push(1, 2, 3)          // three levels
rpl.push({ re: 0, im: 1 }) // complex number i
```

#### `rpl.pop()`
Takes level 1 from the stack and returns it. On an empty stack: error “Too Few Arguments”.
```js
const x = rpl.pop()
```

#### `rpl.depth()`
Number of levels on the stack.
```js
// Sum of the whole stack
function sumStack() {
  let s = 0
  while (rpl.depth() > 0) s += rpl.pop()
  return s
}
```

### Running calculator commands

#### `rpl.run(text)`
Runs `text` as if you had typed it on the command line – all commands, programs and variables of the calculator.
The results **stay on the stack**.
```js
rpl.run("2 3 +")        // puts 5 on the stack
rpl.run("{ 3 1 2 } SORT")
```

#### `rpl.run(text, value, …)`
First puts the values on the stack, then runs `text` and **returns the result (level 1)** – like a function. The
command should use exactly the values passed; anything else it leaves behind stays on the stack.
```js
const w = rpl.run("√", 2)          // 1.41421…
const s = rpl.run("+", 3, 4)       // 7
const n = rpl.run("COMB", 49, 6)   // 13983816
```

### Trigonometry in the angle mode

#### `rpl.sin(x)`, `rpl.cos(x)`, `rpl.tan(x)`, `rpl.asin(x)`, `rpl.acos(x)`, `rpl.atan(x)`
Calculate like the keys in the current mode (DEG, RAD or GRAD). `Math.sin` & co. always use radians.
```js
// Grade in percent for an angle: 45 grade → 100 (in DEG mode)
function grade(angle) {
  return rpl.tan(angle) * 100
}
```

### Variables

#### `rpl.store(name, value)`
Stores a value in a variable of the current directory (like `STO`). The name must be a valid variable name.
```js
rpl.store("RADIUS", 5)
```

#### `rpl.recall(name)`
Reads a variable (like `RCL`; searched from the current directory up to HOME). If it doesn't exist: error
“Undefined Name”.
```js
const r = rpl.recall("RADIUS")
```

### Output and dialogs

#### `print(value, …)` (also `rpl.print`)
Writes a line in the message area above the stack and in the console below the editor. Several values are separated
by spaces, lists and objects are shown as JSON. (`console.log` doesn't show up in the app.)
```js
print("Result:", x.toFixed(3))
```

#### `await input(prompt, default)` (also `rpl.input`)
Shows an input field. The answer is read like the command line: `3` becomes a number, `(1, 2)` the object
`{ re, im }`, `'A'` the name `"A"`; anything else comes back as text.
```js
const mass = await input("Mass in kg?", 70)
```

#### `await choose(prompt, options)` (also `rpl.choose`)
Shows a choice and returns the chosen text.
```js
const shape = await choose("Shape?", ["Circle", "Square"])
```

#### `await form(title, fields)` (also `rpl.form`)
Asks for several values at once in a form. Each field is a text (the label) or an object `{ label, value, help }`
with a default and a help text. The result is an array with one value per field, read like `input`; empty fields
are `null`.
```js
const [amount, rate, years] = await form("Loan", [
  "Amount",
  { label: "Interest %", value: 3, help: "per year" },
  { label: "Years", value: 10 }
])
```

**Tip:** a function with a form should take no values from the stack – no parameters, or only parameters with a
default value (`async function gas(p = null)`), because those aren't taken from the stack. Otherwise it stops with
“Too Few Arguments” on an empty stack before the form appears. Prefill the fields with `value` instead.

#### Live forms: results right in the form
If you pass `form` an object with `update` and/or `solve` as third argument, the form calculates while you type:

- `update(values, changed)` runs when the form opens and after every change of a field. `values` are the values of
  all fields (read like `input`, empty fields `null`), `changed` is the index of the changed field (`null` when the
  form opens). Return the new values: as an array by index or as an object by label, e.g. `{ Sum: a + b }`;
  `undefined` leaves a field unchanged, `null` clears it. The field you are typing in is never overwritten.
- `solve(values, index)` belongs to the **=** button next to fields with `solve: true` and returns the new value
  of field `index`; `update` runs afterwards.
- Fields with `output: true` only show what `update` calculates; they can't be edited.
- Calculated numbers appear in the calculator's display format (e.g. 2 FIX). As long as a field shows the
  calculated value, `update`, `solve` and the result of `form` get it at full precision.
- The two functions must not be `async`. An error in them doesn't end the script; it appears in red below the
  form. `rpl.run` and friends work, but changes to the stack and variables are discarded afterwards.

Example: a loan calculator like the calculator's finance solver. The **=** button next to a field calculates it from
the others; the total interest is always shown below.
```js
function tvmBalance(n, i, pv, pmt, fv) {
  if (i === 0) return pv + pmt * n + fv
  const q = Math.pow(1 + i, n)
  return pv * q + pmt * (q - 1) / i + fv
}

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
      const f = r => tvmBalance(n, r / 1200, pv, pmt, fv)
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
```

#### `await alert(message)` (also `rpl.alert`)
Shows a message with OK and waits for it.
```js
await alert("Done!")
```

**Important about dialogs:** they only work in an `async function` with `await` and only when you call the function
**directly** (PRG menu or command line). From an RPL program the calculator reports “Script Needs Input; Run It
Directly”. If you tap **Cancel**, the function ends without changing the stack. While a dialog is open, the keypad
is locked.

### Games

#### `await game(options)` (also `rpl.game`)
Starts a simple real-time game. The playing field replaces the stack and the favorites bar; the keypad stays
usable below it. About 60 times a second the app calls `update(dt, input)` (game logic, `dt` = seconds since the
last frame, at most 0.1) and then `draw(g)` (drawing). `end(value)` ends the game; `game` then returns `value`,
and with `return` it goes on the stack. ✕ cancels the game and leaves the stack unchanged.

| Option | Meaning |
|---|---|
| `width`, `height` | size of the playing field in your own units (default 100 × 100); it is scaled to fit the available space, origin at the top left |
| `background` | background colour (default `"black"`) |
| `controls` | `true` shows a D-pad and the buttons A/B |
| `fullScreen` | `true`: the playing field uses the whole screen and covers the keypad (control it by tapping, dragging, the D-pad and A/B); without it the keypad stays usable below |
| `update(dt, input)` | game logic per frame |
| `draw(g)` | drawing per frame |

**Drawing** with `g`: `g.clear(color)` (erase everything, optionally a new background colour), `g.rect(x, y, w, h, color)`,
`g.circle(x, y, r, color)`, `g.line(x1, y1, x2, y2, color, width)` and `g.text(text, x, y, { size, color, align })`
(`align`: `"left"`, `"center"`, `"right"`; emoji like `"🍎"` work too). Colours are CSS names (`"red"`, `"orange"`,
`"skyblue"` …) or `"#rgb"`, `"#rrggbb"`, `"#rrggbbaa"`; white if omitted.

**Input** with `input`:
- `input.tap`: `{ x, y }` if the field was tapped in this frame, otherwise `null`.
- `input.touch`: `{ x, y }` while a finger is on the field (dragging).
- `input.down(name)`: button held; `input.pressed(name)`: pressed in this frame. Names: `"up"`, `"down"`,
  `"left"`, `"right"`, `"a"`, `"b"`.
- Calculator keys count as pressed for one frame (they can't be held): 8/4/6/2 as directions, ENTER as `"a"`,
  ⌫ as `"b"`, and also under their own name (`"7"`, `"SIN"`, `"ENTER"`, `"BACKSPACE"`).

```js
async function catchApples() {
  let x = 50, y = 0, score = 0, misses = 0
  return await game({
    width: 100, height: 150, background: "#103020", controls: true,
    update(dt, input) {
      if (input.touch) x = input.touch.x
      if (input.down("left")) x -= 60 * dt
      if (input.down("right")) x += 60 * dt
      y += 40 * dt
      if (y >= 140) {
        if (Math.abs(50 - x) < 14) score += 1; else misses += 1
        if (misses >= 3) end(score)
        y = 0
      }
    },
    draw(g) {
      g.clear()
      g.text("🍎", 50, y - 8, { size: 12, align: "center" })
      g.rect(x - 12, 140, 24, 6, "orange")
      g.text(`${score}`, 4, 4, { size: 10 })
    }
  })
}
```

Like dialogs, `game` only works when the function is called directly. An error in `update` or `draw` ends the game
with a message; each frame may use at most 100,000 loop iterations. The game pauses while the app is in the
background. A complete game is in the example script (`catchApples`).

---

## 6. Using calculator commands in scripts

With `rpl.run` **every command** of the calculator is available to you. You find the names in the command search
(magnifying glass) or on the help card of every key (long press). Some typical uses:

```js
// Return a list: 3 squares → { 1 4 9 }
function squares(n) {
  for (let i = 1; i <= n; i++) rpl.push(i * i)
  rpl.run(`${n} →LIST`)
}

// Return a vector: 2 multiples3 → [2 4 6]
function multiples3(x) {
  rpl.push(x, 2 * x, 3 * x)
  rpl.run("3 →ARRY")
}

// Matrix: 1 2 3 4 matrix22 → [[1 2][3 4]]
function matrix22(a, b, c, d) {
  rpl.run(`[[${a} ${b}][${c} ${d}]]`)
}

// With a unit: 100 speed → 27.78_m/s (from km/h)
function speed(kmh) {
  rpl.run(`${kmh}_km/h 1_m/s CONVERT`)
}

// Solve an equation with ROOT: 2 sqrtNum → 1.41421…
function sqrtNum(a) {
  return rpl.run("→ a « 1 'X^2-a' ROOT »", a)
}

// Integral: 0 1 area → 0.3333 (∫ x² from 0 to 1)
function area(a, b) {
  return rpl.run("'X^2' ∫", a, b)
}
```

Notes:
- Prefer the calculator's commands (ROOT, SOLVE, ∫, Σ, ∂, PROOT, statistics, finance) to your own approximation
  with loops – they are tested and handle difficult cases. A value that appears inside an expression goes in as a
  local variable: `rpl.run("→ a « 1 'X^2-a' ROOT »", a)` puts `a` on the stack, `→ a « … »` takes it, and no
  global variable is left behind.
- `rpl.run` uses the command line spellings: `√` or `SQRT`, `→LIST` or `->LIST`, `Σ` or `SIGMA`.
- Build texts for `rpl.run` with backticks (`` ` ``) when you insert values: `` `${x} ${y} +` ``.
- An error of a command (e.g. division by 0) is reported as a JavaScript error and can be caught with
  `try … catch`.

---

## 7. Examples

```js
// Body mass index: 70 ENTER 1.75 bmi → 22.86
function bmi(kg, meters) {
  return kg / meters ** 2
}

// Price including 20 % VAT: 100 gross → 120
function gross(net) {
  return net * 1.2
}

// Factorial with a loop: 5 factorial → 120
function factorial(n) {
  let result = 1
  for (let i = 2; i <= n; i++) result *= i
  return result
}

// Greatest common divisor: 84 ENTER 36 gcd → 12
function gcd(a, b) {
  while (b !== 0) [a, b] = [b, a % b]
  return Math.abs(a)
}

// Solutions of a·x² + b·x + c = 0 (also complex): 1 ENTER 2 ENTER 5 quadratic → (-1, 2) (-1, -2)
function quadratic(a, b, c) {
  const d = b * b - 4 * a * c
  if (d >= 0) {
    const w = Math.sqrt(d)
    return [(-b + w) / (2 * a), (-b - w) / (2 * a)]
  }
  const re = -b / (2 * a)
  const im = Math.sqrt(-d) / (2 * a)
  return [{ re, im }, { re, im: -im }]
}

// Absolute value of a complex number: (3, 4) cabs → 5
function cabs(z) {
  return Math.hypot(z.re, z.im)
}

// Mean and standard deviation of a list: { 2 4 4 4 5 5 7 9 } keyFigures → 5 2.14
function keyFigures(list) {
  const n = list.length
  const mean = list.reduce((s, x) => s + x, 0) / n
  const variance = list.reduce((s, x) => s + (x - mean) ** 2, 0) / (n - 1)
  return [mean, Math.sqrt(variance)]
}

// Prime test: 97 isPrime → 1 (true)
function isPrime(n) {
  if (n < 2) return false
  for (let t = 2; t * t <= n; t++) {
    if (n % t === 0) return false
  }
  return true
}

// Binary integer: number of set bits: #FFh countBits → 8
function countBits(x) {
  let count = 0
  while (x > 0n) {
    count += Number(x & 1n)
    x >>= 1n
  }
  return count
}

// Compound interest with a dialog (call it from the PRG menu)
async function compound() {
  const capital = await input("Capital?", 1000)
  const rate = await input("Interest rate in %?", 3)
  const years = Number(await choose("Years?", ["5", "10", "20"]))
  const result = capital * (1 + rate / 100) ** years
  print(`${capital} at ${rate} % for ${years} years:`, result.toFixed(2))
  return result
}

// Helper function (doesn't become a command because it starts with _)
function _round(x, digits) {
  const factor = 10 ** digits
  return Math.round(x * factor) / factor
}

// Uses the helper function: 3.14159 round2 → 3.14
function round2(x) {
  return _round(x, 2)
}
```

---

## 8. Finding errors and limits

**Typical errors**

| Message / behaviour | Cause and remedy |
|---|---|
| red line, “Line 3: SyntaxError …” | a typo in the code, e.g. a missing `}` or `)`. Tapping the message jumps to the line. |
| “Too Few Arguments” | there are fewer values on the stack than the function has parameters. |
| “Bad Argument Type” | the result can't be put on the stack (e.g. a list inside a list) or a value has the wrong type. |
| result `NaN` | invalid calculation, e.g. `Math.sqrt(-1)` or text instead of a number – use `Number(…)`. |
| “Interrupted” | endless loop: after 1,000,000 loop iterations per call the calculator stops. |
| command missing from the menu | the name starts with `_`, it isn't a top-level `function …`, or the script is turned off or has an error. |
| command does something else on the command line | the name is a built-in command (e.g. `max`) – rename the function. |
| “Script Needs Input; Run It Directly” | a dialog was called from an RPL program – start the function directly. |

**Tips**
- Print intermediate values with `print(…)`; they appear in the console below the editor.
- Quotes: the iOS keyboard often inserts “typographic” characters (`“ ” ’`). That doesn't matter – they are turned
  into `"` and `'` automatically when the script runs.
- Top-level `const` constants are shared by all scripts. Using the same name in two scripts causes an error – move it
  into a function or rename it.

**What scripts can't do** (for security reasons)
- no internet (`fetch`), no files, no timers (`setTimeout`), no `import` of other files;
- no dialogs from RPL programs;
- scripts don't run in the background: a very long RPL program that moves to the background can no longer call
  script commands.

---

## 9. Having an AI write scripts

You can have an AI (e.g. ChatGPT or Claude) write commands for you. First give it the file
**[Scripting-Guide-AI.md](Scripting-Guide-AI.md)**, then describe what you want, for example:

> “Write a command that calculates the power and the resistance from voltage and current on the stack.”

Copy the code into a new script and try it. If something doesn't work, give the AI the error message from the
editor.

### Apple Intelligence in the editor

On devices with Apple Intelligence the editor has an ✨ **Apple Intelligence** menu at the top. The model runs on the
device, offline, and your code never leaves it:

- **Create Function…**: describe what the function should do. The field is prefilled with a template
  (**Calculate:**, **Inputs (from the stack):**, **Result:**), e.g. “body mass index” / “weight in kg, height in m” / “BMI”. The
  suggestion and its help comment are checked (does it load without errors? does the name hide a calculator command
  or an existing function?) and improved once automatically if there's an error. **Insert** adds it after the
  function at the cursor.
- **Fix Error**: on a load error (also via **Fix** next to the error message) the model suggests a correction of the
  affected function; **Replace** applies it.
- **Explain Function** or **Explain Selection**: describes the function at the cursor or the selected code.
- **Add Help Comment**: writes `/** … @label @stack @example */` above the function at the cursor.

Nothing changes until you tap, and every suggestion can be edited like code you wrote yourself. The on-device model
sees only one function at a time and can make mistakes – check the code before you run it. For larger scripts an
external AI with the AI guide still helps.
