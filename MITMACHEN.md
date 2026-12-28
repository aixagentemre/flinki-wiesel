# Mitmachen

Danke, dass du helfen willst! *English: issues and pull requests in English are welcome.*

## Eine Sprache prüfen

1. App starten, Sprache oben auswählen und jedes Spiel einmal spielen. Auch absichtlich falsch antworten, damit die Tipps erscheinen.
2. Texte in `spielen/sprachen.js` verbessern. Die Sätze sollen so klingen, wie man mit einem sechsjährigen Kind spricht.
3. Wenn alles stimmt, `checked: true` setzen und einen Pull Request öffnen.

## Eine neue Sprache hinzufügen

1. In `spielen/sprachen.js` den Block `en` kopieren und als Schlüssel den zweistelligen Sprachcode nehmen, z. B. `fr`.
2. Alle Texte übersetzen, auch den Block in `spielen/wissen.js`. `dir` ist `rtl` für Sprachen, die von rechts nach links laufen.
3. **`words` nicht übersetzen, sondern neu auswählen.** Es zählen nur Wörter, bei denen man den ersten Buchstaben klar hört. Auf Deutsch fehlt deshalb zum Beispiel „Schlüssel“, denn man hört „Sch“ und kein S. Mindestens 10 Wörter.
4. In `avoid` Buchstaben eintragen, die gleich oder ähnlich klingen, auf Englisch etwa C und K.
5. `npm test` ausführen. Der Test meldet fehlende Texte und falsche Anfangsbuchstaben.
6. Wer mag, übersetzt auch die Webseite in `seite.js` und ergänzt die Sprache in der Auswahl in `index.html`.
7. Braucht die Sprache eine andere Schrift als Latein oder Arabisch, bitte vorher ein Issue öffnen.

KI darf beim Entwurf helfen. Solange kein Muttersprachler geprüft hat, bleibt `checked: false`.

## Ein neues Spiel hinzufügen

1. In `spielen/aufgaben.js` in `neu()` eine Aufgabe erzeugen.
2. Hat das Spiel eine eigene Bedienung, in `spielen/spiele.js` einen Block mit `feld` und `klick` anlegen. Oben in der Datei steht, was es gibt.
3. In `spielen/app.js` bei `BEREICHE` eintragen.
4. In `spielen/sprachen.js` drei Texte pro Sprache ergänzen: Name (`n_…`), Frage (`q…`) und Tipp (`h…`).
5. In `test/aufgaben.test.js` prüfen, dass jede Aufgabe lösbar ist.

## Fakten ergänzen

Texte über Geld und Tiere stehen in `spielen/wissen.js`. Bitte nur eintragen, was stimmt, und im Pull Request die Quelle nennen. Beim Geld gilt: erklären, nie zum Kaufen auffordern, keine Marken, keine Währung bevorzugen.

## Texte ändern, die Flinki spricht

Die deutschen Sätze sind aufgenommen. Änderst du einen, lösche seinen Eintrag in `spielen/stimme.js`. Dann liest das Gerät ihn vor, bis er neu aufgenommen ist.

## Stufen

Die fünf Stufen stehen in `spielen/aufgaben.js` unter `KLASSEN`. Welche Spiele erst ab einer Stufe erscheinen, steht direkt darunter in `NUR`. Was in welcher Klasse drankommt, ist in jedem Land anders. Hinweise von Lehrkräften helfen hier besonders.

## Regeln, die immer gelten

- keine Werbung, kein Tracking, kein Konto
- keine Daten vom Kind verschicken, auch nicht anonym
- kein freier KI-Chat für Kinder
- bei Fehlern einen Tipp geben, nie schimpfen und nicht sofort die Lösung zeigen
- keine Tricks, die Kinder am Bildschirm halten (tägliche Serien, Zeitdruck, Zufallsbelohnungen)

## Nach einer Änderung

In `spielen/sw.js` die `VERSION` erhöhen, sonst sehen Kinder weiter den alten Stand. Neue Bilder gehören dort in die Liste.

Mit deinem Beitrag stimmst du zu, dass Code unter Apache 2.0 und Texte unter CC BY-SA 4.0 stehen.
