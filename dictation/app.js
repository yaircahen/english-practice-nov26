// The dictation season (dictation/prd.md). Vanilla JS, no build step. State is in localStorage.
// M1: the crossing, and the screen loop: the intro ladder, the two cards, the six boxes, the dive.
(function () {
  'use strict';
  const C = window.DIVE, T = C.copy;
  const KEY = 'hey1-dictation-v1';        // this game's save
  const OLD_KEY = 'hey1-game-v1';         // the November save: read once, at the crossing, and never written
  const $app = document.getElementById('app');

  // ---------- small helpers ----------
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const fill = (s, o) => s.replace(/\{(\w+)\}/g, (m, k) => (o && k in o ? o[k] : m));
  const pad = n => String(n).padStart(2, '0');
  const iso = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const today = () => iso(new Date());
  const addDays = (s, n) => { const [y, m, d] = s.split('-').map(Number); return iso(new Date(y, m - 1, d + n)); };
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const pickOne = a => a[Math.floor(Math.random() * a.length)];
  const W = {}; C.words.forEach(w => { W[w.id] = w; });
  const LIST = {}; C.lists.forEach(l => { LIST[l.id] = l; });
  const wordsOf = id => C.words.filter(w => w.list === id);
  const trapIdx = w => [...w.mark].map((ch, i) => (ch !== ch.toLowerCase() ? i : -1)).filter(i => i >= 0);
  const norm = s => s.toLowerCase().replace(/\s+/g, ' ').trim();

  // ---------- state ----------
  function fresh() {
    return {
      version: 1, crossed: false, welcomed: false,
      hero: null,              // { name }
      brought: [],             // [{ id, e, name }] the three things from the old world
      startedOn: null,         // the date of the first dive; list 1 opens then
      sittings: 0,             // boxes count sittings, not dates
      cards: {},               // 'word:spell' | 'word:mean' -> { box, last, up, peak, miss }
      met: [],                 // word ids that went through the intro ladder
      lists: {},               // id -> { doneOn } once done on screen
      days: {},                // date -> { sitting, newN, sec, done, caves, misses, retried, beacon }
    };
  }
  function load() {
    try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && s.version === 1) return Object.assign(fresh(), s); } catch (e) { /* a fresh save */ }
    return fresh();
  }
  let S = load();
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* keep playing */ } };
  const day = () => (S.days[today()] = S.days[today()] || { sitting: null, newN: 0, sec: 0, done: false, caves: null, misses: [], retried: [], beacon: [] });
  let ses = { view: S.crossed ? 'home' : 'cross' };   // what is on the screen now; rebuilt from S after a reload

  // ---------- speech ----------
  const Audio = {
    voice: null,
    pickVoice() {
      if (!('speechSynthesis' in window)) return;
      const vs = speechSynthesis.getVoices(); if (!vs.length) return;
      const pref = ['Samantha', 'Google US English', 'Alex', 'Ava', 'Allison'];
      this.voice = vs.find(v => pref.includes(v.name) && v.lang.startsWith('en')) || vs.find(v => v.lang === 'en-US') || vs.find(v => v.lang.startsWith('en')) || null;
    },
    speak(text, rate = 0.85) {
      if (!('speechSynthesis' in window)) return;
      try {
        speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(text); u.lang = 'en-US'; u.rate = rate;
        if (!this.voice) this.pickVoice();
        if (this.voice) u.voice = this.voice;
        speechSynthesis.speak(u);
      } catch (e) { /* silent */ }
    },
  };
  if ('speechSynthesis' in window) speechSynthesis.onvoiceschanged = () => Audio.pickVoice();

  // ---------- the calendar and the boxes ----------
  function opensOn(l) {
    if (l.opens === 'start') return S.startedOn;
    const m = /^start\+(\d+)$/.exec(l.opens);
    if (m) return S.startedOn ? addDays(S.startedOn, Number(m[1])) : null;
    return l.opens;
  }
  const isOpen = l => { const o = opensOn(l); return !!o && today() >= o && wordsOf(l.id).length > 0; };
  const cardOf = (wid, kind) => S.cards[`${wid}:${kind}`];
  const wordReady = w => ['spell', 'mean'].every(k => { const c = cardOf(w.id, k); return c && c.peak >= C.readyBox; });
  const litCount = id => wordsOf(id).filter(w => { const c = cardOf(w.id, 'spell'); return c && c.box >= C.readyBox; }).length;
  const listDone = id => !!(S.lists[id] && S.lists[id].doneOn);
  function checkDone(id) {
    if (listDone(id) || wordsOf(id).filter(wordReady).length < C.doneWords) return;
    S.lists[id] = { doneOn: today() }; day().beacon.push(id);
  }
  const isDue = c => day().sitting - c.last >= C.gaps[c.box];
  function dueCards() {            // every card due in this sitting, in playing order
    const out = [];
    for (const cid in S.cards) if (isDue(S.cards[cid])) { const [wid, kind] = cid.split(':'); out.push({ cid, wid, kind, list: W[wid].list, box: S.cards[cid].box }); }
    // a word's spell card always comes before its meaning card, which shows the word
    return out.sort((a, b) => (listDone(a.list) - listDone(b.list)) || (a.list - b.list) || ((a.kind === 'mean') - (b.kind === 'mean')) || (b.box - a.box) || a.wid.localeCompare(b.wid));
  }
  function nextNewWord() {
    for (const l of C.lists) if (isOpen(l)) { const w = wordsOf(l.id).find(x => !S.met.includes(x.id)); if (w) return w; }
    return null;
  }
  const overCap = () => day().sec >= C.capMin * 60;
  let lastTick = Date.now();
  function tick() { const now = Date.now(); day().sec += Math.min(60, (now - lastTick) / 1000); lastTick = now; }

  // One recall settles a card: up one box (once a day), or down one (prd §4.3). Returns a line to show, or ''.
  function settle(cid, ok) {
    const c = S.cards[cid], [wid, kind] = cid.split(':'), w = W[wid], from = c.box, D = day();
    let line = '';
    if (ok) {
      if (c.up !== today()) {
        c.box = Math.min(6, c.box + 1); c.up = today(); c.peak = Math.max(c.peak, c.box);
        if (kind === 'spell') line = c.box === C.readyBox ? fill(T.ready, { word: w.en }) : c.box === 6 ? T.top : fill(T.boxUp, { word: w.en, from: C.boxNames[from - 1], to: C.boxNames[c.box - 1] });
      }
    } else {
      c.box = Math.max(1, c.box - 1); c.miss++;
      if (kind === 'spell' && !D.misses.includes(cid)) D.misses.push(cid);
    }
    c.last = D.sitting;
    checkDone(w.list); save();
    return line;
  }

  // ---------- the dive ----------
  function startDive() {
    const D = day();
    if (!S.startedOn) S.startedOn = today();
    if (D.sitting == null) { S.sittings++; D.sitting = S.sittings; }
    lastTick = Date.now(); Audio.pickVoice(); save();
    step();
  }
  // What comes next in this sitting. Everything is worked out from S, so a reload picks up where he was.
  function step() {
    const D = day(); tick(); save();
    if (!overCap()) {
      if (D.newN < C.newPerSitting) { const w = nextNewWord(); if (w) return startIntro(w); }
      const due = dueCards(), open = due.filter(x => !listDone(x.list));
      const near = open.filter(x => x.list === open[0].list);   // the caves hold the nearest dictation's list only, so the order of lists stands
      if (!D.caves && near.length >= C.caveMin) {
        const A = [], B = []; let k = 0;
        [...new Set(near.map(x => x.wid))].forEach(wid => { (k++ % 2 ? B : A).push(wid); });   // both cards of a word share a cave
        ses = { view: 'caves', A, B }; return render();
      }
      let q = due;
      const inCave = x => D.caves && (D.caves.first.includes(x.wid) || D.caves.second.includes(x.wid));
      if (D.caves) { const rank = x => (D.caves.first.includes(x.wid) ? 0 : D.caves.second.includes(x.wid) ? 1 : 2); q = due.slice().sort((a, b) => rank(a) - rank(b)); }
      if (q.length) { const x = q[0]; return startCard(x, due.length, listDone(x.list) ? T.up : inCave(x) ? (D.caves.first.includes(x.wid) ? D.caves.firstName : D.caves.secondName) : ''); }
    }
    const again = D.misses.find(cid => !D.retried.includes(cid));
    if (again) return startRetry(again);
    D.done = true; save();
    ses = { view: 'surface' }; render();
  }
  function chooseCave(which) {
    const D = day(), first = which === 'A' ? ses.A : ses.B;
    D.caves = { first, second: which === 'A' ? ses.B : ses.A, firstName: which === 'A' ? T.caveA : T.caveB, secondName: which === 'A' ? T.caveB : T.caveA };
    save(); step();
  }

  // ---------- the intro ladder (prd §4.1): teaching, moves no box ----------
  function startIntro(w) { ses = { view: 'intro', wid: w.id, n: 1 }; render(); Audio.speak(w.en); }
  function introNext() {
    const w = W[ses.wid];
    if (ses.n < 4) { ses = { view: 'intro', wid: w.id, n: ses.n + 1 }; setupIntro(); return render(); }
    const D = day();                               // the word's two cards enter Box 1 and are due later in this sitting
    S.met.push(w.id); D.newN++;
    ['spell', 'mean'].forEach(k => { S.cards[`${w.id}:${k}`] = { box: 1, last: D.sitting - 1, up: null, peak: 1, miss: 0 }; });
    save(); step();
  }
  function setupIntro() {
    const w = W[ses.wid];
    if (ses.n === 2) {
      const parts = w.syl.length > 1 ? w.syl : [...w.en];
      let tiles = shuffle(parts.map((t, i) => ({ t, i })));
      if (parts.length > 1 && tiles.every((x, i) => x.t === parts[i])) tiles = tiles.reverse();
      ses.parts = parts; ses.tiles = tiles; ses.placed = []; ses.sep = w.en.includes(' ') ? ' ' : '';
    }
    if (ses.n === 3) ses.input = tmpl(w, trapIdx(w));
    if (ses.n === 4) { ses.shown = true; ses.input = null; }
  }

  // ---------- typing ----------
  // free: he types the whole word, with no hint of its length. tmpl: fixed slots, some given, the rest his.
  const free = w => ({ mode: 'free', target: w.en, typed: '', done: false });
  function tmpl(w, blanks) { return { mode: 'tmpl', target: w.en, blanks: blanks.filter(i => w.en[i] !== ' '), typed: '', done: false }; }
  function press(k) {
    const I = ses.input; if (!I || I.done) return;
    if (k === 'del') I.typed = I.typed.slice(0, -1);
    else if (I.mode === 'free' ? I.typed.length < I.target.length + 4 : I.typed.length < I.blanks.length) { if (k !== ' ' || I.mode === 'free') I.typed += k; }
    drawBeam();
  }
  const attempt = I => (I.mode === 'free' ? norm(I.typed) : [...I.target].map((ch, i) => { const j = I.blanks.indexOf(i); return j < 0 ? ch : (I.typed[j] || '_'); }).join(''));
  // which letters of the word he got: the longest run of letters, in order, that his answer shares with it
  function litMask(typed, target) {
    const n = typed.length, m = target.length, dp = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
    for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) dp[i][j] = typed[i] === target[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
    const lit = new Array(m).fill(false); let i = 0, j = 0;
    while (i < n && j < m) { if (typed[i] === target[j]) { lit[j] = true; i++; j++; } else if (dp[i + 1][j] >= dp[i][j + 1]) i++; else j++; }
    return lit;
  }
  // Nothing is marked until he commits the whole word (prd §4.3).
  function commit() {
    const I = ses.input; if (!I || I.done || !I.typed.trim()) return null;
    I.done = true; I.his = attempt(I); I.ok = I.his === I.target;
    I.lit = I.ok ? [...I.target].map(() => true) : I.mode === 'free' ? litMask(I.his, I.target) : [...I.target].map((ch, i) => I.his[i] === ch);
    return I;
  }

  // ---------- cards ----------
  function startCard(x, left, where) {
    const w = W[x.wid], c = S.cards[x.cid];
    if (x.kind === 'spell') ses = { view: 'spell', cid: x.cid, wid: w.id, input: free(w), left, where, say: T.ask };
    else {
      const pick = c.box === C.readyBox - 1 && c.up !== today();   // the recall that lifts it to "ready" is never self-marked
      ses = { view: 'mean', cid: x.cid, wid: w.id, left, where, pick, flipped: false };
      if (pick) ses.opts = shuffle([w, ...shuffle(wordsOf(w.list).filter(o => o.id !== w.id)).slice(0, 3)]);
    }
    render(); Audio.speak(w.en);
  }
  function startRetry(cid) {
    const w = W[cid.split(':')[0]], traps = trapIdx(w);
    const blanks = [...w.en].map((ch, i) => i).filter(i => !traps.includes(i));
    ses = { view: 'spell', retry: true, cid, wid: w.id, input: tmpl(w, blanks), left: 0, where: T.up, say: T.back };
    render(); Audio.speak(w.en);
  }
  function commitSpell() {
    const I = commit(); if (!I) return;
    const misses = I.lit.filter(x => !x).length;
    if (ses.retry) { day().retried.push(ses.cid); save(); ses.say = I.ok ? pickOne(T.right) : (misses === 1 ? T.miss1 : T.missN); }
    else {
      const line = settle(ses.cid, I.ok);
      if (I.ok) { ses.say = pickOne(T.right); ses.sub = line; }
      else { ses.say = misses === 1 ? T.miss1 : T.missN; ses.slip = true; }
    }
    render();
    if (ses.slip) { const mine = ses; setTimeout(() => { if (ses === mine) { ses.say = T.slip; ses.gone = true; render(); } }, 2200); }
  }
  function answerMean(ok) { settle(ses.cid, ok); step(); }
  function pickMean(id) {
    if (ses.picked) return;
    ses.picked = id; const ok = id === ses.wid; settle(ses.cid, ok); render();
    if (ok) { const mine = ses; setTimeout(() => { if (ses === mine) step(); }, 800); }
  }

  // ---------- the crossing (prd §6.1) ----------
  function oldSave() { try { const o = JSON.parse(localStorage.getItem(OLD_KEY)); return o && o.hero ? o : null; } catch (e) { return null; } }
  function loadOldCatalog(done) {
    if (window.CONTENT) return done();
    const s = document.createElement('script'); s.src = '../content.js'; s.onload = done; s.onerror = done; document.head.appendChild(s);
  }
  function startCross() {
    const old = oldSave();
    if (!old) { ses = { view: 'name' }; return render(); }
    ses = { view: 'cross', name: old.hero.name || '' }; render();
  }
  function openPack() {
    const old = oldSave();
    loadOldCatalog(() => {
      const cat = (window.CONTENT && window.CONTENT.loot && window.CONTENT.loot.items) || [];
      const owned = ((old && old.loot && old.loot.owned) || []).map(id => cat.find(i => i.id === id)).filter(Boolean);
      if (!owned.length) return cross([]);
      ses = { view: 'pack', name: ses.name, owned, chosen: [], max: Math.min(C.bring, owned.length) }; render();
    });
  }
  function togglePack(id) {
    const i = ses.chosen.indexOf(id);
    if (i >= 0) ses.chosen.splice(i, 1); else if (ses.chosen.length < ses.max) ses.chosen.push(id);
    render();
  }
  function cross(items) {
    S.hero = { name: (ses.name || '').trim().slice(0, 16) || 'גילעד' };
    S.brought = items.map(i => ({ id: i.id, e: i.e, name: i.name }));
    S.crossed = true; save();
    ses = { view: 'under' }; render();
    setTimeout(() => { if (ses.view === 'under') { ses = { view: 'home' }; render(); } }, 3200);
  }

  // ---------- views ----------
  const btn = (act, label, cls = '', attr = '') => `<button class="btn ${cls}" data-act="${act}" ${attr}>${label}</button>`;
  const en = s => `<span class="en" dir="ltr">${esc(s)}</span>`;
  const subSvg = () => `
    <svg class="sub" viewBox="0 0 420 190" aria-hidden="true">
      <defs><linearGradient id="hull" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd98a"/><stop offset="1" stop-color="#d98f3a"/></linearGradient></defs>
      <rect x="196" y="6" width="8" height="46" rx="4" fill="#d98f3a"/><rect x="196" y="6" width="34" height="9" rx="4" fill="#d98f3a"/>
      <rect x="150" y="40" width="100" height="46" rx="16" fill="#e9a94e"/>
      <path d="M40 120 L6 86 L6 154 Z" fill="#c97f33"/>
      <rect x="30" y="70" width="350" height="104" rx="52" fill="url(#hull)"/>
      <rect x="30" y="138" width="350" height="10" fill="rgba(0,0,0,.12)"/>
      ${[0, 1, 2].map(i => `<circle cx="${130 + i * 80}" cy="116" r="27" fill="#0b3246" stroke="#fff3cf" stroke-width="6"/>`).join('')}
      <circle cx="356" cy="112" r="9" fill="#fff8dc"/>
    </svg>`;
  function topBar(listId, where, left) {
    const l = LIST[listId];
    const pips = left ? `<div class="pips" dir="ltr">${Array.from({ length: Math.min(left, 14) }, () => '<i></i>').join('')}</div>` : '<div></div>';
    return `<div class="top"><div class="depth">${l.icon} <b>${esc(l.name)}</b>${where ? ` · ${esc(where)}` : ''}</div>${pips}</div>`;
  }
  const slot = (ch, cls = '', style = '') => `<div class="slot ${cls} ${ch === ' ' ? 'gap' : ''}" style="${style}">${ch === ' ' ? '' : esc(ch)}</div>`;
  function beamHtml() {
    const I = ses.input, w = W[ses.wid];
    if (!I) return '';
    if (I.done) return [...I.target].map((ch, i) => slot(ch, I.lit[i] ? 'lit' : 'dark', `animation-delay:${i * 130}ms`)).join('');
    if (I.mode === 'free') return [...I.typed].map(ch => slot(ch)).join('') + slot('', 'cur');
    const traps = trapIdx(w); let k = 0;
    return [...I.target].map((ch, i) => {
      const j = I.blanks.indexOf(i);
      if (j < 0) return slot(ch, 'given' + (traps.includes(i) ? ' trap' : ''));
      const t = I.typed[j]; if (t === undefined && k++ === 0) return slot('', 'cur');
      return slot(t || '');
    }).join('');
  }
  function drawBeam() {
    const b = document.getElementById('beam'); if (b) b.innerHTML = beamHtml();
    const go = document.querySelector('[data-act="commit"]'); if (go) go.disabled = !ses.input || !ses.input.typed.trim();
  }
  const keyboard = () => `<div class="kb" dir="ltr">${['qwertyuiop', 'asdfghjkl', 'zxcvbnm'].map((row, ri) =>
    `<div class="r">${[...row].map(k => `<button class="key" data-key="${k}">${k}</button>`).join('')}${ri === 2 ? '<button class="key del" data-key="del">⌫</button>' : ''}</div>`).join('')}
    <div class="r"><button class="key wide" data-key=" ">${T.space}</button></div></div>`;
  const marked = w => [...w.en].map((ch, i) => slot(ch, 'lit' + (trapIdx(w).includes(i) ? ' trap' : ''))).join('');
  const hisLine = I => (I && I.done && !I.ok ? `<div class="his" dir="ltr">${esc(I.his)}</div>` : '<div class="his"></div>');

  const VIEWS = {
    cross: () => `<div class="center"><div class="say big">${T.crossOpen}</div>${btn('pack', T.crossOpenBtn)}</div>`,
    name: () => `<div class="center"><div class="say big">${T.nameTitle}</div><input id="heroName" class="name" maxlength="16" autocomplete="off">${btn('name', T.nameBtn)}</div>`,
    pack: () => `<div class="center wide"><div class="say big">${T.packTitle}</div>
      <div class="pack">${ses.owned.map(i => `<button class="item ${ses.chosen.includes(i.id) ? 'on' : ''}" data-act="item" data-id="${i.id}"><span class="e">${i.e}</span><span>${esc(i.name)}</span></button>`).join('')}</div>
      <div class="count">${fill(T.packCount, { n: ses.chosen.length, max: ses.max })}</div>
      ${btn('sure', T.packBtn, '', ses.chosen.length === ses.max ? '' : 'disabled')}</div>`,
    sure: () => `<div class="center"><div class="chosen">${ses.owned.filter(i => ses.chosen.includes(i.id)).map(i => `<span>${i.e}</span>`).join('')}</div>
      <div class="say big">${T.sureTitle}</div><div class="row">${btn('cross', T.sureYes)}${btn('unsure', T.sureNo, 'ghost')}</div></div>`,
    under: () => `<div class="center"><div class="sinking">${subSvg()}</div><div class="say big">${T.under}</div></div>`,

    home() {
      const D = day(), first = !S.welcomed; if (first) { S.welcomed = true; save(); }
      const who = { title: C.title, name: esc(S.hero.name) };
      const depths = C.lists.map(l => {
        const has = wordsOf(l.id).length > 0, open = has && (isOpen(l) || (l.opens === 'start' && !S.startedOn));
        const state = listDone(l.id) ? `<span class="beacon">🔆 ${T.beaconOn}</span>` : open ? (wordsOf(l.id).every(w => S.met.includes(w.id)) ? fill(T.lit, { n: litCount(l.id), total: wordsOf(l.id).length }) : fill(T.found, { n: wordsOf(l.id).filter(w => S.met.includes(w.id)).length, total: wordsOf(l.id).length })) : '';
        return `<li class="${open ? 'open' : 'shut'} ${listDone(l.id) ? 'done' : ''}"><span class="ic">${l.icon}</span><b>${esc(l.name)}</b><span class="st">${state}</span></li>`;
      }).join('');
      const ports = [0, 1, 2].map(i => `<span class="port p${i}" title="${S.brought[i] ? esc(S.brought[i].name) : ''}">${S.brought[i] ? S.brought[i].e : ''}</span>`).join('');
      return `<div class="home"><div class="say big">${fill(first ? T.welcome : T.homeLine, who)}</div>
        <div class="vessel">${subSvg()}<div class="ports">${ports}</div></div>
        ${S.brought.length ? `<div class="old">${T.fromOld}</div>` : ''}
        <ol class="depths">${depths}</ol>
        ${D.done ? `<div class="rest">${T.rest}</div>` : btn('dive', D.sitting ? T.diveOn : T.diveBtn, 'go')}</div>`;
    },

    caves: () => `<div class="center"><div class="say big">${T.caves}</div><div class="row cavesrow">
      <button class="cave" data-act="cave" data-id="B"><span>🕳️</span>${T.caveB}</button><button class="cave" data-act="cave" data-id="A"><span>🕳️</span>${T.caveA}</button></div></div>`,

    intro() {
      const w = W[ses.wid], n = ses.n, head = topBar(w.list, T.down, 0), I = ses.input;
      const hider = `<div class="hider">${w.hide}</div>`;
      if (n === 1) return `${head}<div class="scene"><div class="say">${fill(T.meet, { word: en(w.en) })}</div>${hider}
        <div class="beam" dir="ltr">${marked(w)}</div>
        <div class="meetinfo"><div class="he">${esc(w.he.join(' · '))}</div>${w.syl.length > 1 ? `<div class="syl" dir="ltr">${esc(w.syl.join(w.en.includes(' ') ? '  ' : ' · '))}</div>` : ''}
        <div class="trapline">${T.trapLine}</div><div class="sent" dir="ltr">${esc(w.s)}</div><div class="senth">${esc(w.sh)}</div></div>
        <div class="row">${btn('listen', '🔊 ' + T.listen, 'ghost')}${btn('intro-next', T.next)}</div></div>`;
      if (n === 2) {
        const placed = ses.placed.map(i => ses.tiles.find(x => x.i === i));
        return `${head}<div class="scene"><div class="say">${ses.again ? T.buildAgain : T.build}</div>${hider}
          <div class="beam build" dir="ltr">${placed.length ? placed.map(x => `<button class="tile on" data-act="untile" data-id="${x.i}">${esc(x.t)}</button>`).join('') : '<span class="ghostslot"></span>'}</div>
          <div class="tiles" dir="ltr">${ses.tiles.map(x => `<button class="tile" data-act="tile" data-id="${x.i}" ${ses.placed.includes(x.i) ? 'disabled' : ''}>${esc(x.t)}</button>`).join('')}</div>
          <div class="row">${btn('listen', '🔊 ' + T.listen, 'ghost')}</div></div>`;
      }
      if (n === 3) return `${head}<div class="scene"><div class="say">${I.done ? (I.ok ? pickOne(T.right) : T.again) : T.fill}</div>${hider}
        <div class="beam" id="beam" dir="ltr">${beamHtml()}</div>${hisLine(I)}
        <div class="row">${btn('listen', '🔊 ' + T.listen, 'ghost')}${I.done ? btn(I.ok ? 'intro-next' : 'intro-redo', T.next) : btn('commit', T.light, '', 'disabled')}</div></div>${I.done ? '' : keyboard()}`;
      if (ses.shown) return `${head}<div class="scene"><div class="say">${ses.again ? T.again : T.look}</div>${hider}
        <div class="beam" dir="ltr">${marked(w)}</div><div class="row">${btn('hide', T.hideBtn)}</div></div>`;
      return `${head}<div class="scene"><div class="say">${I.done ? (I.ok ? pickOne(T.right) : (I.lit.filter(x => !x).length === 1 ? T.miss1 : T.missN)) : T.hidden}</div>
        <div class="hider ${I.done && I.ok ? 'shown' : ''}">${w.hide}</div>
        <div class="beam" id="beam" dir="ltr">${beamHtml()}</div>${hisLine(I)}
        <div class="row">${btn('listen', '🔊 ' + T.listen, 'ghost')}${I.done ? btn(I.ok ? 'intro-next' : 'intro-redo', T.next) : btn('commit', T.light, '', 'disabled')}</div></div>${I.done ? '' : keyboard()}`;
    },

    spell() {
      const w = W[ses.wid], I = ses.input;
      return `${topBar(w.list, ses.where, ses.left)}<div class="scene"><div class="say">${ses.say}</div>${ses.sub ? `<div class="sub2">${ses.sub.replace(w.en, en(w.en))}</div>` : ''}
        <div class="hider ${I.done && I.ok ? 'shown' : ''} ${ses.gone ? 'gone' : ''}">${w.hide}</div>
        <div class="beam" id="beam" dir="ltr">${beamHtml()}</div>${hisLine(I)}
        <div class="row">${btn('listen', '🔊 ' + T.listen, 'ghost')}${I.done ? btn('next', T.next) : btn('commit', T.light, '', 'disabled')}</div></div>${I.done ? '' : keyboard()}`;
    },

    mean() {
      const w = W[ses.wid], head = topBar(w.list, ses.where, ses.left), word = `<div class="beam" dir="ltr">${[...w.en].map(ch => slot(ch, 'lit')).join('')}</div>`;
      if (ses.pick) {
        const wrong = ses.picked && ses.picked !== w.id;
        return `${head}<div class="scene"><div class="say">${wrong ? T.pickMiss : T.pick}</div>${word}
          <div class="opts">${ses.opts.map(o => `<button class="opt ${ses.picked ? (o.id === w.id ? 'yes' : o.id === ses.picked ? 'no' : '') : ''}" data-act="opt" data-id="${o.id}">${esc(o.he.join(' · '))}</button>`).join('')}</div>
          <div class="row">${btn('listen', '🔊 ' + T.listen, 'ghost')}${wrong ? btn('next', T.next) : ''}</div></div>`;
      }
      return `${head}<div class="scene"><div class="say">${T.meaning}</div>${word}
        <div class="flipbox ${ses.flipped ? 'open' : ''}">${ses.flipped ? esc(w.he.join(' · ')) : '?'}</div>
        <div class="row">${btn('listen', '🔊 ' + T.listen, 'ghost')}${ses.flipped ? btn('knew', T.knew) + btn('slipped', T.slipped, 'ghost') : btn('flip', T.flip)}</div></div>`;
    },

    surface() {
      const D = day(), lit = C.lists.reduce((n, l) => n + litCount(l.id), 0);
      const lines = [T.surface, D.newN ? fill(T.surfaceNew, { n: D.newN }) : '', lit ? fill(T.surfaceLit, { n: lit }) : ''].filter(Boolean).join(' ');
      const beacons = D.beacon.map(id => `<div class="say beaconline">🔆 ${fill(T.beacon, { place: esc(LIST[id].name) })}</div>`).join('');
      return `<div class="center"><div class="rising">${subSvg()}</div><div class="say big">${lines}</div>${beacons}${btn('home', T.surfaceBtn)}</div>`;
    },
  };
  function render() { $app.className = 'app v-' + ses.view; $app.innerHTML = VIEWS[ses.view](); if (ses.view === 'name') { const i = document.getElementById('heroName'); if (i) i.focus(); } }

  // ---------- actions ----------
  const ACT = {
    pack: openPack,
    name() { const v = (document.getElementById('heroName').value || '').trim(); if (!v) return; ses.name = v; cross([]); },
    item: id => togglePack(id),
    sure() { if (ses.chosen.length === ses.max) { ses.view = 'sure'; render(); } },
    unsure() { ses.view = 'pack'; render(); },
    cross() { cross(ses.owned.filter(i => ses.chosen.includes(i.id))); },
    dive: startDive,
    home() { ses = { view: 'home' }; render(); },
    cave: id => chooseCave(id),
    listen() { Audio.speak(W[ses.wid].en); },
    'intro-next': introNext,
    'intro-redo'() { ses.again = true; setupIntro(); render(); },
    tile(id) {
      ses.placed.push(Number(id));
      if (ses.placed.length < ses.tiles.length) return render();
      const built = ses.placed.map(i => ses.tiles.find(x => x.i === i).t).join(ses.sep);
      if (built === W[ses.wid].en) { render(); const mine = ses; return setTimeout(() => { if (ses === mine) introNext(); }, 700); }
      ses.placed = []; ses.again = true; render();
    },
    untile(id) { ses.placed = ses.placed.filter(i => i !== Number(id)); render(); },
    hide() { ses.shown = false; ses.input = free(W[ses.wid]); render(); },
    commit() {
      if (ses.view === 'spell') return commitSpell();
      const I = commit(); if (!I) return;
      if (ses.n === 4 && !I.ok) ses.again = true;
      render();
    },
    next: () => step(),
    flip() { ses.flipped = true; render(); },
    knew: () => answerMean(true),
    slipped: () => answerMean(false),
    opt: id => pickMean(id),
  };
  document.addEventListener('click', e => {
    const k = e.target.closest('[data-key]'); if (k) return press(k.dataset.key);
    const b = e.target.closest('[data-act]'); if (b && !b.disabled && ACT[b.dataset.act]) ACT[b.dataset.act](b.dataset.id);
  });
  document.addEventListener('keydown', e => {
    if (e.target.tagName === 'INPUT') { if (e.key === 'Enter' && ACT[ses.view]) ACT[ses.view](); return; }
    if (/^[a-zA-Z ]$/.test(e.key)) { press(e.key.toLowerCase()); e.preventDefault(); }
    else if (e.key === 'Backspace') press('del');
    else if (e.key === 'Enter') { const b = document.querySelector('[data-act="commit"]:not([disabled]), [data-act="next"], [data-act="intro-next"]'); if (b) b.click(); }
  });

  // ---------- start ----------
  if (!S.crossed) startCross(); else render();

  // For the test page and for checking a save by hand (see CLAUDE.md).
  window.__dive = {
    get S() { return S; }, get ses() { return ses; }, C, save, render, startDive, step, settle, press, dueCards, day, Audio, ACT,
    reload() { S = load(); ses = { view: S.crossed ? 'home' : 'cross' }; if (!S.crossed) startCross(); else render(); },
    // the next day: every date in the save moves one day back
    nextDay(n = 1) { const raw = JSON.stringify(S).replace(/\d{4}-\d{2}-\d{2}/g, d => addDays(d, -n)); localStorage.setItem(KEY, raw); this.reload(); },
  };
})();
