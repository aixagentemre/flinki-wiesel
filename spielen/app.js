{
const $ = id => document.getElementById(id);
const ROUNDS = 5, KURZ = { pairs: 2, melody: 3 }; // Paare und Melodien dauern länger
const STORYS = Object.keys(GESCHICHTEN);
// Bereiche der Startseite: [Name, Bild, [[Spiel, Bild], ...]]
const BEREICHE = [
  ['rechnen', 'apfel', [['count', 'apfel'], ['plus', 'erdbeere'], ['minus', 'eichel'], ['compare', 'fisch'], ['row', 'baum'], ['hop', 'frosch'], ['sort', 'ball'], ['times', 'stern'], ['div', 'eichel'], ['gap', 'schluessel'], ['text', 'buch']]],
  ['knobeln', 'schluessel', [['pattern', 'blume'], ['mirror', 'schmetterling'], ['missing', 'maus'], ['pairs', 'pilz'], ['melody', 'vogel']]],
  ['sprache', 'buch', [['letter', 'ente'], ['spell', 'haus'], ['clock', 'sonne']]],
  ['geld', 'muenzen', [['geld', 'schein'], ['herkunft', 'brot'], ['gold', 'gold'], ['preis', 'ring'], ['shop', 'muenzen'], ['change', 'eisbecher'], ['save', 'spardose'], ['need', 'jacke']]],
  ['tiere', 'igel', [['food', 'gras'], ['home', 'loewe'], ['who', 'panda'], ['legs', 'biene'], ['eggs', 'huhn'], ['biene', 'blume'], ['winter', 'eichhoernchen']]]
];
const ALLE = BEREICHE.flatMap(b => b[2].map(s => s[0]));
const BUNT = ALLE.filter(g => !STORYS.includes(g) && g !== 'pairs');
const KLASSEN = Aufgaben.KLASSEN, KLASSENBILD = ['ball', 'apfel', 'stern', 'buch', 'schluessel'];
const AN_SPRACHE = ['letter', 'spell'];
// Meine Welt: Orte in der Reihenfolge, in der sie dazukommen. Was darin steht: [Bild, links %, unten %, Breite %]
const WELT = [
  ['wald', [['blume', 30, 8, 8], ['pilz', 62, 6, 9], ['igel', 44, 20, 13], ['vogel', 20, 74, 9], ['hase', 70, 26, 11], ['schmetterling', 52, 58, 8], ['eichhoernchen', 84, 40, 11], ['frosch', 16, 14, 11], ['biene', 36, 50, 7], ['maus', 80, 12, 9], ['ente', 57, 34, 11], ['apfel', 73, 72, 5], ['katze', 28, 28, 11], ['haus', 41, 38, 12], ['huhn', 5, 30, 11], ['kuh', 60, 44, 11], ['erdbeere', 47, 5, 6], ['sonne', 44, 78, 14], ['ball', 32, 18, 7], ['winken', 86, 16, 13]]],
  ['savanne', [['sonne', 8, 74, 15], ['gras', 30, 8, 13], ['elefant', 12, 24, 27], ['giraffe', 57, 26, 21], ['schmetterling', 42, 62, 8], ['loewe', 38, 10, 22], ['vogel', 68, 72, 8], ['maus', 68, 10, 9], ['biene', 85, 30, 6], ['winken', 4, 4, 14]]],
  ['meer', [['fisch', 18, 56, 15], ['delfin', 50, 62, 26], ['krake', 38, 12, 21], ['fisch', 68, 40, 11], ['gold', 64, 7, 13], ['fisch', 30, 40, 9], ['delfin', 12, 72, 18], ['stern', 22, 9, 8], ['fisch', 60, 52, 8], ['ring', 82, 8, 7]]],
  // Nur Pinguine: Eisbären leben am anderen Ende der Erde
  ['eis', [['pinguin', 30, 12, 15], ['mond', 80, 78, 10], ['pinguin', 47, 8, 13], ['stern', 12, 82, 6], ['delfin', 50, 43, 11], ['pinguin', 8, 22, 9], ['stern', 44, 86, 5], ['pinguin', 64, 18, 10], ['pinguin', 74, 33, 8], ['winken', 82, 8, 14]]]
];
const PLATZ = WELT.flatMap(([ort, dinge], o) => dinge.map(d => ({ ort, o, d })));

// P bleibt auf dem Gerät gespeichert, S ist der laufende Spielstand
let P = { lang: 'de', sound: true, max: 5, limit: 10, box: [], stats: {}, own: '', wald: 0, gewaehlt: false, glatt: 0, schwer: 0 };
let S = { screen: 'home', tab: 0, game: 'count', round: 0, total: ROUNDS, list: [], task: null, x: {}, tapped: [], wrong: [], versucht: false, msg: 'hello', pose: 'winken', since: 0, solved: false };
let uhren = [];
const spaeter = (f, ms) => uhren.push(setTimeout(f, ms));
const stopp = () => { uhren.forEach(clearTimeout); uhren = []; };

const T = () => SPRACHEN[P.lang];
const num = n => new Intl.NumberFormat(T().digits).format(n);
const name = g => T()['n_' + g] || T()[g];
const klasse = () => Aufgaben.stufe(P.max);
const gross = g => g[0].toUpperCase() + g.slice(1);
const text = () => S.msg === 'yes' ? T().yes[S.round % 4] : S.msg === 'page' ? name(S.task.word) : S.msg === 'wald' ? weltText() : T()[S.msg];
const weltText = () => {
  const [ort, dinge] = WELT[S.ort || 0], vor = WELT.slice(0, S.ort || 0).reduce((n, w) => n + w[1].length, 0);
  return T().waldText(T()['o_' + ort], num(Math.max(0, Math.min(dinge.length, P.wald - vor))), num(dinge.length));
};
const save = () => { try { localStorage.setItem('flinki', JSON.stringify(P)); } catch {} };
const esc = s => s.replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);

// Flinkis eigene Stimme: spielt Aufnahmen aus stimme.js nacheinander ab
const Aufnahme = (() => {
  let ton = null, lauf = 0, quellen = []; const geladen = {};
  const hole = d => geladen[d] ||= fetch('stimme/' + d).then(r => { if (!r.ok) throw r.status; return r.arrayBuffer(); }).then(b => ton.decodeAudioData(b)).catch(e => { delete geladen[d]; throw e; });
  const bereit = () => { ton ||= new (window.AudioContext || window.webkitAudioContext)(); return ton; };
  const stopp = () => { lauf++; quellen.forEach(q => { try { q.stop(); } catch {} }); quellen = []; };
  return {
    stopp,
    vorladen() { try { bereit(); hole(STIMME[P.lang].dateien[0]).catch(() => {}); } catch {} },
    kann: teile => !!STIMME[P.lang] && teile.every(t => STIMME[P.lang].saetze[t]),
    async spiele(teile) {
      stopp(); const ich = lauf, { dateien, saetze } = STIMME[P.lang];
      bereit(); ton.resume().catch(() => {});
      const puffer = await Promise.all(teile.map(t => hole(dateien[saetze[t][0]])));
      if (ich !== lauf) return;
      if (ton.state !== 'running') await Promise.race([ton.resume(), new Promise(r => setTimeout(r, 400))]);
      if (ich !== lauf || ton.state !== 'running') return; // vor dem ersten Tippen erlaubt der Browser keinen Ton
      let zeit = ton.currentTime + .03;
      teile.forEach((t, i) => { const [, von, lang] = saetze[t], q = ton.createBufferSource(); q.buffer = puffer[i]; q.connect(ton.destination); q.start(zeit, von, lang); quellen.push(q); zeit += lang + .12; });
    }
  };
})();
// Liest vor: mit Flinkis Stimme, wenn alles aufgenommen ist, sonst mit der Stimme des Geräts
function speak(...teile) {
  teile = teile.flat().filter(Boolean);
  try {
    speechSynthesis.cancel(); Aufnahme.stopp();
    if (!P.sound || !teile.length) return;
    if (Aufnahme.kann(teile)) return void Aufnahme.spiele(teile).catch(() => geraet(teile.join(' ')));
  } catch {}
  geraet(teile.join(' '));
}
function geraet(words) {
  try {
    const v = speechSynthesis.getVoices().find(x => x.lang.toLowerCase().startsWith(P.lang));
    const u = new SpeechSynthesisUtterance(words);
    u.lang = T().voice; if (v) u.voice = v; u.rate = .9; u.pitch = 1.15;
    speechSynthesis.speak(u);
  } catch {}
}
const wort = () => S.task?.g === 'letter' ? T().words[S.task.word][0] : '';
function sprich() {
  const feld = S.screen === 'play' && SPIELFELD[S.task.g];
  const dazu = S.screen !== 'play' ? '' : S.solved ? feld?.fakt?.(S.task, H) || '' : wort() || feld?.sagt?.(S.task, H) || '';
  speak(S.task?.g === 'page' && S.task.a ? '' : text(), dazu); // Titel nur auf der ersten Seite
}

/* ---------- Spielablauf ---------- */
// Helfer für die Spiele in spiele.js
const H = {
  get S() { return S; }, get frage() { return T().dir === 'rtl' ? '؟' : '?'; },
  T, num, W: () => WISSEN[P.lang], S_sound: () => P.sound, spaeter, sprich,
  neu: () => draw(), sage: w => speak(w), gut: w => gut(w), falsch: () => falsch(),
  weiter() { S.round++; next(); }, mal: () => P.lang === 'de' ? '·' : '×'
};
function newTask() {
  stopp();
  if (S.list.length) S.task = Aufgaben.fertig(S.list[S.round], T());
  else {
    const alt = S.task;
    const bunt = BUNT.filter(x => x !== alt?.g && Aufgaben.passt(x, P.max));
    const g = S.game === 'mix' ? bunt[Math.floor(Math.random() * bunt.length)] : S.game;
    for (let i = 0; i < 20; i++) { S.task = Aufgaben.neu(g, P.max, T(), P.lang); if (!alt || Aufgaben.id(S.task) !== Aufgaben.id(alt)) break; }
  }
  const g = S.task.g;
  Object.assign(S, { x: {}, tapped: [], wrong: [], versucht: false, solved: false, pose: 'erklaeren', msg: g === 'page' ? 'page' : 'q' + gross(g) });
}
function los() { draw(); sprich(); SPIELFELD[S.task.g]?.los?.(S.task, S.x, H); }
function start(game) {
  stopp();
  const list = game === 'own' ? Aufgaben.lies(P.own).tasks : game === 'repeat' ? Aufgaben.faellig(P.box, Date.now(), P.lang).slice(0, 10) : STORYS.includes(game) ? Aufgaben.geschichte(game) : [];
  if ((game === 'own' || game === 'repeat') && !list.length) return goHome();
  if (!S.since) S.since = Date.now();
  Object.assign(S, { game, list, total: list.length || KURZ[game] || ROUNDS, round: 0, fehler: 0, warte: 0, screen: 'play', task: null });
  newTask(); los();
}
function goHome() {
  if (!P.gewaehlt) return waehleKlasse();
  stopp();
  Object.assign(S, { screen: 'home', msg: 'hello', pose: 'winken', task: null, round: 0, list: [] });
  draw(); sprich();
}
function waehleKlasse() { stopp(); Object.assign(S, { screen: 'klasse', msg: 'qKlasse', pose: 'winken', task: null, round: 0, list: [] }); draw(); sprich(); }
function setzeKlasse(max) { Object.assign(P, { max, gewaehlt: true, glatt: 0, schwer: 0 }); save(); goHome(); }
function zeigeWald() { stopp(); Object.assign(S, { screen: 'wald', ort: PLATZ[Math.max(0, P.wald - 1)].o, msg: 'wald', pose: 'winken', task: null }); draw(); if (!STIMME[P.lang]) sprich(); }

// Nur der erste Versuch zählt für Übersicht und Merkkasten
function zaehle(ok) {
  if (S.versucht || S.task.g === 'pairs') return;
  S.versucht = true;
  const s = P.stats[S.task.g] ||= { ok: 0, all: 0 };
  s.all++; if (ok) s.ok++; else S.fehler++;
  P.box = Aufgaben.merke(P.box, S.task, ok, Date.now()); save();
}
function falsch() {
  zaehle(false);
  const t = S.task, gr = Math.max(t.a || 0, t.b || 0) > 20;
  S.tapped = []; S.pose = 'denken'; S.warte = Date.now() + 1200; // kurz auf den Tipp hören statt wild weiterklicken
  S.msg = t.g === 'compare' && gr ? 'hStellen' : t.g === 'row' && t.lo ? 'hSchritt' : ['plus', 'minus', 'times'].includes(t.g) && gr ? 'hOwn' : 'h' + gross(t.g);
  draw(); speak(text());
}
function gut(gesagt = '') {
  zaehle(true); stopp();
  S.solved = true; S.round++; S.pose = 'jubeln'; S.msg = 'yes';
  draw(); hop();
  const fakt = SPIELFELD[S.task.g]?.fakt?.(S.task, H);
  speak(gesagt, text(), fakt);
  if (!fakt && gesagt.length > 1) spaeter(next, 2900); else
  if (!fakt) spaeter(next, 2300); // Fakten soll man in Ruhe lesen können
}
function answer(n) {
  if (S.solved || S.wrong.includes(n) || Date.now() < S.warte) return;
  if (n !== S.task.r) { S.wrong.push(n); return falsch(); }
  gut(!SPIELFELD[S.task.g] && typeof n === 'number' ? num(n) : wort());
}
function next() {
  if (S.round < S.total) { newTask(); return los(); }
  stopp();
  const rest = S.since && Date.now() - S.since > P.limit * 60000;
  // Zwei Runden ohne Fehler: schwerere Klasse anbieten. Zwei Runden mit vielen Fehlern: leichtere
  if (!S.list.length && !['pairs', 'need', 'food', 'home', 'who', 'legs', 'eggs'].includes(S.game)) {
    P.glatt = S.fehler ? 0 : P.glatt + 1; P.schwer = S.fehler >= 3 ? P.schwer + 1 : 0;
  }
  S.stufe = P.glatt >= 2 && klasse() < 4 ? 1 : P.schwer >= 2 && klasse() > 0 ? -1 : 0;
  if (S.stufe) P.glatt = P.schwer = 0;
  save();
  S.dazu = P.wald < PLATZ.length ? P.wald : -1;
  if (S.dazu >= 0) { P.wald++; save(); }
  Object.assign(S, { screen: rest ? 'bye' : 'end', msg: rest ? 'bye' : 'done', pose: rest ? 'winken' : 'jubeln' });
  if (rest) S.since = 0;
  draw(); sprich();
}
function hop() { const p = $('pose'); p.classList.remove('hop'); void p.offsetWidth; p.classList.add('hop'); }
function tap(i) {
  if (S.solved || S.tapped.includes(i)) return;
  S.tapped.push(i); draw(); speak(num(S.tapped.length));
  document.querySelector(`[data-i="${i}"]`)?.focus({ preventScroll: true });
}

/* ---------- Anzeige ---------- */
const bild = (pic, n) => `<span class="thing"><img src="img/${pic}.webp" alt=""></span>`.repeat(n);
function feld() {
  const t = S.task, spiel = SPIELFELD[t.g], k = document.activeElement?.dataset?.k;
  $('feld').className = 'f-' + t.g;
  $('feld').innerHTML = spiel.feld(t, S.x, H) + (S.solved && spiel.fakt ? `<button data-k="__weiter" class="breit">${T().ok}</button>` : '');
  if (k) $('feld').querySelector(`[data-k="${CSS.escape(k)}"]:not(:disabled)`)?.focus({ preventScroll: true });
}
function karte() {
  const t = S.task, op = t.op || t.g, zeigen = { count: t.a, plus: t.a + t.b, minus: t.a, times: t.a * t.b }[op];
  const sachen = zeigen > 0 && zeigen <= (op === 'times' ? 25 : 20) && (t.g !== 'own' || op !== 'times' || Math.max(t.a, t.b) <= 6);
  const groesse = op === 'times' ? (Math.max(t.a, t.b) <= 3 ? 64 : Math.max(t.a, t.b) <= 6 ? 42 : 24) : zeigen <= 5 ? 84 : zeigen <= 10 ? 62 : 46;
  const one = i => {
    const gone = op === 'minus' && i >= t.a - t.b, k = S.tapped.indexOf(i);
    return `<button class="thing${gone ? ' gone' : ''}" data-i="${i}" ${gone ? 'disabled' : ''} aria-label="${T().thing}"><img src="img/${t.pic}.webp" alt="">${k < 0 ? '' : `<i>${num(k + 1)}</i>`}</button>`;
  };
  const group = (from, to) => `<div class="group">${Array.from({ length: to - from }, (_, k) => one(from + k)).join('')}</div>`;
  const th = $('things');
  th.hidden = !sachen; th.className = op === 'times' ? 'rows' : zeigen > 10 ? 'viele' : ''; th.style.setProperty('--s', groesse + 'px');
  th.innerHTML = !sachen ? '' : op === 'times' ? Array.from({ length: t.a }, (_, k) => group(k * t.b, (k + 1) * t.b)).join('')
    : op === 'plus' ? [t.a && group(0, t.a), t.b && group(t.a, t.a + t.b)].filter(Boolean).join('<span class="sign">+</span>') : group(0, t.a);

  const frage = T().dir === 'rtl' ? '؟' : '?', zeichen = { plus: '+', minus: '−', times: P.lang === 'de' ? '·' : '×', div: P.lang === 'en' ? '÷' : ':' }[op];
  $('sum').hidden = !zeichen; $('sum').className = sachen ? '' : 'big';
  $('sum').innerHTML = zeichen ? [num(t.a), zeichen, num(t.b), '=', S.solved ? num(t.r) : frage].map(x => `<span>${x}</span>`).join('') : '';

  $('row').hidden = t.g !== 'row';
  $('row').innerHTML = t.g === 'row' ? [0, 1, 2, 3].map(i => i === t.b && !S.solved ? `<span class="gap">${frage}</span>` : `<span>${num(t.a + i * (t.lo || 1))}</span>`).join('') : '';

  $('word').hidden = t.g !== 'letter';
  if (t.g === 'letter') {
    const w = wort(), luecke = P.lang === 'ar' ? ('أدذرزو'.includes(w[0]) ? '؟ ' : '؟ـ') + w.slice(1) : '_' + w.slice(1);
    $('word').innerHTML = `<img src="img/${t.word}.webp" alt=""><span>${S.solved ? w : S.wrong.length ? luecke : ''}</span>`;
    $('word').ariaLabel = T().listen;
  }
}
function antworten() {
  const t = S.task, zwei = t.g === 'compare', spiel = SPIELFELD[t.g];
  $('card').hidden = zwei || !!spiel; $('feld').hidden = !spiel;
  $('answers').hidden = !t.options || spiel?.versteckt?.(S.x) || (S.solved && spiel?.fakt);
  $('answers').className = (zwei ? 'two' : 'a-' + t.g) + (t.options?.length === 4 ? ' vier' : '') + (zwei && Math.max(t.a, t.b) > 12 ? ' zahlen' : '');
  if (!t.options) return;
  $('answers').style.setProperty('--s', Math.max(t.a, t.b) <= 4 ? '62px' : '44px');
  $('answers').innerHTML = t.options.map((n, i) => {
    const no = S.wrong.includes(n), ok = S.solved && n === t.r;
    const seite = i === (T().dir === 'rtl' ? 1 : 0) ? T().left : T().right;
    const inhalt = zwei && Math.max(t.a, t.b) > 12 ? `<b class="zahl">${num(t[n])}</b>` : spiel?.wahl ? spiel.wahl(n, t, H) : zwei ? `<span class="group">${bild(t.pic, t[n])}</span>${S.solved || S.wrong.length ? `<span>${num(t[n])}</span>` : ''}` : typeof n === 'number' ? num(n) : n;
    return `<button data-n="${n}" ${zwei ? `aria-label="${seite}"` : ''} class="${no ? 'no' : ok ? 'right' : ''}" ${no || S.solved ? 'disabled' : ''}>${inhalt}</button>`;
  }).join('');
}
function startseite() {
  const t = T(), wieder = Aufgaben.faellig(P.box, Date.now(), P.lang).length, eigene = Aufgaben.lies(P.own).tasks.length;
  const kachel = ([g, p, n], k = '') => `<button data-game="${g}" class="${k}"><img src="img/${p}.webp" alt=""><span>${name(g)}</span>${n ? `<b>${num(n)}</b>` : ''}</button>`;
  $('extra').innerHTML = [['mix', 'stern'], ['wald', 'baum', P.wald], wieder && ['repeat', 'katze', wieder], eigene && ['own', 'buch', eigene]].filter(Boolean).map(e => kachel(e, 'extra')).join('');
  $('tabs').innerHTML = BEREICHE.map(([b, p], i) => `<button data-tab="${i}" aria-pressed="${i === S.tab}"><img src="img/${p}.webp" alt=""><span>${t['b_' + b]}</span></button>`).join('');
  $('games').innerHTML = BEREICHE[S.tab][2].filter(([g]) => Aufgaben.passt(g, P.max)).map(s => kachel(s)).join('');
  $('level').innerHTML = `<button id="stufe"><img src="img/${KLASSENBILD[klasse()]}.webp" alt=""><span>${t.klassen[klasse()]}</span><small>${t.wechseln}</small></button>`;
}
function klassen() {
  const t = T();
  $('klassen').innerHTML = KLASSEN.map(([max, von, bis], i) => `<button data-max="${max}" aria-pressed="${P.gewaehlt && max === P.max}"><img src="img/${KLASSENBILD[i]}.webp" alt=""><span>${t.klassen[i]}<small>${t.alter(num(von), num(bis))} · ${t.upTo} ${num(max)}</small></span></button>`).join('');
}
function welt() {
  const offen = PLATZ[Math.max(0, P.wald - 1)].o, bild = o => WELT[o][0] === 'wald' ? 'img/wald.webp' : `img/welt-${WELT[o][0]}.webp`;
  $('waldBild').style.backgroundImage = `url(${bild(S.ort)})`;
  $('waldBild').innerHTML = PLATZ.slice(0, P.wald).filter(p => p.o === S.ort).map(({ d: [p, l, u, b] }) => `<img src="img/${p}.webp" alt="" style="left:${l}%;bottom:${u}%;width:${b}%">`).join('');
  $('orte').innerHTML = WELT.map(([ort], o) => `<button data-ort="${o}" aria-pressed="${o === S.ort}" ${o > offen ? 'disabled' : ''}><img src="img/ort-${ort}.webp" alt=""><span>${T()['o_' + ort]}</span></button>`).join('');
}
function draw() {
  const t = T(), play = S.screen === 'play', home = S.screen === 'home', wald = S.screen === 'wald', kl = S.screen === 'klasse', over = !play && !home && !wald && !kl;
  document.documentElement.lang = P.lang; document.documentElement.dir = t.dir;
  $('app').className = S.screen;
  $('home').hidden = !home; $('play').hidden = !play; $('end').hidden = !over; $('wald').hidden = !wald; $('klasse').hidden = !kl;
  $('homeBtn').style.visibility = home || (kl && !P.gewaehlt) ? 'hidden' : ''; $('stars').style.visibility = home || wald || kl ? 'hidden' : '';
  $('stars').innerHTML = S.total > 5 ? `<img src="img/stern.webp" alt="">${num(S.round)} / ${num(S.total)}`
    : Array.from({ length: S.total }, (_, i) => `<img src="img/stern.webp" alt="" class="${i < S.round ? 'on' : 'off'}">`).join('');
  $('say').textContent = text();
  for (const p of ['winken', 'erklaeren', 'denken', 'jubeln']) $('p-' + p).classList.toggle('on', p === S.pose);
  $('lang').value = P.lang; $('lang').ariaLabel = t.lang;
  $('homeBtn').ariaLabel = t.home; $('listen').ariaLabel = t.listen; $('sound').ariaLabel = t.sound; $('sound').ariaPressed = P.sound;
  $('waves').style.display = P.sound ? '' : 'none'; $('mute').style.display = P.sound ? 'none' : '';
  $('note').textContent = t.note; $('parents').textContent = t.parents;
  $('parents').hidden = $('note').hidden = play;
  if (home) startseite();
  if (play) { SPIELFELD[S.task.g] ? feld() : karte(); antworten(); }
  if (wald) welt();
  if (kl) klassen();
  if (over) {
    $('won').innerHTML = '<img src="img/stern.webp" alt="">'.repeat(Math.min(5, S.total));
    $('dazu').hidden = S.dazu < 0;
    if (S.dazu >= 0) $('dazu').innerHTML = `<img src="img/${PLATZ[S.dazu].d[0]}.webp" alt=""><span>${t.newInWald}</span>`;
    $('andere').hidden = !S.stufe;
    if (S.stufe) $('andere').innerHTML = `<small>${S.stufe > 0 ? t.zuLeicht : t.zuSchwer}</small><span>${t.klassen[klasse() + S.stufe]}</span>`;
    $('again').textContent = t.again; $('again').hidden = S.screen === 'bye'; $('toHome').textContent = t.home;
  }
}

/* ---------- Eltern-Bereich ---------- */
let schloss = 0;
function eltern(msg = '') {
  const t = T();
  for (const [id, k] of Object.entries({ aTitle: 'parents', aClose: 'close', gateOk: 'ok', ownT: 'ownTitle', ownH: 'ownHelp', ownSave: 'save', rowAdd: 'addRow', timeT: 'time', statT: 'stats', statH: 'statsHelp', blattT: 'pTitle', blattH: 'pHelp', reset: 'reset', privacy: 'privacy' })) $(id).textContent = t[k];
  $('ownText').ariaLabel = t.ownTitle; $('rowPick').ariaLabel = t.times;
  $('msg').textContent = msg;
  $('rowPick').innerHTML = [2, 3, 4, 5, 6, 7, 8, 9, 10].map(n => `<option value="${n}">× ${num(n)}</option>`).join('');
  $('blatt').innerHTML = ['rechnen', 'zaehlen', 'woerter'].map(a => `<button data-blatt="${a}">${t['p_' + a]}</button>`).join('');
  $('time').innerHTML = [5, 10, 15, 20].map(n => `<button data-min="${n}" aria-pressed="${n === P.limit}">${num(n)} ${t.min}</button>`).join('');
  const gespielt = [...ALLE, 'quiz', 'own'].filter(g => P.stats[g]?.all);
  $('statH').hidden = !gespielt.length;
  $('stats').innerHTML = gespielt.map(g => { const { ok, all } = P.stats[g]; return `<div><span>${name(g)}</span><u style="--w:${Math.round(ok / all * 100)}%"></u><span>${num(ok)} / ${num(all)}</span></div>`; }).join('') || esc(t.none);
  $('openT').textContent = `${t.open}: ${num(P.box.length)}`;
}
function oeffne() {
  const a = 6 + Math.floor(Math.random() * 4), b = 6 + Math.floor(Math.random() * 4);
  schloss = a * b;
  stopp(); try { speechSynthesis.cancel(); Aufnahme.stopp(); } catch {}
  eltern(); $('gateQ').textContent = `${T().gate} ${num(a)} × ${num(b)}?`;
  $('gateA').value = ''; $('gate').hidden = false; $('inside').hidden = true; $('ownText').value = P.own;
  $('adult').hidden = false; $('app').inert = true; $('gateA').focus();
}
function schliesse() { $('adult').hidden = true; $('app').inert = false; draw(); $('parents').focus(); }
const ziffern = s => +s.trim().replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d));
$('gate').onsubmit = e => {
  e.preventDefault();
  if (ziffern($('gateA').value) !== schloss) { $('gateA').value = ''; return $('gateA').focus(); }
  $('gate').hidden = true; $('inside').hidden = false; $('ownText').focus();
};
$('ownSave').onclick = () => {
  P.own = $('ownText').value.trim(); save();
  const { tasks, bad } = Aufgaben.lies(P.own);
  eltern(T().saved(num(tasks.length)) + (bad.length ? ` ${T().bad} ${bad.join(' · ')}` : ''));
};
$('rowAdd').onclick = () => {
  const n = +$('rowPick').value, alt = $('ownText').value.trim();
  $('ownText').value = (alt ? alt.replace(/,?$/, ', ') : '') + [2, 3, 4, 5, 6, 7, 8, 9, 10].map(k => `${k}x${n}`).join(', ');
  $('ownSave').click(); $('rowPick').value = n;
};
$('time').onclick = e => { const b = e.target.closest('[data-min]'); if (b) { P.limit = +b.dataset.min; save(); eltern(); } };
// Arbeitsblatt zum Ausdrucken: gleiche Aufgaben und Stufe wie in der App, dazu die Lösungen klein auf dem Kopf
function drucke(art) {
  const t = T(), zahlen = { plus: '+', minus: '−', times: H.mal(), div: P.lang === 'en' ? '÷' : ':' }, pic = (p, n = 1) => `<img src="img/${p}.webp" alt="">`.repeat(n);
  const gr = klasse() > 2, mach = (g, n) => Aufgaben.blatt(g, n, P.max, t, P.lang);
  let inhalt, loesung = [];
  if (art === 'rechnen') {
    const liste = gr ? [...mach('plus', 6), ...mach('minus', 6), ...mach('times', 4), ...mach('div', 4)] : klasse() ? [...mach('plus', 8), ...mach('minus', 8), ...mach('times', 4)] : [...mach('plus', 10), ...mach('minus', 10)];
    inhalt = liste.map(a => `<p><span>${num(a.a)} ${zahlen[a.g]} ${num(a.b)} =</span> <u></u></p>`).join(''); loesung = liste.map(a => num(a.r));
  } else if (art === 'zaehlen') {
    const liste = mach('count', P.max === 5 ? 4 : 6);
    inhalt = liste.map(a => `<p><span>${pic(a.pic, a.a)}</span><u></u></p>`).join(''); loesung = liste.map(a => num(a.r));
  } else {
    const liste = mach('letter', 10);
    inhalt = liste.map(a => `<p>${pic(a.word)}<u></u></p>`).join(''); loesung = liste.map(a => t.words[a.word][0]);
  }
  $('druck').className = 'b-' + art;
  $('druck').innerHTML = `<header><img src="img/erklaeren.webp" alt=""><div><h1>Flinki Wiesel</h1><h2>${t['p_' + art]}</h2></div><label>${t.pName} <u></u></label></header><div>${inhalt}</div><footer>${t.pKey}: <bdi>${loesung.map((l, i) => `${num(i + 1)}) ${l}`).join(' &nbsp; ')}</bdi></footer>`;
  Promise.all([...$('druck').querySelectorAll('img')].map(i => i.decode().catch(() => {}))).then(() => print());
}
$('blatt').onclick = e => { const b = e.target.closest('[data-blatt]'); if (b) drucke(b.dataset.blatt); };
let sicher = false;
$('reset').onclick = () => {
  if (!sicher) { sicher = true; $('reset').textContent = T().resetSure; setTimeout(() => { sicher = false; $('reset').textContent = T().reset; }, 4000); return; }
  sicher = false; P.box = []; P.stats = {}; P.wald = 0; save(); eltern();
};
$('parents').onclick = oeffne; $('aClose').onclick = schliesse;
$('adult').onkeydown = e => { if (e.key === 'Escape') schliesse(); };

/* ---------- Bedienung ---------- */
$('lang').innerHTML = Object.entries(SPRACHEN).map(([k, v]) => `<option value="${k}">${v.name}</option>`).join('');
$('lang').onchange = e => {
  P.lang = e.target.value; save(); if (STIMME[P.lang]) Aufnahme.vorladen();
  if (S.screen === 'play' && (AN_SPRACHE.includes(S.task.g) || S.game === 'mix')) return start(S.game); // Wörter gehören zur Sprache
  draw(); sprich();
};
$('sound').onclick = () => { P.sound = !P.sound; save(); draw(); sprich(); };
$('listen').onclick = sprich;
$('word').onclick = () => speak(wort());
$('homeBtn').onclick = $('toHome').onclick = goHome;
$('again').onclick = () => start(S.game);
$('games').onclick = $('extra').onclick = e => { const b = e.target.closest('[data-game]'); if (b) b.dataset.game === 'wald' ? zeigeWald() : start(b.dataset.game); };
$('tabs').onclick = e => { const b = e.target.closest('[data-tab]'); if (b) { S.tab = +b.dataset.tab; draw(); $('tabs').querySelector(`[data-tab="${S.tab}"]`).focus({ preventScroll: true }); speak(T()['b_' + BEREICHE[S.tab][0]]); } };
$('dazu').onclick = zeigeWald;
$('orte').onclick = e => { const b = e.target.closest('[data-ort]'); if (b && !b.disabled) { S.ort = +b.dataset.ort; draw(); $('orte').querySelector(`[data-ort="${S.ort}"]`).focus({ preventScroll: true }); if (!STIMME[P.lang]) sprich(); } };
$('feld').onclick = e => {
  const b = e.target.closest('[data-k]');
  if (!b || b.disabled) return;
  if (b.dataset.k === '__weiter') return next();
  if (!S.solved) SPIELFELD[S.task.g].klick(b.dataset.k, S.task, S.x, H);
};
$('level').onclick = e => { if (e.target.closest('#stufe')) waehleKlasse(); };
$('klassen').onclick = e => { const b = e.target.closest('[data-max]'); if (b) setzeKlasse(+b.dataset.max); };
$('andere').onclick = () => { const spiel = S.game; setzeKlasse(KLASSEN[klasse() + S.stufe][0]); if (spiel === 'mix' || Aufgaben.passt(spiel, P.max)) start(spiel); };
$('answers').onclick = e => { const b = e.target.closest('[data-n]'); if (b) answer(isNaN(b.dataset.n) ? b.dataset.n : +b.dataset.n); };
$('things').onclick = e => { const b = e.target.closest('[data-i]'); if (b && !b.disabled) tap(+b.dataset.i); };

function boot(old) {
  const wunsch = (navigator.language || 'de').slice(0, 2);
  P.lang = SPRACHEN[wunsch] ? wunsch : 'en';
  try {
    const p = JSON.parse(localStorage.getItem('flinki')) || {};
    if (SPRACHEN[p.lang]) P.lang = p.lang;
    if (KLASSEN.some(k => k[0] === p.max)) P.max = p.max;
    P.gewaehlt = p.gewaehlt === true; P.glatt = +p.glatt || 0; P.schwer = +p.schwer || 0;
    if ([5, 10, 15, 20].includes(p.limit)) P.limit = p.limit;
    if (p.sound === false) P.sound = false;
    if (Array.isArray(p.box)) P.box = p.box.filter(k => k?.t && k.due);
    if (p.stats && typeof p.stats === 'object') P.stats = p.stats;
    if (typeof p.own === 'string') P.own = p.own;
    if (p.wald > 0) P.wald = Math.min(PLATZ.length, Math.floor(p.wald));
  } catch {}
  if (SPRACHEN[location.hash.slice(1)]) P.lang = location.hash.slice(1); // z. B. spielen/#tr
  if (!P.gewaehlt) Object.assign(S, { screen: 'klasse', msg: 'qKlasse' });
  if (old?.S?.screen) { S = { ...S, ...old.S }; P = { ...P, ...old.P }; }
  draw();
  if (STIMME[P.lang]) Aufnahme.vorladen();
  if (S.screen === 'play') { if (!S.solved) { if (SPIELFELD[S.task.g]) { S.x = {}; draw(); SPIELFELD[S.task.g].los?.(S.task, S.x, H); } } else if (!SPIELFELD[S.task.g]?.fakt) spaeter(next, 1500); }
}
addEventListener('hashchange', () => { const l = location.hash.slice(1); if (SPRACHEN[l] && l !== P.lang) { P.lang = l; save(); S.screen === 'play' ? goHome() : draw(); } });
const hot = window.claude?.hot;
hot?.snapshot?.(() => ({ S, P }));
if (hot?.ready) hot.ready(d => boot(d)); else boot(hot?.data);

// Installieren und offline spielen, nur auf der eigenen Webseite
if (!window.claude && 'serviceWorker' in navigator && location.protocol.startsWith('http')) {
  document.head.insertAdjacentHTML('beforeend', '<link rel="manifest" href="manifest.webmanifest"><link rel="apple-touch-icon" href="img/icon-192.png">');
  navigator.serviceWorker.register('sw.js').catch(() => {});
}
}
