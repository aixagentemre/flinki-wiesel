const test = require('node:test'), assert = require('node:assert/strict'), fs = require('node:fs'), path = require('node:path');
const A = require('../spielen/aufgaben.js'), SPRACHEN = require('../spielen/sprachen.js');
const wurzel = path.join(__dirname, '..', 'spielen');
const SPIELE = ['count', 'plus', 'minus', 'compare', 'row', 'times', 'letter'];

test('Jede Aufgabe ist lösbar und hat eindeutige Antworten', () => {
  for (const [code, s] of Object.entries(SPRACHEN)) for (const g of SPIELE) for (const max of [5, 10, 20]) for (let i = 0; i < 400; i++) {
    const t = A.neu(g, max, s, code), wo = JSON.stringify({ code, max, t });
    assert.equal(t.options.filter(o => o === t.r).length, 1, wo);
    assert.equal(new Set(t.options).size, g === 'compare' ? 2 : 3, wo);
    if (g === 'plus') assert.ok(t.a + t.b === t.r && t.r <= max && t.a > 0 && t.b > 0, wo);
    if (g === 'minus') assert.ok(t.a - t.b === t.r && t.r > 0 && t.a <= max, wo);
    if (g === 'times') assert.equal(t.a * t.b, t.r, wo);
    if (g === 'row') assert.ok(t.a >= 1 && t.a + 3 <= max && t.r === t.a + t.b, wo);
    if (g === 'compare') assert.ok(t.a !== t.b && Math.min(t.a, t.b) >= 1 && Math.max(t.a, t.b) <= 12 && t[t.r] === Math.max(t.a, t.b), wo);
    if (g === 'letter') for (const p of s.avoid) assert.ok(!p.every(b => t.options.includes(b)), wo);
  }
});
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
test('Alle Sprachen sind vollständig, alle Bilder vorhanden', () => {
  const soll = Object.keys(SPRACHEN.de).sort();
  for (const [code, s] of Object.entries(SPRACHEN)) {
    assert.deepEqual(Object.keys(s).sort(), soll, code);
    assert.ok(Object.keys(s.words).length >= 10, code);
    for (const [bild, [w, b]] of Object.entries(s.words)) {
      assert.ok(fs.existsSync(path.join(wurzel, 'img', bild + '.webp')), bild);
      assert.equal(w[0].toLocaleUpperCase(code), b, `${code}: ${w}`);
    }
  }
});
test('Offline-Liste enthält alle Dateien', () => {
  const quelle = fs.readFileSync(path.join(wurzel, 'sw.js'), 'utf8');
  for (const b of fs.readdirSync(path.join(wurzel, 'img')).filter(f => f.endsWith('.webp'))) assert.ok(quelle.includes(b.replace('.webp', '')), b);
});
