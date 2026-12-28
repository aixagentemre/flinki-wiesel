// Spiele mit eigener Bedienung. Jedes Spiel beschreibt sich selbst:
//   feld(t, x, h)     HTML des Spielfelds. t = Aufgabe, x = Zwischenstand, h = Helfer aus app.js
//   wahl(n, t, h)     HTML einer Antwort (nur bei Spielen mit t.options)
//   klick(k, t, x, h) Kind tippt auf ein Element mit data-k. Danach h.gut(), h.falsch() oder h.neu()
//   los(t, x, h)      läuft einmal, wenn die Aufgabe beginnt
//   sagt(t, h)        wird zusätzlich zur Frage vorgelesen
const SPIELFELD = (() => {
  const img = (p, k = '') => `<img src="img/${p}.webp" alt="" class="${k}">`;
  const knopf = (k, inhalt, klasse = '', aus = false, name = '') => `<button data-k="${k}" class="${klasse}" ${aus ? 'disabled' : ''} ${name ? `aria-label="${name}"` : ''}>${inhalt}</button>`;
  const uhr = m => `${Math.floor(m / 60)}`;

  // Töne für das Melodie-Spiel und kleine Rückmeldungen
  let ton = null;
  function spiele(freq, dauer = .38) {
    try {
      ton ||= new (window.AudioContext || window.webkitAudioContext)();
      ton.resume();
      const o = ton.createOscillator(), g = ton.createGain(), t = ton.currentTime;
      o.type = 'triangle'; o.frequency.value = freq;
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.25, t + .02); g.gain.exponentialRampToValueAtTime(.001, t + dauer);
      o.connect(g).connect(ton.destination); o.start(t); o.stop(t + dauer);
    } catch {}
  }
  const TOENE = [262, 330, 392, 523], SAENGER = ['frosch', 'katze', 'ente', 'vogel'];

  return {
    hop: {
      feld(t, x, h) {
        const pos = x.pos ?? t.a, steine = Array.from({ length: t.hi - t.lo + 1 }, (_, i) => t.lo + i);
        return `<div class="summe">${h.num(t.a)} ${t.op === 'plus' ? '+' : '−'} ${h.num(t.b)} = ${h.S.solved ? h.num(t.r) : h.frage}</div>
          <div class="steine">${steine.map(n => knopf(n, (n === pos ? img('winken') : '') + `<span>${h.num(n)}</span>`, n === pos ? 'hier' : '', h.S.solved || x.huepft || n === t.a)).join('')}</div>`;
      },
      klick(k, t, x, h) {
        if (x.huepft) return;
        if (+k !== t.r) return h.falsch();
        x.huepft = true; x.pos = t.a;
        const schritt = () => {
          x.pos += t.r > t.a ? 1 : -1; if (h.S_sound()) spiele(330 + 25 * Math.abs(x.pos - t.a), .15);
          if (x.pos === t.r) return h.gut();
          h.neu(); h.spaeter(schritt, 330);
        };
        schritt();
      }
    },
    sort: {
      feld(t, x, h) {
        const fertig = x.fertig || [];
        return `<div class="reihe ziel">${t.nums.map((_, i) => `<span class="${fertig[i] ? 'voll' : ''}">${fertig[i] ? h.num(fertig[i]) : ''}</span>`).join('')}</div>
          <div class="reihe">${t.nums.map(n => knopf(n, h.num(n), 'kugel', fertig.includes(n))).join('')}</div>`;
      },
      klick(k, t, x, h) {
        x.fertig ||= [];
        const soll = [...t.nums].sort((a, b) => a - b)[x.fertig.length];
        if (+k !== soll) return h.falsch();
        x.fertig.push(soll);
        if (x.fertig.length === t.nums.length) return h.gut();
        h.neu(); h.sage(h.num(soll));
      }
    },
    pattern: {
      feld: (t, x, h) => `<div class="muster">${t.seq.map(p => img(p)).join('')}${h.S.solved ? img(t.r, 'neu') : `<span class="luecke">${h.frage}</span>`}</div>`,
      wahl: n => img(n)
    },
    mirror: {
      feld(t, x, h) {
        const an = x.an || [], zellen = [];
        for (let z = 0; z < t.rows; z++) for (let s = 0; s < t.cols * 2; s++) {
          const links = s < t.cols, id = links ? z * t.cols + s : z * t.cols + (2 * t.cols - 1 - s);
          zellen.push(links ? `<span class="${t.cells.includes(id) ? 'an' : ''}"></span>` : knopf(id, '', (an.includes(id) ? 'an' : '') + (s === t.cols ? ' achse' : ''), an.includes(id) || h.S.solved, `${z + 1}/${s - t.cols + 1}`));
        }
        return `<div class="spiegel" dir="ltr" style="--sp:${t.cols * 2}">${zellen.join('')}</div>`;
      },
      klick(k, t, x, h) {
        x.an ||= [];
        if (!t.cells.includes(+k)) return h.falsch();
        x.an.push(+k);
        x.an.length === t.cells.length ? h.gut() : h.neu();
      }
    },
    missing: {
      feld(t, x, h) {
        if (!x.weg) return `<div class="muster gross">${t.pics.map(p => img(p)).join('')}</div>${knopf('ok', h.T().seen, 'breit')}`;
        return `<div class="muster gross">${t.rest.map(p => img(p)).join('')}${h.S.solved ? img(t.r, 'neu') : `<span class="luecke">${h.frage}</span>`}</div>`;
      },
      klick(k, t, x, h) { x.weg = true; h.S.msg = 'qMissing2'; h.neu(); h.sprich(); },
      wahl: n => img(n),
      versteckt: x => !x.weg
    },
    pairs: {
      feld(t, x, h) {
        const offen = x.offen || [], da = x.da || [];
        return `<div class="karten k${t.cards.length}">${t.cards.map((c, i) => {
          const auf = offen.includes(i) || da.includes(i) || h.S.solved;
          const vorn = c.mal ? `<b class="mal">${h.num(c.mal[0])} ${h.mal()} ${h.num(c.mal[1])}</b>` : c.num ? `<b>${h.num(c.num)}</b>` : c.menge ? `<span class="menge m${Math.ceil(Math.sqrt(c.menge))}">${img(c.pic).repeat(c.menge)}</span>` : img(c.pic);
          return knopf(i, auf ? vorn : '', auf ? (da.includes(i) || h.S.solved ? 'da' : 'auf') : 'zu', auf, auf ? '' : h.T().card + ' ' + h.num(i + 1));
        }).join('')}</div>`;
      },
      klick(k, t, x, h) {
        x.offen ||= []; x.da ||= [];
        if (x.offen.length === 2) x.offen = [];
        x.offen.push(+k);
        if (x.offen.length === 2) {
          const [a, b] = x.offen.map(i => t.cards[i].v);
          if (a === b) {
            x.da.push(...x.offen); x.offen = [];
            if (x.da.length === t.cards.length) return h.gut();
          } else h.spaeter(() => { x.offen = []; h.neu(); }, 1300);
        }
        h.neu();
      }
    },
    melody: {
      feld(t, x, h) {
        return `<div class="chor">${SAENGER.map((p, i) => knopf(i, img(p), 'saenger s' + i + (x.singt === i ? ' singt' : ''), x.vor || h.S.solved, String(i + 1))).join('')}</div>
          <div class="punkte">${t.seq.map((_, i) => `<i class="${i < (x.n || 0) || h.S.solved ? 'an' : ''}"></i>`).join('')}</div>
          ${knopf('nochmal', h.T().again2, 'breit', x.vor || h.S.solved)}`;
      },
      los(t, x, h) { x.vor = true; h.spaeter(() => this.spielVor(t, x, h), 1500); },
      spielVor(t, x, h) {
        x.vor = true; x.n = 0; let i = 0;
        const weiter = () => {
          if (i === t.seq.length) { x.vor = false; x.singt = null; return h.neu(); }
          x.singt = t.seq[i]; if (h.S_sound()) spiele(TOENE[t.seq[i]]);
          h.neu(); i++;
          h.spaeter(() => { x.singt = null; h.neu(); h.spaeter(weiter, 160); }, 480);
        };
        weiter();
      },
      klick(k, t, x, h) {
        if (x.vor) return;
        if (k === 'nochmal') return this.spielVor(t, x, h);
        if (h.S_sound()) spiele(TOENE[+k]);
        if (+k !== t.seq[x.n || 0]) { x.n = 0; h.falsch(); x.vor = true; h.neu(); return h.spaeter(() => this.spielVor(t, x, h), 2200); }
        x.n = (x.n || 0) + 1; x.singt = null;
        x.n === t.seq.length ? h.gut() : h.neu();
      }
    },
    spell: {
      feld(t, x, h) {
        const w = [...h.T().words[t.word][0]], n = x.n || 0, weg = x.weg || [];
        const teil = h.S.solved ? w.join('') : w.slice(0, n).join('') + (h.T().dir === 'rtl' && n ? ' ' : '') + '_ '.repeat(w.length - n).trim();
        return `<button data-k="wort" class="wortbild">${img(t.word)}</button><div class="legen">${teil}</div>
          <div class="reihe">${t.letters.map((b, i) => knopf(i, b, 'kugel', weg.includes(i) || h.S.solved)).join('')}</div>`;
      },
      klick(k, t, x, h) {
        const w = [...h.T().words[t.word][0]];
        if (k === 'wort') return h.sage(w.join(''));
        x.weg ||= [];
        if (t.letters[+k] !== w[x.n || 0]) return h.falsch();
        x.weg.push(+k); x.n = (x.n || 0) + 1;
        x.n === w.length ? h.gut(w.join('')) : h.neu();
      },
      sagt: (t, h) => h.T().words[t.word][0]
    },
    clock: {
      feld(t, x, h) {
        const p = (w, r) => [100 + r * Math.sin(w * Math.PI / 180), 100 - r * Math.cos(w * Math.PI / 180)].map(v => v.toFixed(1));
        const zahlen = Array.from({ length: 12 }, (_, i) => { const [a, b] = p((i + 1) * 30, 74); return `<text x="${a}" y="${+b + 7}">${h.num(i + 1)}</text>`; }).join('');
        const [hx, hy] = p(t.a * 30 + t.b / 2, 42), [mx, my] = p(t.b * 6, 64);
        return `<svg class="uhr" viewBox="0 0 200 200" role="img" aria-label="${h.T().clock}"><circle cx="100" cy="100" r="94"/>${zahlen}<line class="gross" x1="100" y1="100" x2="${mx}" y2="${my}"/><line class="klein" x1="100" y1="100" x2="${hx}" y2="${hy}"/><circle class="mitte" cx="100" cy="100" r="6"/></svg>`;
      },
      wahl: (n, t, h) => `<span dir="ltr">${h.num(+uhr(n))}:${h.num(Math.floor(n % 60 / 10))}${h.num(n % 60 % 10)}</span>`
    },
    shop: {
      feld(t, x, h) {
        const liegt = x.liegt || [], summe = liegt.reduce((a, b) => a + b, 0);
        return `<div class="laden"><span class="ware">${img(t.pic)}<b>${h.num(t.a)}</b></span><span class="theke">${liegt.map((m, i) => knopf('weg' + i, h.num(m), 'muenze m' + m, h.S.solved, h.T().takeBack + ' ' + h.num(m))).join('') || `<em>${h.T().putCoins}</em>`}</span></div>
          <div class="summe">${h.num(summe)} / ${h.num(t.a)}</div>
          <div class="reihe">${Aufgaben.MUENZEN.filter(m => m <= t.a && (m < 20 || t.a > 20)).map(m => knopf('m' + m, h.num(m), 'muenze m' + m, h.S.solved || liegt.length >= 12, h.num(m))).join('')}</div>`;
      },
      klick(k, t, x, h) {
        x.liegt ||= [];
        if (k.startsWith('weg')) { x.liegt.splice(+k.slice(3), 1); return h.neu(); }
        x.liegt.push(+k.slice(1));
        const summe = x.liegt.reduce((a, b) => a + b, 0);
        if (summe === t.a) return h.gut();
        if (summe > t.a) return h.falsch();
        h.neu();
      }
    },
    save: {
      feld: (t, x, h) => `<div class="laden"><span class="ware">${img(t.pic)}<b>${h.num(t.b)}</b></span><span class="glas">${img('spardose')}<b>${h.num(t.a)}</b></span></div>
        <div class="punkte geld" ${t.b > 20 ? 'hidden' : ''}>${Array.from({ length: t.b }, (_, i) => `<i class="${i < t.a ? 'an' : h.S.solved ? 'neu' : ''}"></i>`).join('')}</div>`
    },
    gap: {
      feld(t, x, h) { const mal = t.op === 'times'; return `<div class="summe gross">${h.num(t.a)} ${mal ? h.mal() : '+'} ${h.S.solved ? h.num(t.b) : `<span class="platz">${h.frage}</span>`} = ${h.num(mal ? t.a * t.b : t.a + t.b)}</div>`; }
    },
    text: {
      feld: (t, x, h) => `<p class="raetsel">${h.T().sachen[t.word](h.num(t.a), h.num(t.b))}</p>`,
      sagt: (t, h) => h.T().sachen[t.word](h.num(t.a), h.num(t.b))
    },
    change: {
      feld: (t, x, h) => `<div class="laden"><span class="ware">${img(t.pic)}<b>${h.num(t.b)}</b></span><span class="gibt"><i class="muenze gross">${h.num(t.a)}</i></span></div>
        <div class="summe">${h.num(t.a)} − ${h.num(t.b)} = ${h.S.solved ? h.num(t.r) : h.frage}</div>`
    },
    legs: {
      feld: (t, x, h) => `<div class="einzel">${img(t.word)}</div>${h.S.solved ? `<p class="fakt">${h.W().beine[t.r]}</p>` : ''}`,
      fakt: (t, h) => h.W().beine[t.r]
    },
    eggs: {
      feld: (t, x, h) => `<div class="einzel">${img(t.word)}</div>${h.S.solved ? `<p class="fakt">${h.W().ei[t.r]}</p>` : ''}`,
      wahl: (n, t, h) => `<small>${n === 'a' ? h.T().eggYes : h.T().eggNo}</small>`,
      fakt: (t, h) => h.W().ei[t.r]
    },
    need: {
      feld: t => `<div class="einzel">${img(t.word)}</div>`,
      wahl: (n, t, h) => `<small>${n === 'a' ? h.T().needIt : h.T().wantIt}</small>`
    },
    food: {
      feld: (t, x, h) => `<div class="einzel">${img(t.word)}</div>${h.S.solved ? `<p class="fakt">${h.W().tiere[t.word][0]}</p>` : ''}`,
      wahl: n => img(n),
      fakt: (t, h) => h.W().tiere[t.word][0]
    },
    home: {
      feld: (t, x, h) => `<div class="einzel">${img(t.word)}</div>${h.S.solved ? `<p class="fakt">${h.W().tiere[t.word][2]}</p>` : ''}`,
      wahl: n => img(n === 'wald' ? 'ort-wald' : 'ort-' + n, 'ort'),
      fakt: (t, h) => h.W().tiere[t.word][2]
    },
    who: {
      feld: (t, x, h) => h.S.solved ? `<div class="einzel">${img(t.word)}</div>` : `<p class="raetsel">${h.W().tiere[t.word][1]}</p>`,
      wahl: n => img(n),
      sagt: (t, h) => h.W().tiere[t.word][1]
    },
    page: {
      feld: (t, x, h) => `<div class="seite">${img(GESCHICHTEN[t.word].s[t.a])}<p>${h.W().story[t.word].s[t.a]}</p></div>${knopf('weiter', h.T().ok, 'breit')}`,
      klick(k, t, x, h) { h.weiter(); },
      sagt: (t, h) => h.W().story[t.word].s[t.a]
    },
    quiz: {
      feld: (t, x, h) => `<p class="raetsel">${h.W().story[t.word].q[t.a][0]}</p>`,
      wahl: (n, t, h) => `${img(GESCHICHTEN[t.word].q[t.a][n])}<small>${h.W().story[t.word].q[t.a][n + 1]}</small>`,
      sagt: (t, h) => [h.W().story[t.word].q[t.a][0], ...t.options.map(n => h.W().story[t.word].q[t.a][n + 1])]
    }
  };
})();
