const test = require('node:test'), assert = require('node:assert/strict'), fs = require('node:fs'), path = require('node:path');
const A = require('../spielen/aufgaben.js'), SPRACHEN = require('../spielen/sprachen.js'), W = require('../spielen/wissen.js');
const wurzel = path.join(__dirname, '..', 'spielen');
const bild = b => assert.ok(fs.existsSync(path.join(wurzel, 'img', b + '.webp')), 'Bild fehlt: ' + b);
const EINFACH = ['count', 'plus', 'minus', 'compare', 'row', 'times', 'letter'];
const NEU = ['hop', 'sort', 'pattern', 'mirror', 'missing', 'pairs', 'melody', 'spell', 'clock', 'shop', 'save', 'need', 'food', 'home', 'who', 'change', 'legs', 'eggs', 'div', 'gap', 'text'];
const jede = (spiele, f) => { for (const [code, s] of Object.entries(SPRACHEN)) for (const g of spiele) for (const max of [5, 10, 20, 100, 1000]) for (let i = 0; i < 250; i++) { const t = A.neu(g, max, s, code); f(t, g, max, s, JSON.stringify({ code, max, t })); } };

test('Jede Aufgabe mit Antworten hat genau eine richtige', () => jede([...EINFACH, ...NEU], (t, g, max, s, wo) => {
  if (!t.options) return;
  assert.equal(t.options.filter(o => o === t.r).length, 1, wo);
  assert.equal(new Set(t.options).size, t.options.length, wo);
  assert.ok(['compare', 'need', 'eggs'].includes(g) ? t.options.length === 2 : max > 20 ? t.options.length >= 3 : t.options.length === 3, wo);
  if (typeof t.r === 'number') assert.ok(t.options.every(o => Number.isInteger(o) && o >= 0), wo);
}));
test('Rechenspiele stimmen', () => jede(EINFACH, (t, g, max, s, wo) => {
  if (g === 'plus') assert.ok(t.a + t.b === t.r && t.r <= max && t.a > 0 && t.b > 0, wo);
  if (g === 'minus') assert.ok(t.a - t.b === t.r && t.r > 0 && t.a <= max, wo);
  if (g === 'times') assert.equal(t.a * t.b, t.r, wo);
  if (g === 'row') assert.ok(t.a >= 1 && t.a + 3 * (t.lo || 1) <= max && t.r === t.a + t.b * (t.lo || 1), wo);
  if (g === 'compare') assert.ok(t.a !== t.b && Math.min(t.a, t.b) >= 1 && Math.max(t.a, t.b) <= (max > 20 ? max : 12) && t[t.r] === Math.max(t.a, t.b), wo);
  if (g === 'letter') for (const p of s.avoid) assert.ok(!p.every(b => t.options.includes(b)), wo);
}));
test('Neue Spiele sind lösbar', () => jede(NEU, (t, g, max, s, wo) => {
  if (g === 'hop') assert.ok(t.r >= t.lo && t.r <= t.hi && t.a >= t.lo && t.a <= t.hi && t.r !== t.a, wo);
  if (g === 'sort') assert.equal(new Set(t.nums).size, t.nums.length, wo);
  if (g === 'pattern') { // Das Muster muss sich mit der Antwort wirklich wiederholen, und nur mit ihr
    const passt = r => { const x = [...t.seq, r]; return [2, 3, 4].some(n => x.length >= 2 * n && x.every((p, i) => p === x[i % n])); };
    assert.ok(passt(t.r), wo); for (const o of t.options) if (o !== t.r) assert.ok(!passt(o), wo + o);
  }
  if (g === 'mirror') assert.ok(t.cells.length === new Set(t.cells).size && t.cells.every(c => c < t.rows * t.cols), wo);
  if (g === 'missing') assert.ok(t.pics.includes(t.r) && !t.rest.includes(t.r) && t.options.filter(o => t.pics.includes(o)).length === 1, wo);
  if (g === 'pairs') for (const c of t.cards) assert.equal(t.cards.filter(d => d.v === c.v).length, 2, wo);
  if (g === 'spell') assert.equal([...t.letters].sort().join(''), [...s.words[t.word][0]].sort().join(''), wo);
  if (g === 'clock') assert.ok(t.options.every(o => o >= 60 && o < 780), wo);
  if (g === 'shop') assert.ok(t.a >= 1 && t.a <= max, wo);
  if (g === 'save') assert.ok(t.r > 0 && t.a + t.r === t.b, wo);
  if (g === 'div') assert.ok(t.a % t.b === 0 && t.r === t.a / t.b && t.r > 1 && (max < 100 || t.a <= max), wo);
  if (g === 'gap') assert.ok(t.r === t.b && t.b > 0 && (t.op === 'times' ? t.a * t.b : t.a + t.b) <= max, wo);
  if (g === 'text') assert.ok(Number.isInteger(t.r) && t.r > 0 && t.r <= max && s.sachen[t.word](t.a, t.b).includes(t.a), wo);
  if (g === 'change') assert.ok(t.r > 0 && t.b > 0 && t.b + t.r === t.a && t.a <= max, wo);
  if (g === 'legs') assert.equal(W.TIERE[t.word].beine, t.r, wo);
  if (g === 'food') assert.ok(!W.TIERE[t.word].nicht.includes(t.r), wo);
  if (g === 'home') assert.ok(t.options.every(o => o === t.r || !W.TIERE[t.word].auch.includes(o)), wo);
}));
test('Eigene Aufgaben werden gelesen', () => {
  const { tasks, bad } = A.lies('7+5, 12 - 4; 3x6\n12:3, 8·2=, ٧+٥, 4-9, 7:2, 5:0, hallo, 0+3, 7+5-3');
  assert.deepEqual(tasks.map(t => A.fertig(t, SPRACHEN.de).r), [12, 8, 18, 4, 16, 12, 3]);
  assert.deepEqual(bad, ['4-9', '7:2', '5:0', 'hallo', '7+5-3']);
  for (const t of A.lies('5-5, 99+99, 100x100, 1-1, 0x4').tasks) { const f = A.fertig(t, SPRACHEN.de); assert.ok(f.options.includes(f.r) && new Set(f.options).size === 3); }
});
test('Fehler kommen nach 1, 3 und 7 Tagen wieder', () => {
  const t = { g: 'plus', op: 'plus', a: 3, b: 4 }; let k = [], jetzt = 0;
  k = A.merke(k, t, true, jetzt); assert.equal(k.length, 0);
  k = A.merke(k, t, false, jetzt); assert.equal(A.faellig(k, jetzt, 'de').length, 0);
  for (const tage of [1, 3, 7]) { jetzt += tage * A.TAG; assert.equal(A.faellig(k, jetzt, 'de').length, 1); k = A.merke(k, t, true, jetzt); }
  assert.equal(k.length, 0);
  k = A.merke([], { g: 'letter', lang: 'tr', word: 'mond' }, false, 0);
  assert.equal(A.faellig(k, A.TAG, 'de').length, 0); assert.equal(A.faellig(k, A.TAG, 'tr').length, 1);
});
test('Gemerkte Aufgaben lassen sich wieder aufbauen', () => jede(NEU, (t, g, max, s, wo) => {
  const k = A.merke([], t, false, 0); if (!k.length) return;
  const n = A.fertig(k[0].t, s); assert.equal(n.r, t.r, wo);
}));
test('Alle Sprachen sind vollständig, alle Bilder vorhanden', () => {
  const soll = Object.keys(SPRACHEN.de).sort();
  for (const [code, s] of Object.entries(SPRACHEN)) {
    assert.deepEqual(Object.keys(s).sort(), soll, code);
    assert.ok(Object.keys(s.words).length >= 10, code);
    for (const [b, [w, c]] of Object.entries(s.words)) { bild(b); assert.equal(w[0].toLocaleUpperCase(code), c, `${code}: ${w}`); }
    const w = W.WISSEN[code];
    for (const n of [0, 2, 4, 6]) assert.ok(w.beine[n], code); assert.ok(w.ei.a && w.ei.b, code);
    for (const n of Object.keys(W.GESCHICHTEN)) assert.ok(s['n_' + n], code + n);
    for (const [n, g] of Object.entries(W.GESCHICHTEN)) {
      assert.equal(w.story[n].s.length, g.s.length, code + n); assert.equal(w.story[n].q.length, g.q.length, code + n);
      for (const q of w.story[n].q) assert.equal(q.length, 4, code + n);
      [...g.s, ...g.q.flat()].forEach(bild);
    }
    for (const [n, t] of Object.entries(W.TIERE)) {
      bild(n); if (t.frisst) { [t.frisst, ...t.nicht].forEach(bild); assert.ok(w.tiere[n][0], code + n); }
      assert.ok(w.tiere[n][1], code + n); if (t.wohnt) assert.ok(w.tiere[n][2], code + n);
    }
  }
  W.ORTE.forEach(o => bild('ort-' + o)); A.DINGE.forEach(bild); Object.keys(W.BEDARF).forEach(bild);
});
test('Arbeitsblätter haben genug verschiedene Aufgaben', () => {
  for (const [code, s] of Object.entries(SPRACHEN)) for (const max of [5, 10, 20, 100, 1000]) for (const [g, n] of [['plus', 8], ['minus', 8], ['times', max === 5 ? 1 : 4], ['count', 5], ['letter', 10]]) {
    const b = A.blatt(g, n, max, s, code); assert.equal(b.length, n, code + g + max);
  }
});
test('Jede Klasse hat genug passende Spiele, Klassen steigen an', () => {
  for (const [max] of A.KLASSEN) assert.ok(['plus', 'minus', 'compare', 'row', 'hop', 'sort'].every(g => A.passt(g, max)));
  assert.ok(!A.passt('times', 5) && !A.passt('count', 100) && A.passt('div', 100) && !A.passt('div', 20));
  for (const s of Object.values(SPRACHEN)) { assert.equal(s.klassen.length, A.KLASSEN.length); assert.equal(s.sachen.length, 6); }
});
test('Aufnahmen passen zu Dateien und Texten', () => {
  const { dateien, saetze } = require('../spielen/stimme.js').de, sw = fs.readFileSync(path.join(wurzel, 'sw.js'), 'utf8');
  for (const d of dateien) { assert.ok(fs.existsSync(path.join(wurzel, 'stimme', d)), d); assert.ok(sw.includes(d.slice(3, -4)), d); }
  for (const [t, [d, von, lang]] of Object.entries(saetze)) assert.ok(dateien[d] && von >= 0 && lang > .2 && lang < 25, t);
  const s = SPRACHEN.de, fehlt = [s.hello, s.done, s.bye, ...s.yes, ...Object.keys(s).filter(k => /^[qh][A-Z]/.test(k)).map(k => s[k])].filter(t => !saetze[t]);
  assert.deepEqual(fehlt, [], 'Satz geändert? Dann neu aufnehmen oder den Eintrag in stimme.js löschen');
});
test('Offline-Liste enthält alle Dateien', () => {
  const quelle = fs.readFileSync(path.join(wurzel, 'sw.js'), 'utf8'), liste = quelle.match(/`([^`]+)`\.split/)[1].split(/\s+/);
  const da = fs.readdirSync(path.join(wurzel, 'img')).filter(f => f.endsWith('.webp')).map(f => f.replace('.webp', ''));
  assert.deepEqual([...liste].sort(), da.sort());
  for (const f of fs.readdirSync(wurzel).filter(f => /\.(js|css|html)$/.test(f) && f !== 'sw.js')) assert.ok(quelle.includes(`'${f}'`), f);
});
