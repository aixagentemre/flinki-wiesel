// Aufgaben-Logik von Flinki Wiesel. Kein Zugriff auf die Seite, damit sie sich einfach testen lässt (npm test).
const Aufgaben = (() => {
  const TAG = 24 * 60 * 60 * 1000;
  const ABSTAND = [1, 3, 7]; // Tage bis zur nächsten Wiederholung
  const BILDER = ['apfel', 'erdbeere', 'eichel', 'stern'];
  const zahl = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const mische = l => { const x = [...l]; for (let i = x.length - 1; i > 0; i--) { const j = zahl(0, i); [x[i], x[j]] = [x[j], x[i]]; } return x; };

  // Zwei falsche Zahlen in der Nähe der richtigen
  function zahlen(r) {
    const weg = r > 20 ? [-10, -2, -1, 1, 2, 10] : [-3, -2, -1, 1, 2, 3];
    return [r, ...mische(weg.map(d => r + d).filter(n => n >= (r === 0 ? 0 : 1))).slice(0, 2)].sort((x, y) => x - y);
  }
  function buchstaben(r, sprache) {
    const alle = [...new Set(Object.values(sprache.words).map(w => w[1]))];
    const streit = (a, b) => sprache.avoid.some(p => p.includes(a) && p.includes(b));
    const wahl = [r];
    for (const b of mische(alle)) if (wahl.length < 3 && b !== r && !wahl.some(w => streit(w, b))) wahl.push(b);
    return mische(wahl);
  }
  const ergebnis = t => ({ plus: t.a + t.b, minus: t.a - t.b, times: t.a * t.b, div: t.a / t.b })[t.op];

  // Baut aus den Eckdaten eine fertige Aufgabe mit Antworten
  function fertig(t, sprache) {
    const x = { ...t, pic: t.pic || BILDER[zahl(0, 3)] };
    if (t.g === 'count') x.r = t.a;
    else if (t.g === 'compare') { x.r = t.a > t.b ? 'a' : 'b'; x.options = ['a', 'b']; return x; }
    else if (t.g === 'row') x.r = t.a + t.b;
    else if (t.g === 'letter') { x.r = sprache.words[t.word][1]; x.options = buchstaben(x.r, sprache); return x; }
    else x.r = ergebnis(t);
    x.options = zahlen(x.r);
    return x;
  }

  function neu(g, max, sprache, code) {
    const unten = max > 10 ? 6 : 1;
    if (g === 'count') return fertig({ g, a: zahl(unten, max) }, sprache);
    if (g === 'plus') { const r = zahl(Math.max(2, unten), max), a = zahl(1, r - 1); return fertig({ g, op: g, a, b: r - a }, sprache); }
    if (g === 'minus') { const a = zahl(Math.max(2, unten), max); return fertig({ g, op: g, a, b: zahl(1, a - 1) }, sprache); }
    if (g === 'compare') {
      const m = Math.min(max, 12), a = zahl(1, m), d = zahl(1, max > 5 ? 3 : 2) * (Math.random() < .5 ? -1 : 1);
      const b = a + d < 1 || a + d > m ? a - d : a + d;
      return fertig({ g, a, b }, sprache);
    }
    if (g === 'row') return fertig({ g, a: zahl(1, max - 3), b: zahl(0, 3) }, sprache); // Reihe a…a+3, Lücke an Stelle b
    if (g === 'times') {
      const [x, y] = max === 5 ? [3, 3] : max === 10 ? [5, 5] : [10, 10];
      return fertig({ g, op: g, a: zahl(max === 5 ? 1 : 2, x), b: zahl(max === 20 ? 2 : 1, y) }, sprache);
    }
    if (g === 'letter') return fertig({ g, lang: code, word: mische(Object.keys(sprache.words))[0] }, sprache);
    throw new Error('Unbekanntes Spiel: ' + g);
  }

  // Liest eigene Aufgaben wie "7+5, 12-4, 3x6, 12:3". Kommt etwas nicht an, landet es in "bad".
  function lies(text) {
    const tasks = [], bad = [];
    const latein = text.replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d));
    for (const teil of latein.split(/[,;،؛\n]+/).map(s => s.trim()).filter(Boolean)) {
      const m = teil.match(/^(\d{1,3})\s*([+\-−–x×*·:÷/])\s*(\d{1,3})\s*(=.*)?$/i);
      const op = m && ('+' === m[2] ? 'plus' : '-−–'.includes(m[2]) ? 'minus' : ':÷/'.includes(m[2]) ? 'div' : 'times');
      const t = m && { g: 'own', op, a: +m[1], b: +m[3] };
      const gut = t && !(op === 'minus' && t.b > t.a) && !(op === 'div' && (!t.b || t.a % t.b));
      if (gut) tasks.push(t); else bad.push(teil);
    }
    return { tasks, bad };
  }

  // Merkkasten: Was falsch war, kommt nach 1, 3 und 7 Tagen wieder
  const kern = ({ g, op, a, b, word, lang }) => JSON.parse(JSON.stringify({ g, op, a, b, word, lang }));
  const id = t => JSON.stringify(kern(t));
  function merke(kasten, task, sofortRichtig, jetzt) {
    const alt = kasten.find(k => id(k.t) === id(task)), rest = kasten.filter(k => k !== alt);
    if (!sofortRichtig) return [...rest, { t: kern(task), n: 0, due: jetzt + ABSTAND[0] * TAG }].slice(-60);
    if (!alt) return kasten;
    if (alt.due > jetzt) return kasten; // zu früh geübt zählt nicht als Wiederholung
    const n = alt.n + 1;
    return n >= ABSTAND.length ? rest : [...rest, { ...alt, n, due: jetzt + ABSTAND[n] * TAG }];
  }
  const faellig = (kasten, jetzt, code) => kasten.filter(k => k.due <= jetzt && (!k.t.lang || k.t.lang === code)).map(k => k.t);

  return { neu, fertig, lies, merke, faellig, id, TAG };
})();
if (typeof module !== 'undefined') module.exports = Aufgaben;
