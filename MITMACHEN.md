# Mitmachen

Danke, dass du helfen willst! *English: issues and pull requests in English are welcome.*

## Eine Sprache prüfen

1. App starten, Sprache oben auswählen und jedes Spiel einmal spielen. Auch absichtlich falsch antworten, damit die Tipps erscheinen.
2. Texte in `spielen/sprachen.js` verbessern. Die Sätze sollen so klingen, wie man mit einem sechsjährigen Kind spricht.
3. Wenn alles stimmt, `checked: true` setzen und einen Pull Request öffnen.

## Eine neue Sprache hinzufügen

1. In `spielen/sprachen.js` den Block `en` kopieren und als Schlüssel den zweistelligen Sprachcode nehmen, z. B. `fr`.
2. Alle Texte übersetzen. `dir` ist `rtl` für Sprachen, die von rechts nach links laufen.
3. **`words` nicht übersetzen, sondern neu auswählen.** Es zählen nur Wörter, bei denen man den ersten Buchstaben klar hört. Auf Deutsch fehlt deshalb zum Beispiel „Schlüssel“, denn man hört „Sch“ und kein S. Mindestens 10 Wörter.
4. In `avoid` Buchstaben eintragen, die gleich oder ähnlich klingen, auf Englisch etwa C und K.
5. `npm test` ausführen. Der Test meldet fehlende Texte und falsche Anfangsbuchstaben.
6. Wer mag, übersetzt auch die Webseite in `seite.js` und ergänzt die Sprache in der Auswahl in `index.html`.
7. Braucht die Sprache eine andere Schrift als Latein oder Arabisch, bitte vorher ein Issue öffnen.

KI darf beim Entwurf helfen. Solange kein Muttersprachler geprüft hat, bleibt `checked: false`.

## Regeln, die immer gelten

- keine Werbung, kein Tracking, kein Konto
- keine Daten vom Kind verschicken, auch nicht anonym
- kein freier KI-Chat für Kinder
- bei Fehlern einen Tipp geben, nie schimpfen und nicht sofort die Lösung zeigen
- keine Tricks, die Kinder am Bildschirm halten (tägliche Serien, Zeitdruck, Zufallsbelohnungen)

## Nach einer Änderung

In `spielen/sw.js` die `VERSION` erhöhen, sonst sehen Kinder weiter den alten Stand. Neue Bilder gehören dort in die Liste.

Mit deinem Beitrag stimmst du zu, dass Code unter Apache 2.0 und Texte unter CC BY-SA 4.0 stehen.
