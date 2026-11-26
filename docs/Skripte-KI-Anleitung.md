# Anleitung für KI-Assistenten: JavaScript-Skripte für RPL Calculator

> Diese Datei ist als Kontext für eine KI gedacht (ChatGPT, Claude, Copilot …). Füge sie in den Chat ein und
> beschreibe dann, welche Funktion du brauchst. Die KI soll sich **genau** an diese Regeln halten.
> (English version: [Scripting-Guide-AI.md](Scripting-Guide-AI.md))

## Rolle und Ziel

Du schreibst JavaScript-Funktionen für die iOS-App **RPL Calculator**, einen RPN-Rechner im Stil des HP 48.
Jede Funktion auf oberster Ebene eines Skripts wird in der App zu einem **Befehl**, der Werte vom Stack nimmt
und das Ergebnis auf den Stack legt. Liefere immer **vollständigen, sofort einfügbaren Code** in einem einzigen
Codeblock, mit einem kurzen Kommentar über jeder Funktion (Zweck und Beispiel `Eingabe → Ergebnis`).

## Laufzeitumgebung

- **JavaScriptCore** (die JavaScript-Engine von iOS), moderner Sprachstand (ES2020+): `let`/`const`,
  Pfeilfunktionen, Template-Strings, Destrukturierung, `class`, `Map`/`Set`, `BigInt`, `**`, `async`/`await`,
  `Promise`, `JSON`, `Math`, `Date`, `Intl`, `RegExp`.
- **Nicht vorhanden:** `fetch`, `XMLHttpRequest`, `setTimeout`/`setInterval`, `structuredClone`, `require`/`import`,
  Module, DOM, Dateizugriff, Netzwerk. `console.log` existiert, erscheint aber **nicht** in der App – verwende `print`.
- Skripte sind **reine Textdateien** (`.js`). Kein `export`, kein `import`. Alle eingeschalteten Skripte laufen in
  **einem gemeinsamen Kontext** nacheinander (Reihenfolge: Ordner, dann Dateiname). Funktionen früherer Skripte
  sind in späteren nutzbar; ein gleichnamiges `const`/`let` auf oberster Ebene in zwei Skripten ist ein Syntaxfehler.

## Regeln für Befehlsfunktionen

1. **Nur Funktionsdeklarationen auf oberster Ebene** (`function name(…) {}` oder `async function name(…) {}`)
   werden zu Befehlen. `const f = (…) => …`, Klassen und Methoden werden **nicht** erkannt.
2. **Name:** muss mit einem Buchstaben beginnen und darf nur Buchstaben, Ziffern und `_` enthalten (z.B.
   `kreis`, `zins2`, `flaeche_dreieck`). Namen, die mit `_` beginnen, werden **kein** Befehl → für Hilfsfunktionen
   verwenden (`function _hilfe() {}`).
3. **Keine Befehlsnamen des Rechners** verwenden (Groß-/Kleinschreibung egal), z.B. nicht `sin`, `max`, `sum`,
   `dup`, `size`, `get`, `put`, `mean`, `root`, `solve`, `plot`, `if`, `for`, `c`. Solche Funktionen sind nur über das
   Menü aufrufbar. Im Zweifel einen deutschen oder zusammengesetzten Namen wählen (`maximum3`, `mittelwert`).
4. **Parameter = Werte vom Stack.** Die Anzahl der Parameter (`function.length`) bestimmt, wie viele Werte
   genommen werden. Reihenfolge wie bei RPN: der **erste Parameter ist der tiefere Wert** (Ebene 2), der letzte ist
   Ebene 1 (x). `function minus(a, b) { return a - b }` → `10 ENTER 3 minus` → `7`.
   Parameter mit Vorgabewert (`b = 2`) und Rest-Parameter (`...r`) zählen **nicht** mit.
5. **Rückgabewert** kommt auf den Stack:
   - `undefined` (kein `return`) → nichts
   - ein **Array** → **mehrere Werte**, das erste Element zuerst (liegt danach am tiefsten)
   - verschachtelte Arrays sind **nicht** erlaubt (Fehler „Bad Argument Type“)
6. Bei einem Fehler (Ausnahme, Rechnerfehler) bleibt der **Stack unverändert** – ein Aufruf ist atomar.
7. **Schleifen:** höchstens 1 000 000 Durchläufe pro Aufruf (alle Schleifen zusammen), danach Abbruch
   „Interrupted“. Verschachtelte Aufrufe Skript → RPL → Skript höchstens 50 tief.

## Umwandlung der Werte

| Rechner (Stack) | in JavaScript | zurück auf den Stack |
|---|---|---|
| reelle Zahl `3.5` | `number` | `number` → reelle Zahl |
| Binärzahl `# FFh` | `BigInt` (`255n`) | `BigInt` → Binärzahl (negativ → Zweierkomplement) |
| komplexe Zahl `(1, 2)` | `{ re: 1, im: 2 }` | Objekt mit `re` und `im` → komplexe Zahl |
| Name `'A'` | `string` (`"A"`) | String, der ein gültiger Name ist → **Name** |
| Text `"Hallo Welt"` | `string` | String, der **kein** gültiger Name ist → **Text** |
| Wahrheitswert | – | `true`/`false` → `1`/`0` |
| Liste `{ 1 'A' (1, 2) }` | `Array` (`[1, "A", {re:1, im:2}]`) | Array → **mehrere Werte** (keine Liste!) |
| Vektor `[1 2 3]` | `Array` von Zahlen | (Array → mehrere Werte) |
| Matrix `[[1 2][3 4]]` | Array von Zeilen-Arrays | – (verschachtelt nicht möglich) |
| komplexer Vektor/Matrix | Array (von Arrays) aus `{re, im}` | – |
| beschriftetes Objekt `:x:5` | der Inhalt ohne Beschriftung (`5`) | – |
| Programm, Ausdruck, Einheit, Verzeichnis | **Quelltext als String** (`"'X^2+1'"`, `"9.81_m/s^2"`, `"« 1 + »"`) | String → Text (nicht wieder das Objekt) |

**Listen, Vektoren, Matrizen, Einheiten, Ausdrücke und Programme zurückgeben:** über `rpl.run` mit Quelltext oder
Befehlen erzeugen, z.B.
```js
rpl.push(1, 2, 3); rpl.run("3 →ARRY")      // Vektor [1 2 3]
rpl.push(1, 2, 3); rpl.run("3 →LIST")      // Liste { 1 2 3 }
rpl.run(`[[${a} ${b}][${c} ${d}]]`)        // Matrix aus Zahlen
rpl.run(`${wert}_m/s`)                     // Einheit
rpl.run("'X^2-2'")                         // algebraischer Ausdruck
```
Werte, die `rpl.run` ohne Argumente erzeugt, **bleiben auf dem Stack**; die Funktion gibt dann nichts zurück.

## Das Objekt `rpl` (und globale Funktionen)

| Aufruf | Wirkung |
|---|---|
| `rpl.push(...werte)` | legt Werte auf den Stack (Arrays werden aufgelöst) |
| `rpl.pop()` | nimmt Ebene 1 vom Stack und gibt sie zurück; leerer Stack → Fehler „Too Few Arguments“ |
| `rpl.depth()` | Anzahl der Stack-Ebenen |
| `rpl.run(text)` | führt `text` wie die Befehlszeile aus (alle Befehle, Programme, Variablen); Ergebnisse bleiben auf dem Stack, Rückgabe `undefined` |
| `rpl.run(text, ...argumente)` | legt die Argumente ab, führt `text` aus und **gibt Ebene 1 zurück** (wie eine Funktion): `rpl.run("√", 2)` → `1.414…`, `rpl.run("+", a, b)` |
| `rpl.sin(x)` `rpl.cos(x)` `rpl.tan(x)` `rpl.asin(x)` `rpl.acos(x)` `rpl.atan(x)` | Winkelfunktionen im **eingestellten Winkelmodus** (DEG/RAD/GRAD). `Math.sin` rechnet immer im Bogenmaß |
| `rpl.store(name, wert)` | speichert einen Wert in der Variablen `name` (aktuelles Verzeichnis); ungültiger Name → Fehler |
| `rpl.recall(name)` | liest eine Variable (sucht wie RCL vom aktuellen Verzeichnis bis HOME); fehlt sie → Fehler „Undefined Name“ |
| `print(...werte)` / `rpl.print` | gibt eine Zeile im Meldungsbereich und in der Konsole des Editors aus (Objekte als JSON) |
| `await input(frage, vorgabe)` / `rpl.input` | Eingabedialog; die Antwort wird wie die Befehlszeile gelesen: `3` → Zahl, `(1, 2)` → `{re, im}`, `'A'` → `"A"`, sonst der Text |
| `await choose(frage, ["a", "b"])` / `rpl.choose` | Auswahl; liefert den gewählten Text |
| `await alert(meldung)` / `rpl.alert` | Meldung mit OK |

- Fehler aus `rpl.*` werden als JavaScript-Ausnahme geworfen und lassen sich mit `try { … } catch (e) { … }`
  abfangen (`e.message` enthält die Meldung des Rechners).
- `input`, `choose`, `alert` funktionieren nur in `async`-Funktionen mit `await` **und** nur, wenn der Nutzer
  die Funktion direkt aufruft (PRG-Menü, Befehlszeile). Aus einem RPL-Programm oder `rpl.run` heraus führt eine
  Frage zum Fehler „Script Needs Input; Run It Directly“. Bricht der Nutzer ab, endet die Funktion ohne Änderung am Stack.
- Skripte laufen nicht im Hintergrund: Ein langes RPL-Programm, das in den Hintergrund wechselt, kann keine
  Skriptfunktionen aufrufen.

## Befehle des Rechners über `rpl.run`

`rpl.run` versteht die komplette Befehlszeile: Zahlen, `(re, im)`, `#FFh`, `'NAME'`, `"Text"`, `{ … }`, `[ … ]`,
`« … »`, `'Ausdruck'`, `wert_einheit` und alle Befehle (HP-48-Namen, ASCII-Schreibweisen wie `->LIST`, `SQRT`
für √). Beispiele: `+ - * / ^ NEG ABS INV SQ √ XROOT EXP LN LOG ALOG SIN COS TAN`, `DUP DROP SWAP OVER ROT PICK
ROLL DEPTH CLEAR`, `STO RCL PURGE`, `→LIST LIST→ GET PUT SIZE SORT REVLIST ΣLIST`, `→ARRY ARRY→ DET INV TRN
IDN DOT CROSS`, `CONVERT UBASE UVAL`, `ROOT SOLVE ∫ Σ ∂ PROOT`, `Σ+ MEAN SDEV LR`, `DEG RAD n FIX STD HEX`.
Die vollständige Liste zeigt die Befehlssuche der App.

## Muster

```js
// Fläche eines Dreiecks nach Heron: 3 ENTER 4 ENTER 5 heron → 6
function heron(a, b, c) {
  const s = (a + b + c) / 2
  return Math.sqrt(s * (s - a) * (s - b) * (s - c))
}

// Mittelwert und Standardabweichung einer Liste: { 1 2 3 4 } statistik → 2.5 1.29…
function statistik(liste) {
  const n = liste.length
  const mittel = liste.reduce((s, x) => s + x, 0) / n
  const varianz = liste.reduce((s, x) => s + (x - mittel) ** 2, 0) / (n - 1)
  return [mittel, Math.sqrt(varianz)]
}

// Komplexe Zahl quadrieren: (1, 2) cquad → (-3, 4)
function cquad(z) {
  return { re: z.re * z.re - z.im * z.im, im: 2 * z.re * z.im }
}

// Ergebnis als Vektor: 2 vielfache3 → [2 4 6]
function vielfache3(x) {
  rpl.push(x, 2 * x, 3 * x)
  rpl.run("3 →ARRY")
}

// Rechnerbefehle nutzen: Nullstelle von x² − a (Startwert 1): 2 wurzelNum → 1.414…
function wurzelNum(a) {
  rpl.store("A", a)
  return rpl.run("'X^2-A' 'X' 1 ROOT")
}

// Dialog: fragt nach Kapital und Laufzeit (nur über das PRG-Menü oder die Befehlszeile)
async function zinseszins() {
  const kapital = await input("Kapital?", 1000)
  const jahre = Number(await choose("Jahre?", ["5", "10", "20"]))
  const ergebnis = kapital * 1.03 ** jahre
  print(`Nach ${jahre} Jahren:`, ergebnis.toFixed(2))
  return ergebnis
}

// Hilfsfunktion (beginnt mit _, wird kein Befehl)
function _runden(x, stellen) {
  const f = 10 ** stellen
  return Math.round(x * f) / f
}
```

## Checkliste vor der Ausgabe

- [ ] Jede Befehlsfunktion hat einen gültigen, nicht reservierten Namen (kein HP-48-Befehl wie `sum`, `max`).
- [ ] Parameterreihenfolge = Stack-Reihenfolge (letzter Parameter = Ebene 1).
- [ ] Mehrere Ergebnisse als flaches Array; Listen/Vektoren/Einheiten über `rpl.run`.
- [ ] Winkel mit `rpl.sin` usw., wenn der Winkelmodus des Rechners gelten soll.
- [ ] Ausgaben mit `print`, nicht `console.log`. Kein `fetch`, `setTimeout`, `import`.
- [ ] Dialoge nur in `async function` mit `await`.
- [ ] Gerade Anführungszeichen `"` `'` (typografische werden zwar umgewandelt, aber nur im Code).
- [ ] Kurzer Kommentar mit Beispiel über jeder Funktion.
