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
   „Interrupted“. Verschachtelte Aufrufe Skript → RPL → Skript höchstens 30 tief.

8. **Hilfe als Doc-Kommentar** direkt über der Funktion (nur Leerraum dazwischen):
   `/** Beschreibung … @label KURZ @stack a b → c @example 3 4 name → 5 */`, jede Angabe in einer eigenen Zeile.
   Der freie Text ist die Beschreibung (erster Absatz = Untertitel im Menü), `@label` der Kurzname der
   Favoritentaste (höchstens 8 Zeichen, nur Beschriftung – aufgerufen wird mit dem Funktionsnamen), `@stack` das
   Stack-Diagramm (sonst aus den Parametern), `@example` ein Beispiel. Andere Tags werden ignoriert.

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
| `await form(titel, felder)` / `rpl.form` | Formular mit mehreren Feldern; Feld = Text (Beschriftung) oder `{ label, value, help }`; liefert ein Array mit einem Wert je Feld (gelesen wie `input`, leere Felder `null`), z.B. `const [a, b] = await form("Titel", ["a", { label: "b", value: 2 }])`; Live-Formulare siehe unten |

- Fehler aus `rpl.*` werden als JavaScript-Ausnahme geworfen und lassen sich mit `try { … } catch (e) { … }`
  abfangen (`e.message` enthält die Meldung des Rechners).
- `input`, `choose`, `alert`, `form` funktionieren nur in `async`-Funktionen mit `await` **und** nur, wenn der Nutzer
  die Funktion direkt aufruft (Skripte-Menü JS, PRG-Menü, Favoritentaste, Befehlszeile). Aus einem RPL-Programm oder `rpl.run` heraus führt eine
  Frage zum Fehler „Script Needs Input; Run It Directly“. Bricht der Nutzer ab, endet die Funktion ohne Änderung am Stack.
- **Eine Funktion, die ein `form` öffnet, nimmt keine Werte vom Stack:** keine Parameter oder nur solche mit
  Standardwert (`function gas(p = null)`; die zählen nicht). Sonst bricht sie bei leerem Stack mit „Too Few Arguments“
  ab, bevor das Formular erscheint. Felder stattdessen mit `value` vorbelegen, z.B. aus einer Variablen:
  `let v = null; try { v = rpl.recall("V") } catch (e) {}`. Das Ergebnis kommt wie gewohnt mit `return` auf den Stack.
<!-- module: forms -->
- **Live-Formular:** Felder auch mit `output: true` (nur Anzeige) bzw. `solve: true` (=-Taste); drittes Argument
  `{ update(werte, geändert), solve(werte, index) }` (synchron, nicht `async`): `update` läuft beim Öffnen
  (`geändert` = `null`) und nach jeder Änderung und gibt neue Werte zurück (Array nach Index oder Objekt nach
  Beschriftung, `undefined` = unverändert, `null` = leer; das Feld, in dem getippt wird, bleibt), `solve` gibt den Wert
  des Felds `index` zurück (danach `update`); Fehler darin erscheinen im Formular und beenden das Skript nicht;
  Stack-/Variablenänderungen in den Rückrufen werden verworfen; berechnete Zahlen werden im Anzeigeformat gezeigt,
  aber exakt weitergegeben.
<!-- /module -->
- Skripte laufen nicht im Hintergrund: Ein langes RPL-Programm, das in den Hintergrund wechselt, kann keine
  Skriptfunktionen aufrufen.

<!-- module: games -->
## Spiele mit `game`

`return await game({ width, height, background, controls, fullScreen, update(dt, input), draw(g) })` in einer `async function`
startet ein Echtzeit-Spiel (ca. 60 Bilder/s, `dt` ≤ 0,1 s). Die Spielfläche (Standard 100 × 100 Einheiten, Ursprung
oben links, seitenrichtig skaliert) ersetzt Stack und Favoritenleiste; das Tastenfeld bleibt bedienbar.
- `fullScreen: true`: Spielfläche über den ganzen Bildschirm, Tastenfeld verdeckt (dann `controls: true` oder Tippen/Ziehen zur Steuerung).
- `end(wert)` beendet das Spiel; `game` liefert `wert` (kommt mit `return` auf den Stack). ✕ = Abbruch ohne Änderung.
- `g.clear(farbe?)`, `g.rect(x, y, b, h, farbe)`, `g.circle(x, y, r, farbe)`, `g.line(x1, y1, x2, y2, farbe, breite)`,
  `g.text(text, x, y, { size, color, align })`; Farben CSS-Namen oder `#rgb`/`#rrggbb`/`#rrggbbaa` (ungültig →
  Bad Argument Value), ohne Angabe weiß.
- `input.tap` (`{x, y}` oder `null`, ein Bild lang), `input.touch` (`{x, y}` beim Ziehen), `input.down(name)` (gehalten),
  `input.pressed(name)` (in diesem Bild gedrückt); Namen `up down left right a b` (Steuerkreuz mit `controls: true`).
  Rechnertasten sind nur ein Bild lang gedrückt: 8/4/6/2 = Richtungen, ENTER = `a`, ⌫ = `b`, außerdem `"7"`, `"SIN"` usw.
  Für dauerhafte Bewegung `down(...)` mit `dt` verwenden, für Rechnertasten zusätzlich `pressed(...)` mit festen Schritten.
- Zustand in Variablen der umgebenden Funktion halten. Pro Bild höchstens 100 000 Schleifendurchläufe; Fehler beenden
  das Spiel. Nur bei direktem Aufruf (nicht aus RPL-Programmen).

<!-- /module -->

## Befehle des Rechners über `rpl.run`

`rpl.run` versteht die komplette Befehlszeile: Zahlen, `(re, im)`, `#FFh`, `'NAME'`, `"Text"`, `{ … }`, `[ … ]`,
`« … »`, `'Ausdruck'`, `wert_einheit` und alle Befehle (HP-48-Namen, ASCII-Schreibweisen wie `->LIST`, `SQRT`
für √). Beispiele: `+ - * / ^ NEG ABS INV SQ √ XROOT EXP LN LOG ALOG SIN COS TAN`, `DUP DROP SWAP OVER ROT PICK
ROLL DEPTH CLEAR`, `STO RCL PURGE`, `→LIST LIST→ GET PUT SIZE SORT REVLIST ΣLIST`, `→ARRY ARRY→ DET INV TRN
IDN DOT CROSS`, `CONVERT UBASE UVAL`, `ROOT SOLVE ∫ Σ ∂ PROOT`, `Σ+ MEAN SDEV LR`, `DEG RAD n FIX STD HEX`.
Die vollständige Liste zeigt die Befehlssuche der App.

## Eingebaute Numerik zuerst

Der Rechner hat getestete numerische Verfahren. **Schreibe nie eine eigene Näherung** (Bisektion, Newton, Simpson,
Reihen, Schleifen über kleine Schritte) für etwas, das ein Rechnerbefehl kann – rufe den Befehl mit `rpl.run` auf:

| Aufgabe | Befehl (Stack vorher → nachher) |
|---|---|
| Nullstelle von f(X) nahe einem Startwert | `start 'f(X)' ROOT → x` (auch `'GL' 'X' start ROOT`) |
| Gleichung nach einer Variablen lösen | `'GL' 'X' SOLVE → x` (speichert das Ergebnis in X) |
| bestimmtes Integral | `a b 'f(X)' ∫ → Wert` |
| Summe über einen Index | `'I' anfang ende 'f(I)' Σ → Wert` |
| Ableitung beim aktuellen Wert von X | `'f(X)' 'X' ∂ → Wert` |
| Nullstellen / Wert eines Polynoms | `[an … a0] PROOT → [Nullstellen]`, `[an … a0] x PEVAL → p(x)` |
| Statistik, Verteilungen, Finanzen | `Σ+ MEAN SDEV LR`, `NDIST UTPN`, `TVMROOT AMORT NPV IRR%` |

Werte als **lokale Variablen** übergeben, mit `→ name « … »`: `rpl.run("→ a « … »", a)` legt `a` auf den Stack, das
Programm übernimmt ihn als lokale Variable, und `rpl.run` liefert Ebene 1. Es entstehen keine globalen Variablen. Eine
lokale Variable nicht `x` oder `X` nennen (das ist die unabhängige Variable des Ausdrucks).

```js
// Nullstelle mit ROOT: 2 kubikwurzel → 1.25992104989
function kubikwurzel(a) {
  return rpl.run("→ a « 1 'X^3-a' ROOT »", a)
}

// Integral mit ∫: 3 flaecheQuadrat → 9 (∫ x² von 0 bis b)
function flaecheQuadrat(b) {
  return rpl.run("→ b « 0 b 'X^2' ∫ »", b)
}

// Summe mit Σ: 4 quadratsumme → 30 (1² + … + n²)
function quadratsumme(n) {
  return rpl.run("→ n « 'I' 1 n 'I^2' Σ »", n)
}
```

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
  return rpl.run("→ a « 1 'X^2-a' ROOT »", a)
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

<!-- module: app -->
## Apple Intelligence in der App

Der Editor der App hat selbst eine KI-Hilfe (Apple Intelligence auf dem Gerät, ✨-Menü: Funktion erstellen, Fehler
beheben, erklären, Hilfe-Kommentar). Sie bekommt eine Kurzfassung dieser Regeln (`ScriptAssistantPrompt.instructions`)
und nur eine Funktion als Kontext. Für längere Skripte oder mehrere Funktionen auf einmal gilt diese Anleitung.
<!-- /module -->

## Checkliste vor der Ausgabe

- [ ] Jede Befehlsfunktion hat einen gültigen, nicht reservierten Namen (kein HP-48-Befehl wie `sum`, `max`).
- [ ] Parameterreihenfolge = Stack-Reihenfolge (letzter Parameter = Ebene 1).
- [ ] Mehrere Ergebnisse als flaches Array; Listen/Vektoren/Einheiten über `rpl.run`.
- [ ] Keine eigene Näherung, wo es einen Rechnerbefehl gibt (ROOT, SOLVE, ∫, Σ, ∂, PROOT, Statistik, Finanzen).
- [ ] Winkel mit `rpl.sin` usw., wenn der Winkelmodus des Rechners gelten soll.
- [ ] Ausgaben mit `print`, nicht `console.log`. Kein `fetch`, `setTimeout`, `import`.
- [ ] Dialoge nur in `async function` mit `await`.
- [ ] Gerade Anführungszeichen `"` `'` (typografische werden zwar umgewandelt, aber nur im Code).
- [ ] Über jeder Befehlsfunktion ein Doc-Kommentar `/** … */` mit Beschreibung, `@stack`, `@example` und bei
      langen Namen `@label`.
