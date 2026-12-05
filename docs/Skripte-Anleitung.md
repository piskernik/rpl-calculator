# Eigene Befehle mit JavaScript – Anleitung für RPL Calculator

Mit Skripten erweiterst du den Rechner um eigene Befehle. Du schreibst eine kleine Funktion in JavaScript, und
schon kannst du sie wie jeden anderen Befehl verwenden: im PRG-Menü, in der Befehlszeile, in RPL-Programmen und
als Favorit. Diese Anleitung setzt **keine Programmierkenntnisse** voraus.
(English version: [Scripting-Guide.md](Scripting-Guide.md))

> **RPL Plus:** Skripte ausführen und bearbeiten, Spiele und Apple Intelligence im Editor gehören zum einmaligen
> In-App-Kauf „RPL Plus“ (Einstellungen → RPL Plus, mit Familienfreigabe). Ohne Plus kannst du alle Skripte,
> auch die Beispiele, ansehen, aber nicht ausführen oder ändern.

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
2. Tippe auf **+** → **Neues Skript** und gib einen Namen ein (leer bleibt es „Unbenannt“); das Skript öffnet sich
   gleich im Editor. Es beginnt mit einer Vorlage: einer kleinen Funktion
   `neueFunktion` (verdoppelt x) mit Hilfe-Kommentar und Erklärungen. Du kannst sie anpassen oder ersetzen.
3. Schreibe zum Beispiel:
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
automatisch ein und hat über der Tastatur eine Leiste mit `{ } ( ) [ ] ; = =>` und weiteren Zeichen. Beim Tippen zeigt
die Leiste davor Vorschläge: nach `rpl.`, `Math.`, `g.` und `input.` deren Mitglieder, ab zwei Buchstaben Namen aus
deinen Skripten, globale Funktionen und Schlüsselwörter, in `rpl.run("…")` Rechnerbefehle und nach `@` im
Doc-Kommentar `label`, `stack`, `example`. Ein Tipp ergänzt das Wort (Funktionen mit `()`, Cursor dazwischen); mit
einer Tastatur übernimmt **Tab** den ersten Vorschlag. Bei einem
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

- **Skripte-Menü (JS)**: alle Funktionen nach Skriptdatei gruppiert, dazu „Skripte bearbeiten…“. Über
  **… → Skripte** erreichbar oder als eigene Favoritentaste (im Menü „Zu Favoriten hinzufügen“).
- **PRG-Menü → Skripte** (dieselbe Liste) – Dialoge funktionieren aus diesen Menüs und aus der Befehlszeile.
- **Einzelne Funktion als Favoritentaste:** im Skripte-Menü unter **Favoriten-Funktionen** den Stern setzen
  (oder in **Favoriten bearbeiten → Skriptfunktionen**).
- **Befehlszeile:** einfach den Namen schreiben, z.B. `5 kreis`.
- **RPL-Programme:** `« 5 kreis 2 * »`.
- **Favoritenleiste** und **Programmeingabe** mit dem Tastenfeld (⇧−).
- Jeder Aufruf ist **ein UNDO-Schritt**.

### 4.6 Hilfe und Kurzname

Ein Kommentar `/** … */` **direkt über** einer Funktion ist ihre Hilfe – wie bei den eingebauten Tasten:

```js
/**
 * Fläche eines Kreises aus dem Radius.
 * @label KREIS
 * @stack r → A
 * @example 5 kreis → 78.54
 */
function kreis(r) {
  return Math.PI * r * r
}
```

| Angabe | Wirkung |
|---|---|
| freier Text | Beschreibung in der Hilfe-Karte; der erste Absatz erscheint als Untertitel im Skripte-Menü und in der Befehlssuche (Leerzeile = neuer Absatz) |
| `@label` | Kurzname auf der Favoritentaste (höchstens 8 Zeichen); ohne Angabe steht dort der Funktionsname |
| `@stack` | Stack-Diagramm; ohne Angabe entsteht es aus den Parametern (`r → Ergebnis`) |
| `@example` | Beispielzeile |

Andere Angaben wie `@param` oder `@returns` stören nicht, sie werden ignoriert. Die Hilfe-Karte erscheint beim
**langen Drücken** auf die Favoritentaste der Funktion und über ⓘ in der **Befehlssuche** (dort stehen die
Skriptfunktionen in einem eigenen Abschnitt, durchsuchbar nach Name, Kurzname und Beschreibung).

Der Kurzname ist **nur die Beschriftung** – aufgerufen wird die Funktion weiterhin mit ihrem Namen (`5 kreis`).
So kann ein Kurzname nie mit einem Rechnerbefehl kollidieren.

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

#### `await form(titel, felder)` (auch `rpl.form`)
Fragt mehrere Werte auf einmal in einem Formular ab. Jedes Feld ist ein Text (die Beschriftung) oder ein Objekt
`{ label, value, help }` mit Vorgabe und Hilfetext. Das Ergebnis ist ein Array mit einem Wert je Feld, gelesen wie
bei `input`; leere Felder sind `null`.
```js
const [betrag, zins, jahre] = await form("Kredit", [
  "Betrag",
  { label: "Zins %", value: 3, help: "pro Jahr" },
  { label: "Jahre", value: 10 }
])
```

**Tipp:** Eine Funktion mit Formular sollte keine Werte vom Stack nehmen – also keine Parameter haben oder nur
solche mit Standardwert (`async function gas(p = null)`), denn die werden nicht vom Stack geholt. Sonst bricht sie bei
leerem Stack mit „Too Few Arguments“ ab, bevor das Formular erscheint. Die Felder stattdessen mit `value` vorbelegen.

#### Live-Formulare: Ergebnisse direkt im Formular
Gibst du `form` als drittes Argument ein Objekt mit `update` und/oder `solve` mit, rechnet das Formular schon
während der Eingabe:

- `update(werte, geändert)` läuft beim Öffnen und nach jeder Änderung eines Felds. `werte` sind die Werte aller
  Felder (gelesen wie bei `input`, leere Felder `null`), `geändert` ist der Index des geänderten Felds (beim Öffnen
  `null`). Gib die neuen Werte zurück: als Array nach Index oder als Objekt nach Beschriftung, z.B.
  `{ Summe: a + b }`; `undefined` lässt ein Feld unverändert, `null` leert es. Das Feld, in dem du gerade tippst,
  wird nie überschrieben.
- `solve(werte, index)` gehört zur **=**-Taste neben Feldern mit `solve: true` und gibt den neuen Wert des Felds
  `index` zurück; danach läuft `update`.
- Felder mit `output: true` zeigen nur an, was `update` berechnet; man kann sie nicht bearbeiten.
- Berechnete Zahlen erscheinen im Anzeigeformat des Rechners (z.B. 2 FIX). Solange ein Feld den berechneten Wert
  zeigt, bekommen `update`, `solve` und das Ergebnis von `form` ihn in voller Genauigkeit.
- Die beiden Funktionen dürfen nicht `async` sein. Ein Fehler darin beendet das Skript nicht, sondern erscheint
  rot unter dem Formular. `rpl.run` und Co. funktionieren, Änderungen an Stack und Variablen werden danach aber
  wieder verworfen.

Beispiel: ein Kreditrechner wie der Finanzrechner des Rechners. Die **=**-Taste neben einem Feld berechnet es aus
den anderen; die Zinsen gesamt stehen immer darunter.
```js
function tvmRest(n, i, pv, pmt, fv) {
  if (i === 0) return pv + pmt * n + fv
  const q = Math.pow(1 + i, n)
  return pv * q + pmt * (q - 1) / i + fv
}

async function kreditrechner() {
  const werte = await form("Kredit", [
    { label: "N", value: 360, solve: true, help: "Anzahl der Monatsraten" },
    { label: "I%YR", value: 6, solve: true, help: "Zins pro Jahr in %" },
    { label: "PV", value: 100000, solve: true, help: "Kreditbetrag" },
    { label: "PMT", solve: true, help: "Monatsrate (negativ = du zahlst)" },
    { label: "FV", value: 0, solve: true, help: "Restschuld am Ende" },
    { label: "Zinsen", output: true }
  ], {
    update([n, zins, pv, pmt, fv]) {
      if ([n, zins, pv, pmt, fv].includes(null)) return { Zinsen: null }
      return { Zinsen: -(n * pmt + pv + fv) }
    },
    solve([n, zins, pv, pmt, fv], index) {
      const i = zins / 100 / 12
      const q = Math.pow(1 + i, n)
      switch (index) {
        case 0: return Math.log((pmt - fv * i) / (pmt + pv * i)) / Math.log(1 + i)
        case 2: return -(fv + pmt * (q - 1) / i) / q
        case 3: return -(pv * q + fv) * i / (q - 1)
        case 4: return -(pv * q + pmt * (q - 1) / i)
      }
      // I%YR: Bisektion zwischen 0 und 100 % pro Jahr
      let unten = 1e-9, oben = 100
      const f = r => tvmRest(n, r / 1200, pv, pmt, fv)
      if (f(unten) * f(oben) > 0) throw new Error("kein Zinssatz gefunden")
      for (let schritt = 0; schritt < 100; schritt++) {
        const mitte = (unten + oben) / 2
        if (f(unten) * f(mitte) <= 0) oben = mitte; else unten = mitte
      }
      return (unten + oben) / 2
    }
  })
  return werte[3]
}
```

#### `await alert(meldung)` (auch `rpl.alert`)
Zeigt eine Meldung mit OK und wartet darauf.
```js
await alert("Fertig!")
```

**Wichtig zu Dialogen:** Sie funktionieren nur in einer `async function` mit `await` und nur, wenn du die Funktion
**direkt** aufrufst (Skripte- oder PRG-Menü, Favoritentaste oder Befehlszeile). Aus einem RPL-Programm heraus meldet der Rechner
„Script Needs Input; Run It Directly“. Tippst du auf **Abbrechen**, endet die Funktion ohne Änderung am Stack.
Während ein Dialog offen ist, ist das Tastenfeld gesperrt.

### Spiele

#### `await game(optionen)` (auch `rpl.game`)
Startet ein einfaches Echtzeit-Spiel. Die Spielfläche ersetzt Stack und Favoritenleiste, das Tastenfeld bleibt
darunter bedienbar. Etwa 60-mal pro Sekunde ruft die App `update(dt, input)` (Spiellogik, `dt` = Sekunden seit
dem letzten Bild, höchstens 0,1) und danach `draw(g)` (zeichnen) auf. `end(wert)` beendet das Spiel; `game`
liefert dann `wert`, und mit `return` kommt er auf den Stack. Mit ✕ bricht man ab, der Stack bleibt unverändert.

| Option | Bedeutung |
|---|---|
| `width`, `height` | Größe der Spielfläche in eigenen Einheiten (Standard 100 × 100); sie wird seitenrichtig in den verfügbaren Platz skaliert, Ursprung oben links |
| `background` | Hintergrundfarbe (Standard `"black"`) |
| `controls` | `true` blendet Steuerkreuz und die Tasten A/B ein |
| `fullScreen` | `true`: die Spielfläche nutzt den ganzen Bildschirm und verdeckt das Tastenfeld (Steuerung dann über Tippen, Ziehen, Steuerkreuz und A/B); ohne die Option bleibt das Tastenfeld darunter bedienbar |
| `update(dt, input)` | Spiellogik je Bild |
| `draw(g)` | Zeichnen je Bild |

**Zeichnen** mit `g`: `g.clear(farbe)` (alles löschen, optional neue Hintergrundfarbe), `g.rect(x, y, b, h, farbe)`,
`g.circle(x, y, r, farbe)`, `g.line(x1, y1, x2, y2, farbe, breite)` und `g.text(text, x, y, { size, color, align })`
(`align`: `"left"`, `"center"`, `"right"`; Emoji wie `"🍎"` gehen auch). Farben sind CSS-Namen (`"red"`, `"orange"`,
`"skyblue"` …) oder `"#rgb"`, `"#rrggbb"`, `"#rrggbbaa"`; ohne Angabe weiß.

**Eingaben** mit `input`:
- `input.tap`: `{ x, y }`, wenn in diesem Bild getippt wurde, sonst `null`.
- `input.touch`: `{ x, y }`, solange ein Finger auf der Fläche liegt (Ziehen).
- `input.down(name)`: Taste gehalten; `input.pressed(name)`: in diesem Bild gedrückt. Namen: `"up"`, `"down"`,
  `"left"`, `"right"`, `"a"`, `"b"`.
- Rechnertasten gelten ein Bild lang als gedrückt (sie kennen kein Halten): 8/4/6/2 als Richtungen, ENTER als
  `"a"`, ⌫ als `"b"`, außerdem unter ihrem Namen (`"7"`, `"SIN"`, `"ENTER"`, `"BACKSPACE"`).

```js
async function fangen() {
  let x = 50, y = 0, punkte = 0, verpasst = 0
  return await game({
    width: 100, height: 150, background: "#103020", controls: true,
    update(dt, input) {
      if (input.touch) x = input.touch.x
      if (input.down("left")) x -= 60 * dt
      if (input.down("right")) x += 60 * dt
      y += 40 * dt
      if (y >= 140) {
        if (Math.abs(50 - x) < 14) punkte += 1; else verpasst += 1
        if (verpasst >= 3) end(punkte)
        y = 0
      }
    },
    draw(g) {
      g.clear()
      g.text("🍎", 50, y - 8, { size: 12, align: "center" })
      g.rect(x - 12, 140, 24, 6, "orange")
      g.text(`${punkte}`, 4, 4, { size: 10 })
    }
  })
}
```

Wie Dialoge geht `game` nur bei einem direkten Aufruf. Ein Fehler in `update` oder `draw` beendet das Spiel mit
Meldung; jedes Bild darf höchstens 100 000 Schleifendurchläufe brauchen. Im Hintergrund pausiert das Spiel.
Ein vollständiges Spiel steht im Beispielskript (`fangen`).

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
  return rpl.run("→ a « 1 'X^2-a' ROOT »", a)
}

// Integral: 0 1 flaeche → 0.3333 (∫ x² von 0 bis 1)
function flaeche(a, b) {
  return rpl.run("'X^2' ∫", a, b)
}
```

Hinweise:
- Die Befehle des Rechners (ROOT, SOLVE, ∫, Σ, ∂, PROOT, Statistik, Finanzen) sind eigenen Näherungen mit Schleifen
  vorzuziehen – sie sind getestet und kommen mit schwierigen Fällen zurecht. Ein Wert, der in einem Ausdruck
  vorkommt, kommt als lokale Variable hinein: `rpl.run("→ a « 1 'X^2-a' ROOT »", a)` legt `a` auf den Stack,
  `→ a « … »` übernimmt ihn, und es bleibt keine globale Variable zurück.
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

### Apple Intelligence im Editor

Auf Geräten mit Apple Intelligence hat der Editor oben ein ✨-Menü **Apple Intelligence**. Das Modell läuft auf dem
Gerät, offline und ohne dass dein Code das Gerät verlässt:

- **Funktion erstellen …**: Beschreibe, was die Funktion tun soll. Das Feld ist mit einer Vorlage gefüllt
  (**Berechne:**, **Eingaben (vom Stack):**, **Ergebnis:**), z.B. „Body-Mass-Index“ / „Gewicht in kg, Größe in m“ / „BMI“. Der
  Vorschlag samt Hilfe-Kommentar wird geprüft (lädt er fehlerfrei? verdeckt der Name einen Rechnerbefehl oder eine
  vorhandene Funktion?) und bei einem Fehler einmal automatisch verbessert. **Einfügen** setzt ihn nach der
  Funktion am Cursor ein.
- **Fehler beheben**: Bei einem Ladefehler (auch über **Beheben** neben der Fehlermeldung) schlägt das Modell eine
  Korrektur der betroffenen Funktion vor; **Ersetzen** übernimmt sie.
- **Funktion erklären** bzw. **Auswahl erklären**: beschreibt die Funktion am Cursor oder den markierten Code.
- **Hilfe-Kommentar ergänzen**: schreibt `/** … @label @stack @example */` über die Funktion am Cursor.

Nichts wird ohne dein Tippen geändert, und jeder Vorschlag lässt sich danach wie selbst geschriebener Code
bearbeiten. Das Modell auf dem Gerät kennt nur eine Funktion auf einmal und kann sich irren – prüfe den Code,
bevor du ihn ausführst. Für umfangreiche Skripte hilft weiterhin eine externe KI mit der KI-Anleitung.
