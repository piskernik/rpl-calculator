# Eigene Befehle mit JavaScript – Anleitung für RPL Calculator

Mit Skripten erweiterst du den Rechner um eigene Befehle. Du schreibst eine kleine Funktion in JavaScript, und
schon kannst du sie wie jeden anderen Befehl verwenden: im PRG-Menü, in der Befehlszeile, in RPL-Programmen und
als Favorit. Diese Anleitung setzt **keine Programmierkenntnisse** voraus.
(English version: [Scripting-Guide.md](Scripting-Guide.md))

**Inhalt**

1. [Schnellstart](#1-schnellstart)
2. [Skripte verwalten](#2-skripte-verwalten)
3. [Einführung in JavaScript](#3-einführung-in-javascript)
4. [Wie Skripte mit dem Rechner zusammenarbeiten](#4-wie-skripte-mit-dem-rechner-zusammenarbeiten)
5. [Alle Funktionen für Skripte](#5-alle-funktionen-für-skripte)
6. [Rechnerbefehle in Skripten nutzen](#6-rechnerbefehle-in-skripten-nutzen)
7. [Beispielsammlung](#7-beispielsammlung)
8. [Fehler finden und Grenzen](#8-fehler-finden-und-grenzen)
9. [Skripte mit einer KI schreiben lassen](#9-skripte-mit-einer-ki-schreiben-lassen)

---

## 1. Schnellstart

1. Öffne die Skripte: **⇧** drücken, dann die Taste **VAR/PRG** → **Skripte bearbeiten…** (oder im „…“-Menü
   der Favoritenleiste unter PRG).
2. Tippe auf **+** → **Neues Skript**. Es öffnet sich der Editor.
3. Schreibe:
   ```js
   // Kreisfläche: 5 kreis → 78.54
   function kreis(r) {
     return Math.PI * r * r
   }
   ```
4. Unter dem Editor erscheint `kreis (1)` – der Befehl ist bereit (die Zahl ist die Anzahl der Werte, die er vom
   Stack nimmt).
5. Zurück im Rechner: `5` eingeben, dann **PRG → Skripte → kreis** wählen oder in der Befehlszeile `kreis`
   schreiben. Auf dem Stack steht `78.5398…`.

---

## 2. Skripte verwalten

- **Skriptliste:** Jedes Skript ist eine Datei (`.js`). Ordner fassen Skripte zusammen. Mit dem Kreis links
  schaltest du ein Skript **aus** (seine Befehle verschwinden) oder wieder **ein**.
- **Aktionen:** Wischen nach links (Löschen, Duplizieren), langes Drücken (Umbenennen, Verschieben, Teilen,
  Löschen), **+** oben (neues Skript, neuer Ordner, Importieren).
- **Speicherort:** Die Skripte liegen in der Dateien-App im Ordner **RPL Calculator**. Ganz unten in der Liste
  schaltest du **iCloud Drive** ein – dann sind sie auf allen deinen Geräten gleich und du kannst sie auch am Mac
  bearbeiten.
- **Von außen öffnen:** Eine `.js`-Datei in der Dateien-App lange drücken → **Teilen** → **RPL Calculator**.
- **Alle eingeschalteten Skripte arbeiten zusammen:** Eine Funktion aus einem Skript kannst du in einem anderen
  verwenden. Gibt es denselben Funktionsnamen in zwei Skripten, gilt der spätere (die Liste zeigt einen Hinweis).

**Der Editor** färbt den Code ein (Schlüsselwörter, Texte, Zahlen, Kommentare, Rechnerbefehle), rückt neue Zeilen
automatisch ein und hat über der Tastatur eine Leiste mit `{ } ( ) [ ] ; = =>` und weiteren Zeichen. Bei einem
Fehler wird die betroffene Zeile rot hinterlegt; ein Tipp auf die Fehlermeldung springt dorthin. Die Lupe oben
öffnet die Suche.

---

## 3. Einführung in JavaScript

JavaScript ist eine weit verbreitete Programmiersprache. Für Rechner-Befehle brauchst du nur einen kleinen Teil
davon.

### 3.1 Kommentare

Alles hinter `//` bis zum Zeilenende ist ein Kommentar – eine Notiz für dich, die nicht ausgeführt wird.
Längere Kommentare stehen zwischen `/*` und `*/`.

```js
// Das ist ein Kommentar
/* Das auch,
   über mehrere Zeilen */
```

### 3.2 Werte und Variablen

Eine **Variable** ist ein benannter Speicherplatz. Mit `const` legst du einen Wert fest, der sich nicht mehr
ändert; mit `let` einen, den du später ändern willst.

```js
const g = 9.81        // Zahl
let anzahl = 0        // Zahl, wird später verändert
anzahl = anzahl + 1   // jetzt 1
const name = "Anna"   // Text (in "…" oder '…')
const fertig = true   // Wahrheitswert: true oder false
```

Die wichtigsten **Datentypen**:

| Typ | Beispiele |
|---|---|
| Zahl (`number`) | `3`, `-2.5`, `1e6` (= 1 000 000), `Infinity`, `NaN` (ungültig) |
| Text (`string`) | `"Hallo"`, `'Welt'`, `` `Ergebnis: ${x}` `` (Template mit eingesetztem Wert) |
| Wahrheitswert (`boolean`) | `true`, `false` |
| Liste (`Array`) | `[1, 2, 3]`, `["a", "b"]`; Zugriff mit `liste[0]` (erstes Element), Länge `liste.length` |
| Objekt | `{ re: 1, im: 2 }`; Zugriff mit `z.re` |
| große Ganzzahl (`BigInt`) | `255n` (für Binärzahlen) |

### 3.3 Rechnen

```js
1 + 2        // 3
7 - 10       // -3
3 * 4        // 12
7 / 2        // 3.5
7 % 2        // 1  (Rest der Division)
2 ** 10      // 1024 (Potenz)
(1 + 2) * 3  // 9  (Klammern zuerst)
```

Mathematische Funktionen liefert das Objekt **`Math`**:

| Ausdruck | Bedeutung |
|---|---|
| `Math.sqrt(x)`, `Math.cbrt(x)` | Quadrat-, Kubikwurzel |
| `Math.abs(x)` | Betrag |
| `Math.round(x)`, `Math.floor(x)`, `Math.ceil(x)`, `Math.trunc(x)` | runden, abrunden, aufrunden, abschneiden |
| `Math.min(a, b, …)`, `Math.max(a, b, …)` | kleinster, größter Wert |
| `Math.exp(x)`, `Math.log(x)`, `Math.log10(x)`, `Math.log2(x)` | eˣ, ln, log₁₀, log₂ |
| `Math.sin(x)`, `Math.cos(x)`, `Math.tan(x)`, `Math.atan2(y, x)` … | Winkelfunktionen **im Bogenmaß** (für Grad: `rpl.sin` usw., siehe Abschnitt 5) |
| `Math.hypot(a, b)` | √(a² + b²) |
| `Math.PI`, `Math.E` | π, e |
| `Math.random()` | Zufallszahl zwischen 0 und 1 |

Texte und Zahlen: `Number("3.5")` macht aus Text eine Zahl, `x.toFixed(2)` gibt eine Zahl mit zwei
Nachkommastellen als Text aus, `String(x)` macht Text aus einer Zahl.

### 3.4 Vergleiche und Entscheidungen

```js
x > 0      // größer
x >= 0     // größer oder gleich
x === 0    // gleich (immer drei Gleichheitszeichen verwenden)
x !== 0    // ungleich
a && b     // und
a || b     // oder
!a         // nicht
```

Mit **`if`** entscheidest du, was passiert:

```js
if (x < 0) {
  return -x
} else if (x === 0) {
  return 0
} else {
  return x
}
```

Kurzform für eine Auswahl zwischen zwei Werten: `const betrag = x < 0 ? -x : x`.

### 3.5 Schleifen

Eine **Schleife** wiederholt Anweisungen.

```js
// for: zählt von 1 bis 10
let summe = 0
for (let i = 1; i <= 10; i++) {
  summe += i          // kurz für: summe = summe + i
}

// for … of: geht alle Elemente einer Liste durch
for (const wert of [3, 5, 7]) {
  summe += wert
}

// while: wiederholt, solange die Bedingung gilt
let n = 100
while (n > 1) {
  n = n / 2
}
```

### 3.6 Funktionen

Eine **Funktion** ist ein benanntes Stück Code mit Eingaben (**Parametern**) und einem Ergebnis (**`return`**).

```js
function quadrat(x) {
  return x * x
}

function mittelwert(a, b) {
  return (a + b) / 2
}
```

Funktionen können andere Funktionen aufrufen: `return quadrat(a) + quadrat(b)`.

Kurze Funktionen kannst du auch als **Pfeilfunktion** schreiben, z.B. innerhalb einer anderen Funktion:
`const doppelt = (x) => 2 * x`. Zu Rechner-Befehlen werden aber nur Funktionen, die mit `function` beginnen.

### 3.7 Mit Listen arbeiten

```js
const werte = [4, 8, 15, 16, 23, 42]
werte.length                          // 6
werte[0]                              // 4
werte.push(99)                        // hinten anhängen
werte.map((x) => x * 2)               // [8, 16, 30, …] jedes Element verdoppeln
werte.filter((x) => x > 10)           // [15, 16, 23, 42, …] nur die großen
werte.reduce((s, x) => s + x, 0)      // Summe aller Elemente
werte.sort((a, b) => a - b)           // aufsteigend sortieren
Math.max(...werte)                    // größtes Element
```

### 3.8 Fehler auslösen und abfangen

Mit `throw` brichst du mit einer eigenen Meldung ab; mit `try … catch` fängst du Fehler ab:

```js
if (x < 0) throw new Error("x muss positiv sein")

try {
  riskant()
} catch (fehler) {
  print("Hat nicht geklappt:", fehler.message)
}
```

### 3.9 Warten auf den Nutzer: `async` und `await`

Für Dialoge (Eingabe, Auswahl, Meldung) muss die Funktion **warten**, bis du geantwortet hast. Dafür schreibst du
`async` vor `function` und `await` vor den Dialog:

```js
async function begruessung() {
  const name = await input("Wie heißt du?", "")
  await alert(`Hallo ${name}!`)
}
```

---

## 4. Wie Skripte mit dem Rechner zusammenarbeiten

### 4.1 Welche Funktionen werden zu Befehlen?

- Jede Funktion, die auf **oberster Ebene** mit `function` (oder `async function`) definiert ist.
- Der Name muss mit einem **Buchstaben** beginnen und darf Buchstaben, Ziffern und `_` enthalten.
- **Hilfsfunktionen**, die kein Befehl werden sollen, beginnen mit `_`: `function _runden(x) { … }`.
- Heißt eine Funktion wie ein Rechnerbefehl (z.B. `sin`, `max`, `sum`, `size`, `mean`), ist sie nur über das
  PRG-Menü aufrufbar – in der Befehlszeile gewinnt der eingebaute Befehl. Der Editor weist darauf hin.

### 4.2 Werte vom Stack: die Parameter

Die Funktion nimmt **so viele Werte vom Stack, wie sie Parameter hat**. Die Reihenfolge ist wie bei RPN: Der
**letzte** Parameter ist das, was ganz unten auf dem Stack steht (Ebene 1, „x“), der vorletzte ist Ebene 2 („y“)
usw.

```js
// 10 ENTER 3 minus → 7   (a = 10 aus Ebene 2, b = 3 aus Ebene 1)
function minus(a, b) {
  return a - b
}
```

Stehen zu wenige Werte auf dem Stack, meldet der Rechner „Too Few Arguments“.
Parameter mit Vorgabewert (`function f(a, b = 2)`) werden nicht vom Stack genommen.

### 4.3 Ergebnisse auf den Stack: `return`

- `return wert` legt einen Wert ab.
- `return [a, b]` legt **mehrere** Werte ab (zuerst `a`, dann `b` – `b` steht danach in Ebene 1).
- Ohne `return` wird nichts abgelegt.
- Tritt ein Fehler auf, bleibt der Stack **genau wie vorher** – es geht nichts verloren.

### 4.4 Welche Werte kommen wie an?

| Auf dem Stack | Im Skript | Zurückgegeben wird daraus |
|---|---|---|
| Zahl `3.5` | Zahl `3.5` | Zahl |
| Binärzahl `# FFh` | BigInt `255n` | Binärzahl |
| komplexe Zahl `(1, 2)` | Objekt `{ re: 1, im: 2 }` | komplexe Zahl |
| Name `'A'` | Text `"A"` | ein Text, der ein gültiger Name ist, wird zum **Namen** |
| Text `"Hallo Welt"` | Text | jeder andere Text wird zum **Text-Objekt** |
| `true` / `false` | – | `1` / `0` |
| Liste `{ 1 2 3 }` | Array `[1, 2, 3]` | ein Array legt die Elemente **einzeln** ab |
| Vektor `[1 2 3]` | Array `[1, 2, 3]` | (wie oben) |
| Matrix `[[1 2][3 4]]` | Array von Zeilen `[[1, 2], [3, 4]]` | – |
| beschriftet `:Länge:5` | nur der Wert `5` | – |
| Einheit, Ausdruck, Programm | ihr Text, z.B. `"9.81_m/s^2"`, `"'X^2+1'"` | Text |

Listen, Vektoren, Matrizen, Einheiten und Ausdrücke als **Ergebnis** erzeugst du mit `rpl.run` (Abschnitt 6).

### 4.5 Wo du Skript-Befehle verwenden kannst

- **PRG-Menü → Skripte** (nach Skriptdatei gruppiert) – nur hier funktionieren auch Dialoge.
- **Befehlszeile:** einfach den Namen schreiben, z.B. `5 kreis`.
- **RPL-Programme:** `« 5 kreis 2 * »`.
- **Favoritenleiste** und **Programmeingabe** mit dem Tastenfeld (⇧−).
- Jeder Aufruf ist **ein UNDO-Schritt**.

---

## 5. Alle Funktionen für Skripte

Neben dem normalen JavaScript stehen diese Funktionen bereit.

### Stack

#### `rpl.push(wert, …)`
Legt einen oder mehrere Werte auf den Stack. Ein Array wird in seine Elemente aufgelöst.
```js
rpl.push(1, 2, 3)          // drei Ebenen
rpl.push({ re: 0, im: 1 }) // komplexe Zahl i
```

#### `rpl.pop()`
Nimmt Ebene 1 vom Stack und gibt sie zurück. Bei leerem Stack: Fehler „Too Few Arguments“.
```js
const x = rpl.pop()
```

#### `rpl.depth()`
Anzahl der Ebenen auf dem Stack.
```js
// Summe des ganzen Stacks
function summe() {
  let s = 0
  while (rpl.depth() > 0) s += rpl.pop()
  return s
}
```

### Rechnerbefehle ausführen

#### `rpl.run(text)`
Führt `text` aus, als hättest du ihn in die Befehlszeile geschrieben – alle Befehle, Programme und Variablen des
Rechners. Die Ergebnisse **bleiben auf dem Stack**.
```js
rpl.run("2 3 +")        // legt 5 ab
rpl.run("{ 3 1 2 } SORT")
```

#### `rpl.run(text, wert, …)`
Legt zuerst die Werte ab, führt dann `text` aus und **gibt das Ergebnis (Ebene 1) zurück** – wie eine Funktion.
Der Befehl sollte genau die übergebenen Werte verbrauchen; was er darüber hinaus ablegt, bleibt auf dem Stack.
```js
const w = rpl.run("√", 2)          // 1.41421…
const s = rpl.run("+", 3, 4)       // 7
const n = rpl.run("COMB", 49, 6)   // 13983816
```

### Winkelfunktionen im Winkelmodus

#### `rpl.sin(x)`, `rpl.cos(x)`, `rpl.tan(x)`, `rpl.asin(x)`, `rpl.acos(x)`, `rpl.atan(x)`
Rechnen wie die Tasten im eingestellten Modus (DEG, RAD oder GRAD). `Math.sin` & Co. rechnen dagegen immer im
Bogenmaß.
```js
// Steigung in Prozent bei einem Winkel: 45 steigung → 100 (im DEG-Modus)
function steigung(winkel) {
  return rpl.tan(winkel) * 100
}
```

### Variablen

#### `rpl.store(name, wert)`
Speichert einen Wert in einer Variablen des aktuellen Verzeichnisses (wie `STO`). Der Name muss ein gültiger
Variablenname sein.
```js
rpl.store("RADIUS", 5)
```

#### `rpl.recall(name)`
Liest eine Variable (wie `RCL`; gesucht wird vom aktuellen Verzeichnis bis HOME). Gibt es sie nicht: Fehler
„Undefined Name“.
```js
const r = rpl.recall("RADIUS")
```

### Ausgabe und Dialoge

#### `print(wert, …)` (auch `rpl.print`)
Schreibt eine Zeile in den Meldungsbereich über dem Stack und in die Konsole unter dem Editor. Mehrere Werte
werden mit Leerzeichen getrennt, Listen und Objekte als JSON gezeigt. (`console.log` erscheint nicht in der App.)
```js
print("Ergebnis:", x.toFixed(3))
```

#### `await input(frage, vorgabe)` (auch `rpl.input`)
Zeigt ein Eingabefeld. Die Antwort wird wie die Befehlszeile gelesen: `3` wird zur Zahl, `(1, 2)` zum Objekt
`{ re, im }`, `'A'` zum Namen `"A"`; alles andere kommt als Text zurück.
```js
const masse = await input("Masse in kg?", 70)
```

#### `await choose(frage, optionen)` (auch `rpl.choose`)
Zeigt eine Auswahl und gibt den gewählten Text zurück.
```js
const art = await choose("Form?", ["Kreis", "Quadrat"])
```

#### `await alert(meldung)` (auch `rpl.alert`)
Zeigt eine Meldung mit OK und wartet darauf.
```js
await alert("Fertig!")
```

**Wichtig zu Dialogen:** Sie funktionieren nur in einer `async function` mit `await` und nur, wenn du die Funktion
**direkt** aufrufst (PRG-Menü oder Befehlszeile). Aus einem RPL-Programm heraus meldet der Rechner
„Script Needs Input; Run It Directly“. Tippst du auf **Abbrechen**, endet die Funktion ohne Änderung am Stack.
Während ein Dialog offen ist, ist das Tastenfeld gesperrt.

---

## 6. Rechnerbefehle in Skripten nutzen

Mit `rpl.run` steht dir **jeder Befehl** des Rechners zur Verfügung. Die Namen findest du in der Befehlssuche
(Lupe) oder in der Hilfe-Karte jeder Taste (lange drücken). Einige typische Anwendungen:

```js
// Liste zurückgeben: 3 quadrate → { 1 4 9 }
function quadrate(n) {
  for (let i = 1; i <= n; i++) rpl.push(i * i)
  rpl.run(`${n} →LIST`)
}

// Vektor zurückgeben: 2 vielfache3 → [2 4 6]
function vielfache3(x) {
  rpl.push(x, 2 * x, 3 * x)
  rpl.run("3 →ARRY")
}

// Matrix: 1 2 3 4 matrix22 → [[1 2][3 4]]
function matrix22(a, b, c, d) {
  rpl.run(`[[${a} ${b}][${c} ${d}]]`)
}

// Mit Einheit: 100 geschwindigkeit → 27.78_m/s (aus km/h)
function geschwindigkeit(kmh) {
  rpl.run(`${kmh}_km/h 1_m/s CONVERT`)
}

// Gleichung lösen mit ROOT: 2 wurzelNum → 1.41421…
function wurzelNum(a) {
  rpl.store("A", a)
  return rpl.run("'X^2-A' 'X' 1 ROOT")
}

// Integral: 0 1 flaeche → 0.3333 (∫ x² von 0 bis 1)
function flaeche(a, b) {
  return rpl.run("'X^2' ∫", a, b)
}
```

Hinweise:
- In `rpl.run` gelten die Schreibweisen der Befehlszeile: `√` oder `SQRT`, `→LIST` oder `->LIST`, `Σ` oder `SIGMA`.
- Texte in `rpl.run` mit Backticks (`` ` ``) bauen, wenn Werte eingesetzt werden: `` `${x} ${y} +` ``.
- Ein Fehler eines Befehls (z.B. Division durch 0) wird als JavaScript-Fehler gemeldet und lässt sich mit
  `try … catch` abfangen.

---

## 7. Beispielsammlung

```js
// Body-Mass-Index: 70 ENTER 1.75 bmi → 22.86
function bmi(kg, meter) {
  return kg / meter ** 2
}

// Mehrwertsteuer: 100 brutto → 120 (20 %)
function brutto(netto) {
  return netto * 1.2
}

// Fakultät per Schleife: 5 fak → 120
function fak(n) {
  let ergebnis = 1
  for (let i = 2; i <= n; i++) ergebnis *= i
  return ergebnis
}

// Größter gemeinsamer Teiler: 84 ENTER 36 ggt → 12
function ggt(a, b) {
  while (b !== 0) [a, b] = [b, a % b]
  return Math.abs(a)
}

// Lösungen von a·x² + b·x + c = 0 (auch komplex): 1 ENTER 2 ENTER 5 quadratisch → (-1, 2) (-1, -2)
function quadratisch(a, b, c) {
  const d = b * b - 4 * a * c
  if (d >= 0) {
    const w = Math.sqrt(d)
    return [(-b + w) / (2 * a), (-b - w) / (2 * a)]
  }
  const re = -b / (2 * a)
  const im = Math.sqrt(-d) / (2 * a)
  return [{ re, im }, { re, im: -im }]
}

// Betrag einer komplexen Zahl: (3, 4) cbetrag → 5
function cbetrag(z) {
  return Math.hypot(z.re, z.im)
}

// Mittelwert und Standardabweichung einer Liste: { 2 4 4 4 5 5 7 9 } kennzahlen → 5 2.14
function kennzahlen(liste) {
  const n = liste.length
  const mittel = liste.reduce((s, x) => s + x, 0) / n
  const varianz = liste.reduce((s, x) => s + (x - mittel) ** 2, 0) / (n - 1)
  return [mittel, Math.sqrt(varianz)]
}

// Primzahltest: 97 primzahl → 1 (wahr)
function primzahl(n) {
  if (n < 2) return false
  for (let t = 2; t * t <= n; t++) {
    if (n % t === 0) return false
  }
  return true
}

// Binärzahl: Anzahl gesetzter Bits: #FFh bits → 8
function bits(x) {
  let anzahl = 0
  while (x > 0n) {
    anzahl += Number(x & 1n)
    x >>= 1n
  }
  return anzahl
}

// Zinseszins mit Dialog (über das PRG-Menü aufrufen)
async function zinseszins() {
  const kapital = await input("Kapital?", 1000)
  const satz = await input("Zinssatz in %?", 3)
  const jahre = Number(await choose("Jahre?", ["5", "10", "20"]))
  const ergebnis = kapital * (1 + satz / 100) ** jahre
  print(`${kapital} zu ${satz} % für ${jahre} Jahre:`, ergebnis.toFixed(2))
  return ergebnis
}

// Hilfsfunktion (wird kein Befehl, weil sie mit _ beginnt)
function _runden(x, stellen) {
  const faktor = 10 ** stellen
  return Math.round(x * faktor) / faktor
}

// Benutzt die Hilfsfunktion: 3.14159 pi2 → 3.14
function pi2(x) {
  return _runden(x, 2)
}
```

---

## 8. Fehler finden und Grenzen

**Typische Fehler**

| Meldung / Verhalten | Ursache und Abhilfe |
|---|---|
| rote Zeile, „Line 3: SyntaxError …“ | Tippfehler im Code, z.B. fehlende Klammer `}` oder `)`. Auf die Meldung tippen springt zur Zeile. |
| „Too Few Arguments“ | Es stehen weniger Werte auf dem Stack, als die Funktion Parameter hat. |
| „Bad Argument Type“ | Das Ergebnis lässt sich nicht auf den Stack legen (z.B. eine Liste in einer Liste) oder ein Wert hat den falschen Typ. |
| Ergebnis `NaN` | ungültige Rechnung, z.B. `Math.sqrt(-1)` oder Text statt Zahl – `Number(…)` verwenden. |
| „Interrupted“ | Endlosschleife: Nach 1 000 000 Schleifendurchläufen pro Aufruf bricht der Rechner ab. |
| Befehl fehlt im Menü | Name beginnt mit `_`, ist kein `function …` auf oberster Ebene, oder das Skript ist ausgeschaltet bzw. hat einen Fehler. |
| Befehl macht in der Befehlszeile etwas anderes | Der Name ist ein eingebauter Befehl (z.B. `max`) – Funktion umbenennen. |
| „Script Needs Input; Run It Directly“ | Ein Dialog wurde aus einem RPL-Programm heraus aufgerufen – die Funktion direkt starten. |

**Tipps**
- Mit `print(…)` Zwischenwerte ausgeben; sie erscheinen in der Konsole unter dem Editor.
- Anführungszeichen: Die iOS-Tastatur setzt oft „typografische“ Zeichen (`„ “ ’`). Das macht nichts – sie werden
  beim Ausführen automatisch in `"` und `'` umgewandelt.
- Konstanten mit `const` auf oberster Ebene gelten für alle Skripte. Denselben Namen in zwei Skripten zu verwenden
  ergibt einen Fehler – dann in einer Funktion verstecken oder umbenennen.

**Was Skripte nicht können** (aus Sicherheitsgründen)
- kein Internet (`fetch`), keine Dateien, keine Zeitgeber (`setTimeout`), kein `import` anderer Dateien;
- keine Dialoge aus RPL-Programmen heraus;
- Skripte laufen nicht im Hintergrund: Ein sehr langes RPL-Programm, das in den Hintergrund wechselt, kann keine
  Skript-Befehle mehr aufrufen.

---

## 9. Skripte mit einer KI schreiben lassen

Du kannst eine KI (z.B. ChatGPT oder Claude) Befehle für dich schreiben lassen. Gib ihr dafür zuerst die Datei
**[Skripte-KI-Anleitung.md](Skripte-KI-Anleitung.md)** und beschreibe dann deinen Wunsch, etwa:

> „Schreibe einen Befehl, der aus Spannung und Strom auf dem Stack die Leistung und den Widerstand berechnet.“

Kopiere den Code in ein neues Skript und probiere ihn aus. Wenn etwas nicht klappt, gib der KI die Fehlermeldung
aus dem Editor zurück.
