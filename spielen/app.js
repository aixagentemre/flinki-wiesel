{
const $ = id => document.getElementById(id);
const ROUNDS = 5;
const SPIELE = [['count', 'apfel'], ['plus', 'erdbeere'], ['minus', 'eichel'], ['compare', 'fisch'], ['row', 'baum'], ['times', 'stern'], ['letter', 'ente']];
const FRAGE = { count: 'qCount', plus: 'qPlus', minus: 'qMinus', compare: 'qCompare', row: 'qRow', times: 'qTimes', letter: 'qLetter', own: 'qOwn' };
const TIPP = { count: 'hCount', plus: 'hPlus', minus: 'hMinus', compare: 'hCompare', row: 'hRow', times: 'hTimes', letter: 'hLetter', own: 'hOwn' };

// P bleibt auf dem Gerät gespeichert, S ist der laufende Spielstand
let P = { lang: 'de', sound: true, max: 5, limit: 10, box: [], stats: {}, own: '' };
let S = { screen: 'home', game: 'count', round: 0, total: ROUNDS, list: [], task: null, tapped: [], wrong: [], msg: 'hello', pose: 'winken', since: 0, solved: false };
let timer = 0;

const T = () => SPRACHEN[P.lang];
const num = n => new Intl.NumberFormat(T().digits).format(n);
const text = () => S.msg === 'yes' ? T().yes[S.round % 4] : T()[S.msg];
const save = () => { try { localStorage.setItem('flinki', JSON.stringify(P)); } catch {} };
const esc = s => s.replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);

// Liest vor, sofern das Gerät eine Stimme für die Sprache hat
function speak(words) {
  try {
    speechSynthesis.cancel();
    if (!P.sound) return;
    const v = speechSynthesis.getVoices().find(x => x.lang.toLowerCase().startsWith(P.lang));
    const u = new SpeechSynthesisUtterance(words);
    u.lang = T().voice; if (v) u.voice = v; u.rate = .9; u.pitch = 1.15;
    speechSynthesis.speak(u);
  } catch {}
}
const wort = () => S.task?.g === 'letter' ? T().words[S.task.word][0] : '';
const sprich = () => speak(text() + (S.screen === 'play' && !S.solved && wort() ? ' ' + wort() : ''));

/* ---------- Spielablauf ---------- */
function newTask() {
  if (S.list.length) S.task = Aufgaben.fertig(S.list[S.round], T());
  else {
    const alt = S.task && Aufgaben.id(S.task);
    for (let i = 0; i < 20; i++) { S.task = Aufgaben.neu(S.game, P.max, T(), P.lang); if (Aufgaben.id(S.task) !== alt) break; }
  }
  Object.assign(S, { tapped: [], wrong: [], solved: false, pose: 'erklaeren', msg: FRAGE[S.task.g] });
}
function start(game) {
  clearTimeout(timer);
  const list = game === 'own' ? Aufgaben.lies(P.own).tasks : game === 'repeat' ? Aufgaben.faellig(P.box, Date.now(), P.lang).slice(0, 10) : [];
  if ((game === 'own' || game === 'repeat') && !list.length) return goHome();
  if (!S.since) S.since = Date.now();
  Object.assign(S, { game, list, total: list.length || ROUNDS, round: 0, screen: 'play', task: null });
  newTask(); draw(); sprich();
}
function goHome() {
  clearTimeout(timer);
  Object.assign(S, { screen: 'home', msg: 'hello', pose: 'winken', task: null, round: 0, list: [] });
  draw(); sprich();
}
function answer(n) {
  if (S.solved || S.wrong.includes(n)) return;
  const t = S.task, ok = n === t.r;
  if (!S.wrong.length) { // nur der erste Versuch zählt für Übersicht und Merkkasten
    const s = P.stats[t.g] ||= { ok: 0, all: 0 };
    s.all++; if (ok) s.ok++;
    P.box = Aufgaben.merke(P.box, t, ok, Date.now()); save();
  }
  if (!ok) {
    S.wrong.push(n); S.tapped = []; S.pose = 'denken'; S.msg = TIPP[t.g];
    draw(); return sprich();
  }
  S.solved = true; S.round++; S.pose = 'jubeln'; S.msg = 'yes';
  draw(); hop(); speak((typeof n === 'number' ? num(n) + '. ' : wort() ? wort() + '. ' : '') + text());
  timer = setTimeout(next, 2300);
}
function next() {
  const rest = S.since && Date.now() - S.since > P.limit * 60000;
  if (S.round < S.total) newTask();
  else {
    Object.assign(S, { screen: rest ? 'bye' : 'end', msg: rest ? 'bye' : 'done', pose: rest ? 'winken' : 'jubeln' });
    if (rest) S.since = 0;
  }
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
  $('row').innerHTML = t.g === 'row' ? [0, 1, 2, 3].map(i => i === t.b && !S.solved ? `<span class="gap">${frage}</span>` : `<span>${num(t.a + i)}</span>`).join('') : '';

  $('word').hidden = t.g !== 'letter';
  if (t.g === 'letter') {
    const w = wort(), luecke = P.lang === 'ar' ? '؟ـ' + w.slice(1) : '_' + w.slice(1);
    $('word').innerHTML = `<img src="img/${t.word}.webp" alt=""><span>${S.solved ? w : S.wrong.length ? luecke : ''}</span>`;
    $('word').ariaLabel = T().listen;
  }
}
function antworten() {
  const t = S.task, zwei = t.g === 'compare';
  $('card').hidden = zwei; $('answers').className = zwei ? 'two' : '';
  $('answers').style.setProperty('--s', Math.max(t.a, t.b) <= 4 ? '62px' : '44px');
  $('answers').innerHTML = t.options.map((n, i) => {
    const no = S.wrong.includes(n), ok = S.solved && n === t.r;
    const seite = i === (T().dir === 'rtl' ? 1 : 0) ? T().left : T().right;
    const inhalt = zwei ? `<span class="group">${bild(t.pic, t[n])}</span>${S.solved || S.wrong.length ? `<span>${num(t[n])}</span>` : ''}` : typeof n === 'number' ? num(n) : n;
    return `<button data-n="${n}" ${zwei ? `aria-label="${seite}"` : ''} class="${no ? 'no' : ok ? 'right' : ''}" ${no || S.solved ? 'disabled' : ''}>${inhalt}</button>`;
  }).join('');
}
function startseite() {
  const t = T(), wieder = Aufgaben.faellig(P.box, Date.now(), P.lang).length, eigene = Aufgaben.lies(P.own).tasks.length;
  const extra = [wieder && ['repeat', 'sonne', wieder], eigene && ['own', 'buch', eigene]].filter(Boolean);
  $('games').innerHTML = [...extra, ...SPIELE].map(([g, p, n]) => `<button data-game="${g}" class="${n ? 'extra' : ''}"><img src="img/${p}.webp" alt=""><span>${t[g]}</span>${n ? `<b>${num(n)}</b>` : ''}</button>`).join('');
  $('level').innerHTML = `<span>${t.upTo}</span>` + [5, 10, 20].map(n => `<button data-max="${n}" aria-pressed="${n === P.max}">${num(n)}</button>`).join('');
}
function draw() {
  const t = T(), play = S.screen === 'play', home = S.screen === 'home', over = !play && !home;
  document.documentElement.lang = P.lang; document.documentElement.dir = t.dir;
  $('app').className = S.screen;
  $('home').hidden = !home; $('play').hidden = !play; $('end').hidden = !over;
  $('homeBtn').style.visibility = $('stars').style.visibility = home ? 'hidden' : '';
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
  if (play) { karte(); antworten(); }
  if (over) {
    $('won').innerHTML = '<img src="img/stern.webp" alt="">'.repeat(5);
    $('again').textContent = t.again; $('again').hidden = S.screen === 'bye'; $('toHome').textContent = t.home;
  }
}

/* ---------- Eltern-Bereich ---------- */
let schloss = 0, vorher = null;
function eltern(msg = '') {
  const t = T();
  for (const [id, k] of Object.entries({ aTitle: 'parents', aClose: 'close', gateOk: 'ok', ownT: 'ownTitle', ownH: 'ownHelp', ownSave: 'save', rowAdd: 'addRow', timeT: 'time', statT: 'stats', statH: 'statsHelp', reset: 'reset', privacy: 'privacy' })) $(id).textContent = t[k];
  $('ownText').ariaLabel = t.ownTitle; $('rowPick').ariaLabel = t.times;
  $('msg').textContent = msg;
  $('rowPick').innerHTML = [2, 3, 4, 5, 6, 7, 8, 9, 10].map(n => `<option value="${n}">× ${num(n)}</option>`).join('');
  $('time').innerHTML = [5, 10, 15, 20].map(n => `<button data-min="${n}" aria-pressed="${n === P.limit}">${num(n)} ${t.min}</button>`).join('');
  const gespielt = [...SPIELE.map(s => s[0]), 'own'].filter(g => P.stats[g]?.all);
  $('statH').hidden = !gespielt.length;
  $('stats').innerHTML = gespielt.map(g => { const { ok, all } = P.stats[g]; return `<div><span>${t[g]}</span><u style="--w:${Math.round(ok / all * 100)}%"></u><span>${num(ok)} / ${num(all)}</span></div>`; }).join('') || esc(t.none);
  $('openT').textContent = `${t.open}: ${num(P.box.length)}`;
}
function oeffne() {
  const a = 6 + Math.floor(Math.random() * 4), b = 6 + Math.floor(Math.random() * 4);
  schloss = a * b; vorher = document.activeElement;
  clearTimeout(timer); try { speechSynthesis.cancel(); } catch {}
  eltern(); $('gateQ').textContent = `${T().gate} ${num(a)} × ${num(b)}?`;
  $('gateA').value = ''; $('gate').hidden = false; $('inside').hidden = true; $('ownText').value = P.own;
  $('adult').hidden = false; $('app').inert = true; $('gateA').focus();
}
function schliesse() { $('adult').hidden = true; $('app').inert = false; draw(); (vorher || $('parents')).focus(); }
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
let sicher = false;
$('reset').onclick = () => {
  if (!sicher) { sicher = true; $('reset').textContent = T().resetSure; setTimeout(() => { sicher = false; $('reset').textContent = T().reset; }, 4000); return; }
  sicher = false; P.box = []; P.stats = {}; save(); eltern();
};
$('parents').onclick = oeffne; $('aClose').onclick = schliesse;
$('adult').onkeydown = e => { if (e.key === 'Escape') schliesse(); };

/* ---------- Bedienung ---------- */
$('lang').innerHTML = Object.entries(SPRACHEN).map(([k, v]) => `<option value="${k}">${v.name}</option>`).join('');
$('lang').onchange = e => {
  P.lang = e.target.value; save();
  if (S.screen === 'play' && S.task.g === 'letter') return start(S.game); // Buchstaben gehören zur Sprache
  draw(); sprich();
};
$('sound').onclick = () => { P.sound = !P.sound; save(); draw(); sprich(); };
$('listen').onclick = sprich;
$('word').onclick = () => speak(wort());
$('homeBtn').onclick = $('toHome').onclick = goHome;
$('again').onclick = () => start(S.game);
$('games').onclick = e => { const b = e.target.closest('[data-game]'); if (b) start(b.dataset.game); };
$('level').onclick = e => { const b = e.target.closest('[data-max]'); if (b) { P.max = +b.dataset.max; save(); draw(); } };
$('answers').onclick = e => { const b = e.target.closest('[data-n]'); if (b) answer(isNaN(b.dataset.n) ? b.dataset.n : +b.dataset.n); };
$('things').onclick = e => { const b = e.target.closest('[data-i]'); if (b && !b.disabled) tap(+b.dataset.i); };

function boot(old) {
  const wunsch = (navigator.language || 'de').slice(0, 2);
  P.lang = SPRACHEN[wunsch] ? wunsch : 'en';
  try {
    const p = JSON.parse(localStorage.getItem('flinki')) || {};
    if (SPRACHEN[p.lang]) P.lang = p.lang;
    if ([5, 10, 20].includes(p.max)) P.max = p.max;
    if ([5, 10, 15, 20].includes(p.limit)) P.limit = p.limit;
    if (p.sound === false) P.sound = false;
    if (Array.isArray(p.box)) P.box = p.box.filter(k => k?.t && k.due);
    if (p.stats && typeof p.stats === 'object') P.stats = p.stats;
    if (typeof p.own === 'string') P.own = p.own;
  } catch {}
  if (SPRACHEN[location.hash.slice(1)]) P.lang = location.hash.slice(1); // z. B. spielen/#tr
  if (old?.S?.screen) { S = { ...S, ...old.S }; P = { ...P, ...old.P }; }
  draw();
  if (S.solved && S.screen === 'play') timer = setTimeout(next, 1500);
}
addEventListener('hashchange', () => { const l = location.hash.slice(1); if (SPRACHEN[l] && l !== P.lang) { P.lang = l; save(); S.screen === 'play' && S.task.g === 'letter' ? goHome() : draw(); } });
const hot = window.claude?.hot;
hot?.snapshot?.(() => ({ S, P }));
if (hot?.ready) hot.ready(d => boot(d)); else boot(hot?.data);

// Installieren und offline spielen, nur auf der eigenen Webseite
if (!window.claude && 'serviceWorker' in navigator && location.protocol.startsWith('http')) {
  document.head.insertAdjacentHTML('beforeend', '<link rel="manifest" href="manifest.webmanifest"><link rel="apple-touch-icon" href="img/icon-192.png">');
  navigator.serviceWorker.register('sw.js').catch(() => {});
}
}
