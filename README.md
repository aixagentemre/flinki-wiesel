# Flinki Wiesel

**Kostenlose Lern-App für Kinder von etwa 4 bis 9 Jahren. Ohne Abo, ohne Werbung, ohne Konto.**

Flinki, ein Wiesel mit Weste und Bleistift, übt mit Kindern Rechnen, Knobeln und Wörter und erklärt Geld und Tiere. Bei Fehlern gibt er einen Tipp und verrät nicht die Lösung.

*English: [Flinki Wiesel in short](#english)*

![Webseite mit Flinki an der Tafel](doku/vorschau.jpg)

## Was drin ist

- **34 Spiele in fünf Bereichen:**
  - Rechnen: Zählen, Plus, Minus, Vergleichen, Zahlenreihe, Hüpfen, Sortieren, Einmaleins, Geteilt, Lücke füllen, Textaufgaben
  - Knobeln: Muster, Spiegeln, Was fehlt?, Paare finden, Melodie
  - Wörter: erste Buchstaben, Wörter legen, Uhr lesen
  - Geld: Was ist Geld?, Woher kommt es?, Was ist Gold?, Warum so teuer?, Einkaufen, Rückgeld, Sparen, Brauche ich das?
  - Tiere: Wer frisst was?, Wo wohnt es?, Wer bin ich?, Wie viele Beine?, Wer legt Eier?, Was machen Bienen?, Tiere im Winter
- **Fünf Stufen:** Kita, Vorschule, 1. bis 3. Klasse. Das Kind wählt beim ersten Start. Nach zwei fehlerfreien Runden bietet Flinki die nächste Stufe an, nach zwei schweren eine leichtere
- **Flinkis Stimme:** Auf Deutsch sind alle festen Sätze aufgenommen. Sonst liest die Stimme des Geräts
- **Bunte Runde:** mischt alle Bereiche
- **Meine Welt:** Nach jeder Runde kommt etwas dazu, erst im Wald, dann in Savanne, Meer und Eis, immer in derselben Reihenfolge. Es gibt keine Zufallspreise und nichts geht verloren
- **Arbeitsblätter:** Im Eltern-Bereich lassen sich Blätter zum Rechnen, Zählen und Schreiben drucken, für Kinder ohne eigenes Gerät
- **Üben, was schwerfällt:** Falsch gelöste Aufgaben kommen nach 1, 3 und 7 Tagen wieder
- **Aufgaben vom Schulblatt:** Eltern tippen sie ab, Flinki übt sie mit dem Kind
- **Pause:** Nach 5 bis 20 Minuten verabschiedet sich Flinki, die Zeit stellen Eltern ein
- **Offline:** Nach dem ersten Öffnen läuft alles ohne Internet
- **Datenschutz:** Der Fortschritt bleibt auf dem Gerät. Die App schickt nichts weg

| Sprache | Stand |
|---|---|
| Deutsch | fertig |
| Englisch | Entwurf, noch nicht geprüft |
| Türkisch | Entwurf, Muttersprachler gesucht |
| Arabisch | Entwurf, Muttersprachler gesucht |

Das Projekt ist jung (Version 0.6). Es wurde noch nicht mit Lehrkräften oder in Schulen getestet.

## Starten

Es gibt keinen Build-Schritt und keine Abhängigkeiten.

```
git clone https://github.com/aixagentemre/flinki-wiesel.git
cd flinki-wiesel
npm start        # öffnet einen kleinen Server (braucht Python 3)
```

Dann `http://localhost:8080` im Browser öffnen. Die App allein liegt unter `/spielen/`. Zum Veröffentlichen reicht jeder Webspace: einfach alle Dateien hochladen. **Vorher in `index.html` Impressum und Datenschutz ausfüllen**, die offenen Stellen sind mit „fehlt noch“ markiert.

Tests: `npm test` (braucht Node 20 oder neuer)

## Aufbau

| Datei | Inhalt |
|---|---|
| `index.html`, `seite.js`, `bilder/` | Webseite für Eltern, Texte in vier Sprachen |
| `spielen/sprachen.js` | alle Texte und Wörter der App pro Sprache |
| `spielen/aufgaben.js` | erzeugt Aufgaben und den Wiederholungsplan |
| `spielen/spiele.js` | Spiele mit eigener Bedienung, je ein Block pro Spiel |
| `spielen/wissen.js` | Geschichten zum Geld und Fakten über Tiere, in allen Sprachen |
| `spielen/stimme.js`, `spielen/stimme/` | Aufnahmen mit Flinkis Stimme und wo jeder Satz darin liegt |
| `spielen/app.js` | Spielablauf, Anzeige, Eltern-Bereich |
| `spielen/sw.js` | Offline-Speicher |
| `test/` | automatische Tests |

## Mitmachen

Am meisten hilft es, eine Sprache zu prüfen oder eine neue hinzuzufügen. Wie das geht, steht in [MITMACHEN.md](MITMACHEN.md).

## Lizenz

- **Code:** [Apache 2.0](LICENSE)
- **Texte, Wörter und Übungen** (`spielen/sprachen.js`, `spielen/wissen.js`, `seite.js`): [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.de)
- **Flinki, sein Name, das Logo und die Bilder** in `spielen/img/` und `bilder/`: nicht Teil der offenen Lizenz, siehe [FIGUR.md](FIGUR.md)
- **Schrift** Baloo Bhaijaan 2: [SIL Open Font License](spielen/schrift/OFL.txt)

## English

Flinki Wiesel is a free learning app for children around four to nine: 34 games about maths, puzzles, words, money and animals. No subscription, no ads, no account, works offline, and progress never leaves the device. English, Turkish and Arabic texts are drafts and need review by native speakers. Code is Apache 2.0, texts and exercises are CC BY-SA 4.0. The mascot, its name and the artwork are not covered by the open licenses, see [FIGUR.md](FIGUR.md).
