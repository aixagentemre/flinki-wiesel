// Aufgaben-Logik von Flinki Wiesel. Kein Zugriff auf die Seite, damit sie sich einfach testen lässt (npm test).
const Aufgaben = (() => {
  const W = typeof module !== 'undefined' ? require('./wissen.js') : { TIERE, ORTE, BEDARF, GESCHICHTEN };
  const TAG = 24 * 60 * 60 * 1000;
  const ABSTAND = [1, 3, 7]; // Tage bis zur nächsten Wiederholung
  const BILDER = ['apfel', 'erdbeere', 'eichel', 'stern', 'pilz', 'blume'];
  const DINGE = ['apfel', 'erdbeere', 'stern', 'sonne', 'mond', 'haus', 'ball', 'fisch', 'katze', 'baum', 'buch', 'schluessel', 'ente', 'zitrone', 'igel', 'hase', 'frosch', 'pilz', 'blume', 'vogel', 'schmetterling'];
  const MUENZEN = [1, 2, 5, 10, 20, 50, 100];
  // Klassen: größte Zahl und Alter. Spiele, die nicht in jeder Klasse passen, stehen in NUR (erste, letzte Klasse)
  const KLASSEN = [[5, 4, 5], [10, 5, 6], [20, 6, 7], [100, 7, 8], [1000, 8, 9]];
  const NUR = { count: [0, 2], letter: [0, 2], times: [1, 4], spell: [1, 4], clock: [1, 4], change: [1, 4], gap: [2, 4], text: [2, 4], div: [3, 4] };
  const passt = (g, max) => { const [von, bis] = NUR[g] || [0, 4], k = stufe(max); return k >= von && k <= bis; };
  const MERKBAR = ['count', 'plus', 'minus', 'compare', 'row', 'times', 'letter', 'own', 'hop', 'clock', 'shop', 'save', 'spell', 'food', 'home', 'who', 'need', 'quiz', 'change', 'legs', 'eggs', 'gap', 'text', 'div'];
  const zahl = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const eins = l => l[zahl(0, l.length - 1)];
  const mische = l => { const x = [...l]; for (let i = x.length - 1; i > 0; i--) { const j = zahl(0, i); [x[i], x[j]] = [x[j], x[i]]; } return x; };
  const stufe = max => max <= 5 ? 0 : max <= 10 ? 1 : max <= 20 ? 2 : max <= 100 ? 3 : 4;

  // Zwei falsche Zahlen in der Nähe der richtigen
  function zahlen(r) {
    const weg = r > 100 ? [-100, -10, -1, 1, 10, 100] : r > 20 ? [-10, -2, -1, 1, 2, 10] : [-3, -2, -1, 1, 2, 3];
    return [r, ...mische(weg.map(d => r + d).filter(n => n >= (r === 0 ? 0 : 1))).slice(0, 2)].sort((x, y) => x - y);
  }
  function buchstaben(r, sprache) {
    const alle = [...new Set(Object.values(sprache.words).map(w => w[1]))];
    const streit = (a, b) => sprache.avoid.some(p => p.includes(a) && p.includes(b));
    const wahl = [r];
    for (const b of mische(alle)) if (wahl.length < 3 && b !== r && !wahl.some(w => streit(w, b))) wahl.push(b);
    return mische(wahl);
  }
  // Uhrzeiten als Minuten seit 0 Uhr, damit sie sich leicht vergleichen lassen
  function uhrzeiten(h, m) {
    const r = h * 60 + m, dreh = x => (x - 60 + 720) % 720 + 60;
    const falsch = [...new Set([dreh(r + 60), dreh(r - 60), dreh(r + 120), ...(m ? [dreh(r + 30), h * 60] : [])])].filter(x => x !== r);
    return [r, ...mische(falsch).slice(0, 2)].sort((x, y) => x - y);
  }
  const ergebnis = t => ({ plus: t.a + t.b, minus: t.a - t.b, times: t.a * t.b, div: t.a / t.b })[t.op];

  // Baut aus den Eckdaten eine fertige Aufgabe mit Antworten
  function fertig(t, sprache) {
    const x = { ...t, pic: t.pic || eins(BILDER) };
    switch (t.g) {
      case 'count': x.r = t.a; break;
      case 'row': x.r = t.a + t.b * (t.lo || 1); break; // lo = Schrittweite
      case 'gap': x.r = t.b; break; // a ? = Ergebnis, gesucht ist b
      case 'text': x.r = ergebnis(t); break;
      case 'save': x.r = t.b - t.a; break; // a gespart, b Preis
      case 'change': x.r = t.a - t.b; break; // a bezahlt, b Preis
      case 'legs': { x.r = W.TIERE[t.word].beine; x.options = [x.r, ...mische([0, 2, 4, 6, 8].filter(n => n !== x.r)).slice(0, 2)].sort((p, q) => p - q); return x; }
      case 'eggs': x.r = W.TIERE[t.word].ei ? 'a' : 'b'; x.options = ['a', 'b']; return x;
      case 'compare': x.r = t.a > t.b ? 'a' : 'b'; x.options = ['a', 'b']; return x;
      case 'letter': x.r = sprache.words[t.word][1]; x.options = buchstaben(x.r, sprache); return x;
      case 'spell': x.letters = mische([...sprache.words[t.word][0]]); return x;
      case 'hop': x.r = ergebnis(t); return x;
      case 'shop': return x;
      case 'clock': x.r = t.a * 60 + t.b; x.options = uhrzeiten(t.a, t.b); return x;
      case 'food': x.r = W.TIERE[t.word].frisst; x.options = mische([x.r, ...mische(W.TIERE[t.word].nicht).slice(0, 2)]); return x;
      case 'home': { const w = W.TIERE[t.word]; x.r = w.wohnt; x.options = mische([x.r, ...mische(W.ORTE.filter(o => o !== w.wohnt && !w.auch.includes(o))).slice(0, 2)]); return x; }
      case 'who': x.r = t.word; x.options = mische([t.word, ...mische(Object.keys(W.TIERE).filter(k => k !== t.word)).slice(0, 2)]); return x;
      case 'need': x.r = W.BEDARF[t.word]; x.options = ['a', 'b']; return x;
      case 'quiz': x.r = 0; x.options = mische([0, 1, 2]); return x;
      case 'page': return x;
      default: x.r = ergebnis(t);
    }
    x.options = zahlen(x.r);
    return x;
  }

  // Größere Kinder bekommen vier statt drei Zahlen zur Wahl, damit Raten sich nicht lohnt
  function neu(g, max, sprache, code) {
    const t = bau(g, max, sprache, code);
    if (stufe(max) > 2 && typeof t.r === 'number' && t.options?.length === 3 && !['legs', 'clock'].includes(g)) {
      const mehr = mische([-20, -10, -5, -2, -1, 1, 2, 5, 10, 20].map(d => t.r + d).filter(n => n > 0 && !t.options.includes(n)))[0];
      if (mehr) t.options = [...t.options, mehr].sort((x, y) => x - y);
    }
    return t;
  }
  function bau(g, max, sprache, code) {
    const s = stufe(max), unten = [1, 1, 6, 21, 101][s], p = Math.min(s, 2); // p: für Spiele mit drei Formen
    const f = t => fertig({ g, ...t }, sprache);
    switch (g) {
      case 'count': return f({ a: zahl(s > 1 ? 6 : 1, Math.min(max, 20)) });
      case 'plus': { const r = zahl(Math.max(2, unten), max), rand = [1, 1, 1, 5, 25][s], a = zahl(rand, r - rand); return f({ op: g, a, b: r - a }); }
      case 'minus': { const a = zahl(Math.max(2, unten), max); const rand = [1, 1, 1, 3, 25][s]; return f({ op: g, a, b: zahl(rand, a - rand) }); }
      case 'compare': {
        if (s > 2) { // ähnliche Zahlen, oft mit vertauschten Ziffern
          const x = zahl(1, 9), y = zahl(1, 8), z = y >= x ? y + 1 : y, h = s === 4 ? zahl(1, 9) * 100 : 0;
          return f(Math.random() < .6 ? { a: h + 10 * x + z, b: h + 10 * z + x } : { a: h + 10 * x + z, b: h + 10 * x + (z > 1 ? z - 1 : z + 1) });
        }
        const m = Math.min(max, 12), a = zahl(1, m), d = zahl(1, max > 5 ? 3 : 2) * (Math.random() < .5 ? -1 : 1);
        return f({ a, b: a + d < 1 || a + d > m ? a - d : a + d });
      }
      case 'row': if (s > 2) { const lo = eins(s === 3 ? [2, 3, 5, 10] : [4, 25, 50, 100]); return f({ a: lo * zahl(1, Math.floor(max / lo) - 3), b: zahl(0, 3), lo }); }
        return f({ a: zahl(1, max - 3), b: zahl(0, 3) }); // Reihe a…a+3, Lücke an Stelle b
      case 'times': {
        if (s === 4) return f(Math.random() < .5 ? { op: g, a: zahl(3, 9), b: zahl(11, 19) } : { op: g, a: zahl(2, 9), b: 10 * zahl(2, 9) });
        const [x, y] = [[3, 3], [3, 5], [5, 5], [10, 10]][s];
        return f({ op: g, a: zahl(s < 2 ? 1 : 2, x), b: zahl(s === 3 ? 2 : 1, y) });
      }
      case 'div': { const b = zahl(2, 10), r = s === 4 ? zahl(6, 25) : zahl(2, 10); return f({ op: g, a: b * r, b }); }
      // Platzhalter: 7 + ? = 15, in der 3. Klasse auch 6 · ? = 42
      case 'gap': {
        if (s === 4 && Math.random() < .5) return f({ op: 'times', a: zahl(3, 9), b: zahl(3, 9) });
        const r = zahl(s < 2 ? 3 : unten, max), rand = [1, 1, 2, 5, 25][s], a = zahl(rand, r - rand); return f({ op: 'plus', a, b: r - a });
      }
      // Sachaufgabe: word ist die Nummer der Geschichte (siehe sachen in sprachen.js)
      case 'text': {
        const word = zahl(0, s > 2 ? 5 : 2), op = ['plus', 'minus', 'minus', 'times', 'div', 'times'][word], t = neu(op, op === 'times' && s === 4 ? 1000 : max, sprache, code);
        return f({ op, a: t.a, b: t.b, word });
      }
      case 'letter': return f({ lang: code, word: eins(Object.keys(sprache.words)) });

      // Flinki hüpft auf Steinen von a aus b Schritte vor oder zurück
      case 'hop': {
        const lo = s === 4 ? 10 * zahl(10, 98) : s === 3 ? 10 * zahl(2, 9) : s === 2 ? 10 : 0, hi = s === 0 ? 6 : lo + 10, b = zahl(1, s === 0 ? 3 : 5);
        const vor = Math.random() < (s === 0 ? .7 : .5);
        return f({ op: vor ? 'plus' : 'minus', a: vor ? zahl(lo, hi - b) : zahl(lo + b, hi), b, lo, hi });
      }
      case 'sort': return { g, nums: mische(Array.from({ length: [6, 12, 30, 100, 1000][s] }, (_, i) => i + 1)).slice(0, Math.min(6, 4 + s)) };
      case 'pattern': {
        const form = eins([['AB', 'AAB'], ['AAB', 'ABB', 'ABC'], ['ABC', 'AABB', 'ABAC'], ['ABAC', 'AABC', 'ABCB'], ['ABAC', 'AABC', 'ABCB', 'ABBC']][s]);
        const p = mische(DINGE).slice(0, 4), lang = form.length * 2 + zahl(0, form.length - 1);
        const seq = Array.from({ length: lang + 1 }, (_, i) => p['ABC'.indexOf(form[i % form.length])]);
        const r = seq.pop(), falsch = [...new Set([...seq, ...p])].filter(x => x !== r).slice(0, 2);
        return { g, seq, r, options: mische([r, ...falsch]) };
      }
      case 'mirror': { // linke Hälfte vorgegeben, Zellen als Zeile*Spalten+Spalte
        const [z, sp, n] = [[3, 2, 2], [4, 3, 4], [5, 3, 6], [5, 4, 8], [6, 4, 11]][s];
        return { g, rows: z, cols: sp, cells: mische(Array.from({ length: z * sp }, (_, i) => i)).slice(0, n).sort((x, y) => x - y) };
      }
      case 'missing': { const p = mische(DINGE).slice(0, 3 + s + 2), da = p.slice(0, 3 + s), r = da[0]; return { g, pics: mische(da), rest: mische(da.slice(1)), r, options: mische([r, ...p.slice(-2)]) }; }
      case 'pairs': {
        const n = [3, 4, 6, 6, 6][s];
        if (s > 2) { // Malaufgabe und Ergebnis
          const mal = new Map(); while (mal.size < n) { const a = zahl(2, s === 3 ? 5 : 9), b = zahl(2, 9); mal.set(a * b, [a, b]); }
          return { g, cards: mische([...mal].flatMap(([v, mal]) => [{ v, num: v }, { v, mal }])) };
        }
        const karten = s === 0 ? mische(DINGE).slice(0, n).flatMap(p => [{ v: p, pic: p }, { v: p, pic: p }])
          : mische(Array.from({ length: s === 1 ? 6 : 9 }, (_, i) => i + 1)).slice(0, n).flatMap(v => { const pic = eins(BILDER); return [{ v, num: v }, { v, pic, menge: v }]; });
        return { g, cards: mische(karten) };
      }
      case 'melody': return { g, seq: Array.from({ length: 3 + s }, () => zahl(0, 3)) };

      case 'spell': {
        const alle = Object.keys(sprache.words), passt = alle.filter(k => [...sprache.words[k][0]].length <= [4, 5, 9][p] && [...sprache.words[k][0]].length >= [2, 3, 5][p]);
        return f({ lang: code, word: eins(passt.length ? passt : alle) });
      }
      case 'clock': return f({ a: zahl(1, 12), b: s === 0 ? 0 : s === 1 ? eins([0, 30]) : s === 2 ? eins([0, 15, 30, 45]) : 5 * zahl(1, 11) });

      case 'shop': return f({ a: s === 4 ? zahl(101, 499) : zahl([2, 4, 11, 21][s], max), pic: eins(['brot', 'apfel', 'ball', 'buch', 'eisbecher', 'jacke']) });
      case 'save': { const b = s === 4 ? 10 * zahl(11, 100) : zahl([3, 5, 11, 30][s], max); return f({ a: s === 4 ? 10 * zahl(3, b / 10 - 3) : zahl(1, b - 1), b, pic: eins(['ball', 'buch', 'jacke']) }); }
      case 'change': { const a = [5, 10, 20, eins([50, 100]), eins([200, 500, 1000])][s]; return f({ a, b: zahl([1, 1, 11, 12, 101][s], a - 1), pic: eins(['brot', 'apfel', 'ball', 'buch', 'eisbecher', 'jacke']) }); }
      // Erst die Gruppe wählen, sonst wäre die Antwort fast immer dieselbe
      case 'legs': { const n = eins([0, 2, 2, 4, 4, 6, 6]); return f({ word: eins(Object.keys(W.TIERE).filter(k => W.TIERE[k].beine === n)) }); }
      case 'eggs': { const ja = Math.random() < .5; return f({ word: eins(Object.keys(W.TIERE).filter(k => !!W.TIERE[k].ei === ja)) }); }
      case 'need': return f({ word: eins(Object.keys(W.BEDARF)) });
      case 'food': return f({ word: eins(Object.keys(W.TIERE).filter(k => W.TIERE[k].frisst)) });
      case 'home': return f({ word: eins(Object.keys(W.TIERE).filter(k => W.TIERE[k].wohnt)) });
      case 'who': return f({ word: eins(Object.keys(W.TIERE)) });
    }
    throw new Error('Unbekanntes Spiel: ' + g);
  }
  // Bildergeschichte: erst die Seiten, dann die Fragen
  const geschichte = name => [...W.GESCHICHTEN[name].s.map((_, i) => ({ g: 'page', word: name, a: i })), ...W.GESCHICHTEN[name].q.map((_, i) => ({ g: 'quiz', word: name, a: i }))];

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
  const kern = ({ g, op, a, b, lo, hi, word, lang }) => JSON.parse(JSON.stringify({ g, op, a, b, lo, hi, word, lang }));
  const id = t => MERKBAR.includes(t.g) ? JSON.stringify(kern(t)) : JSON.stringify(t);
  function merke(kasten, task, sofortRichtig, jetzt) {
    if (!MERKBAR.includes(task.g)) return kasten;
    const alt = kasten.find(k => id(k.t) === id(task)), rest = kasten.filter(k => k !== alt);
    if (!sofortRichtig) return [...rest, { t: kern(task), n: 0, due: jetzt + ABSTAND[0] * TAG }].slice(-60);
    if (!alt) return kasten;
    if (alt.due > jetzt) return kasten; // zu früh geübt zählt nicht als Wiederholung
    const n = alt.n + 1;
    return n >= ABSTAND.length ? rest : [...rest, { ...alt, n, due: jetzt + ABSTAND[n] * TAG }];
  }
  const faellig = (kasten, jetzt, code) => kasten.filter(k => k.due <= jetzt && (!k.t.lang || k.t.lang === code)).map(k => k.t);

  // Arbeitsblatt zum Ausdrucken: n verschiedene Aufgaben
  function blatt(g, n, max, sprache, code) {
    const liste = [], da = new Set();
    for (let i = 0; i < 400 && liste.length < n; i++) { const t = neu(g, max, sprache, code), k = JSON.stringify([t.a, t.b, t.word]); if (!da.has(k)) { da.add(k); liste.push(t); } }
    return liste;
  }

  return { KLASSEN, passt, stufe, blatt, neu, fertig, geschichte, lies, merke, faellig, id, TAG, MUENZEN, DINGE };
})();
if (typeof module !== 'undefined') module.exports = Aufgaben;
