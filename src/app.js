// Web ôn tập — khung giao diện theo web KTCT (Tổng quan / Lý thuyết / Công thức / Trắc nghiệm / Thẻ nhớ)
import './app.css';
import QB from './data/questions.json';
import THEORY from './data/theory.json';
import FC from './data/flashcards.json';
import SUB from './subject.js';

const $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)];
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const rich = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
const seedShuf = (a, k) => { let h = 2166136261; for (const c of k) h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0; for (let i = a.length - 1; i > 0; i--) { h = Math.imul(h ^ (h >>> 15), 2246822507) >>> 0; h = (h ^ (h >>> 13)) >>> 0; const j = h % (i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const shuffle = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const smooth = () => (matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth');

const CHS = SUB.chapters.map((c) => c.no);
const CH = Object.fromEntries(SUB.chapters.map((c) => [c.no, c]));
const FIRST = CHS[0], LAST = CHS[CHS.length - 1];
const chName = (c) => 'Chương ' + c;

// ---- câu hỏi ----
const strip = (s) => String(s || '').replace(/^(Đúng|Sai)\s*[:–-]\s*/i, '');
const QS = QB.map((x) => ({ id: x.id, ch: x.ch, set: x.set, n: x.n, q: x.q, o: x.opts, a: x.ans, exp: x.exp || [], flag: x.flag }));
const byId = Object.fromEntries(QS.map((q) => [q.id, q]));
const whyOk = (q) => strip(q.exp[q.a]);
function whyList(q, ord, picked) {
  const L = 'ABCD';
  const it = ord.map((oi, k) => (oi !== q.a && q.exp[oi] ? `<li${oi === picked ? ' class="me"' : ''}><b>${L[k]}. ${esc(q.o[oi])}</b><span>${esc(strip(q.exp[oi]))}</span></li>` : '')).join('');
  return it ? `<div class="why"><p>Vì sao các đáp án còn lại sai</p><ul>${it}</ul></div>` : '';
}
const flagNote = (q) => (q.flag ? `<p class="flagnote">⚠ Lưu ý: ${esc(q.flag)}</p>` : '');

// ---- lưu tiến độ ----
const KEY = SUB.key;
let S = { st: {}, read: {}, hist: [], fc: {}, flag: {} };
try { const r = JSON.parse(localStorage.getItem(KEY) || 'null'); if (r && typeof r === 'object') S = Object.assign(S, r); } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
const mark = (id, ok) => { const s = S.st[id] || (S.st[id] = { r: 0, w: 0, l: null }); ok ? s.r++ : s.w++; s.l = ok ? 1 : 0; };
const flagIds = () => QS.filter((q) => S.flag && S.flag[q.id]).map((q) => q.id);
const toggleFlag = (id) => { S.flag = S.flag || {}; if (S.flag[id]) delete S.flag[id]; else S.flag[id] = Date.now(); save(); };
const wrongIds = () => QS.filter((q) => S.st[q.id] && S.st[q.id].l === 0).map((q) => q.id);
const chOk = (ch) => { const qs = QS.filter((q) => q.ch === ch); return [qs.filter((q) => S.st[q.id] && S.st[q.id].r > 0).length, qs.length]; };
const pct = (a, b) => (b ? (a / b) * 100 : 0);
const newBtn = (ch) => { const sv = loadSes(); if (sv && sv.qs.some((x) => byId[x.id].ch === ch)) return `<button class="btn pri" data-quiz="${ch}" data-resume="1">Làm tiếp bài đang dở (đã làm ${sv.ans.filter((x) => x != null).length}/${sv.qs.length})</button>`; const qs = QS.filter((q) => q.ch === ch), d = qs.filter((q) => S.st[q.id]).length, n = qs.length - d; return d && n ? `<button class="btn pri" data-quiz="${ch}" data-fresh="1">Làm tiếp ${n} câu chưa làm</button>` : ''; };

// ---- lý thuyết: chia chương thành các mục đánh số ----
const PARSED = {};
function pointHtml(p) {
  if (typeof p === 'string') return `<li>${rich(p)}</li>`;
  return `<li>${rich(p.t)}${p.sub && p.sub.length ? `<ul>${p.sub.map(pointHtml).join('')}</ul>` : ''}</li>`;
}
function subHtml(u) {
  return (u.points && u.points.length ? `<ul>${u.points.map(pointHtml).join('')}</ul>` : '') + (u.quotes || []).map((q) => `<blockquote>${rich(q)}</blockquote>`).join('');
}
function parseCh(ch) {
  if (PARSED[ch]) return PARSED[ch];
  const d = THEORY.find((x) => x.ch === ch), secs = [];
  if (d) d.sections.forEach((s) => {
    s.subs.forEach((u, j) => {
      if (!u.title && j > 0 && secs.length) { secs[secs.length - 1].html += subHtml(u); return; }
      const full = u.title || s.title, m = /^((?:\d+\.)+\d*|[IVX]+\.)\s*(.*)$/.exec(full.trim());
      secs.push({ id: `m${ch}-${secs.length + 1}`, code: m ? m[1].replace(/\.$/, '') : '', name: m ? m[2] : full, part: s.title, html: subHtml(u) });
    });
  });
  return (PARSED[ch] = { title: CH[ch].title, leadH: d && d.summary ? rich(d.summary) : '', secs });
}

// ---- khung trang ----
document.title = SUB.pageTitle;
$('#app').innerHTML = `
<header class="top"><div class="in">
<a class="brand" href="#tong-quan"><i></i><span>${esc(SUB.brand)}</span></a>
<nav id="nav"><a href="#tong-quan" data-n="tong-quan">Tổng quan</a><a href="#chuong-${FIRST}" data-n="ly-thuyet" id="navlt">Lý thuyết</a><a href="#cong-thuc" data-n="cong-thuc">${esc(SUB.formulaTab)}</a><a href="#trac-nghiem" data-n="trac-nghiem">Trắc nghiệm</a><a href="#the-nho" data-n="the-nho">Thẻ nhớ</a></nav>
</div></header>
<main>
<section class="view" id="v-tong-quan">
<div class="hero band"><div class="wrap">
<h1>${esc(SUB.heroTitle)}</h1><p>${SUB.heroLead}</p>
${SUB.heroHtml}
<div class="cta"><a class="btn pri" href="#chuong-${FIRST}">Học từ chương ${FIRST}</a><button class="btn" id="quick">Thi thử 20 câu</button><button class="btn" id="quick40">Thi thử 40 câu tất cả chương</button></div>
</div></div>
<div class="band"><div class="wrap">
<div class="sechead" style="margin-top:0"><h2>Tiến độ của bạn</h2><p>Lưu trên trình duyệt này</p></div>
<div class="stats" id="stats"></div>
<div class="sechead"><h2>Học theo chương</h2><p>Đọc lý thuyết từng mục rồi làm trắc nghiệm chương đó</p></div>
<div class="focus2${CHS.length === 3 ? ' three' : ''}" id="focus"></div>
<div class="sechead"><h2>Công cụ luyện tập</h2></div>
<div class="tools4" id="tools"></div>
<div class="sechead"><h2>Lộ trình ôn gợi ý</h2></div>
<ol class="steps-guide">
<li>Đọc <b>Lý thuyết</b> từng chương theo mục đánh số, xem mục lục bên trái để biết đang ở đâu.</li>
<li>Học thuộc <b>${esc(SUB.formulaTab)}</b> và lật <b>Thẻ nhớ</b> cho các mốc, khái niệm, danh sách cần nhớ.</li>
<li>Làm <b>Trắc nghiệm</b> chế độ Luyện tập theo từng chương để xem giải thích cả 4 đáp án.</li>
<li>Chuyển sang <b>Thi thử</b> có đồng hồ, sau đó chọn <b>Chỉ câu từng sai</b> đến khi hết.</li>
</ol>
</div></div>
</section>
<section class="view" id="v-ly-thuyet" hidden>
<div class="thead"><div class="wrap">
<div class="tabs" id="chtabs"></div>
<div class="thmain"><div><span class="kick" id="tkick"></span><h1 id="ttitle"></h1><p class="lead" id="tlead"></p></div><div class="tmeta" id="tmeta"></div></div>
</div></div>
<div class="band" style="padding-top:28px"><div class="theory"><aside class="toc" id="toc"></aside><article class="art" id="tbody"></article></div></div>
</section>
<section class="view band" id="v-cong-thuc" hidden><div class="wrap" id="formulas"></div></section>
<section class="view band" id="v-trac-nghiem" hidden><div class="qwrap" id="quiz"></div></section>
<section class="view band" id="v-the-nho" hidden><div class="flash" id="flash"></div></section>
</main>
<footer>${SUB.footer}</footer>`;

// ---------- Tổng quan ----------
function renderHome() {
  const done = QS.filter((q) => S.st[q.id]).length, tot = Object.values(S.st).reduce((a, s) => a + s.r + s.w, 0), r = Object.values(S.st).reduce((a, s) => a + s.r, 0);
  $('#stats').innerHTML = [[QS.length, 'câu trong ngân hàng đề'], [done, 'câu bạn đã làm'], [tot ? Math.round((r / tot) * 100) + '%' : '—', 'tỷ lệ trả lời đúng'], [wrongIds().length, 'câu sai cần ôn lại']].map((x) => `<div class="stat"><b>${x[0]}</b><span>${x[1]}</span></div>`).join('');
  const MAX = 10;
  $('#focus').innerHTML = CHS.map((ch) => {
    const p = parseCh(ch), [ok, n] = chOk(ch), more = p.secs.length - MAX;
    return `<div class="bigcard"><span class="tag">${S.read['ch' + ch] ? '✓ Đã ôn xong lý thuyết' : 'Chương ' + ch + ' · ' + p.secs.length + ' mục'}</span><h3>Chương ${ch}. ${esc(CH[ch].title)}</h3>
    <ol>${p.secs.slice(0, MAX).map((s) => `<li><span>${esc(s.code || '•')}</span>${esc(s.name)}</li>`).join('')}</ol>${more > 0 ? `<span class="more">… và ${more} mục nữa</span>` : ''}
    <div class="meter"><i style="width:${pct(ok, n)}%"></i></div><span class="mini">Trắc nghiệm: ${ok}/${n} câu đã làm đúng</span>
    <div class="row"><a class="btn pri" href="#chuong-${ch}">Đọc lý thuyết</a><button class="btn" data-quiz="${ch}">Làm trắc nghiệm</button></div></div>`;
  }).join('');
  const nSec = CHS.reduce((a, c) => a + parseCh(c).secs.length, 0);
  $('#tools').innerHTML = [
    ['#chuong-' + FIRST, 'Lý thuyết', 'Soạn từ slide, chia mục đánh số, có mục lục theo dõi.', nSec],
    ['#cong-thuc', SUB.formulaTab, 'Các công thức, sơ đồ và danh sách cần thuộc, theo chương.', SUB.formulas.length],
    ['#trac-nghiem', 'Trắc nghiệm', SUB.quizBlurb, QS.length],
    ['#the-nho', 'Thẻ nhớ', 'Lật thẻ để học thuộc mốc thời gian, khái niệm, từ khóa.', FC.length],
  ].map((t) => `<a class="tool" href="${t[0]}"><em>${t[3]}</em><b>${esc(t[1])}</b><span>${esc(t[2])}</span></a>`).join('');
}
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-quiz]'); if (!b) return;
  if (b.dataset.resume) { resumeSes(); return; }
  cfg.chs = new Set([+b.dataset.quiz]); cfg.src = 'all'; cfg.wrong = false; cfg.fresh = !!b.dataset.fresh; cfg.flag = false;
  if (ses && !ses.done) saveSes(); ses = null; clearInterval(tick);
  if (cfg.fresh) { cfg.n = 'all'; startQuiz(); return; }
  skipAuto = true; if (location.hash === '#trac-nghiem') route(); else location.hash = 'trac-nghiem';
});
let skipAuto = false;
$('#quick').onclick = () => { Object.assign(cfg, { chs: new Set(CHS), n: 20, mode: 'thi', src: 'all', wrong: false, fresh: false, flag: false }); startQuiz(); };
$('#quick40').onclick = () => { Object.assign(cfg, { chs: new Set(CHS), n: 40, mode: 'thi', src: 'all', wrong: false, fresh: false, flag: false }); startQuiz(); };

// ---------- Lý thuyết ----------
let spy = null;
function renderTheory(ch) {
  S.lastCh = ch; save(); $('#navlt').href = '#chuong-' + ch;
  const p = parseCh(ch), [ok, n] = chOk(ch), rd = S.read['ch' + ch];
  $('#chtabs').innerHTML = CHS.map((c) => `<a href="#chuong-${c}" class="${c === ch ? 'on' : ''}">Chương ${c}<small>${parseCh(c).secs.length} mục${S.read['ch' + c] ? ' · ✓' : ''}</small></a>`).join('');
  $('#tkick').textContent = 'Chương ' + ch + ' · ' + p.secs.length + ' mục';
  $('#ttitle').textContent = p.title; $('#tlead').innerHTML = p.leadH;
  $('#tmeta').innerHTML = `<span class="mini">${p.secs.length} mục · trắc nghiệm ${ok}/${n} câu đúng</span><div class="meter"><i style="width:${pct(ok, n)}%"></i></div>
    <div class="row"><button class="btn${rd ? '' : ' pri'}" data-read="${ch}">${rd ? '✓ Đã ôn xong' : 'Đánh dấu đã ôn xong'}</button><button class="btn" data-quiz="${ch}">Trắc nghiệm</button></div>`;
  $('#toc').innerHTML = `<p class="tt">Mục lục</p><p class="pg mini" id="tpg">Đang đọc mục 1/${p.secs.length}</p><ol>${p.secs.map((s, i) => `<li><button data-go="${s.id}"><i>${i + 1}</i><span>${esc(s.name)}</span></button></li>`).join('')}</ol>`;
  $('#tbody').innerHTML = p.secs.map((s, i) => `<section class="sec" id="${s.id}"><div class="sec-h"><span class="num">${i + 1}</span><div><small>${s.code ? 'Mục ' + esc(s.code) : esc(s.part)}</small><h3>${esc(s.name)}</h3></div></div>${s.html}</section>`).join('')
    + `<div class="endbox"><h3>Hết chương ${ch}</h3><p class="mini" style="margin:0 0 12px">Kiểm tra lại bằng trắc nghiệm trước khi sang chương tiếp theo.</p><div class="row"><button class="btn${rd ? '' : ' pri'}" data-read="${ch}">${rd ? '✓ Đã ôn xong' : 'Đánh dấu đã ôn xong'}</button>${newBtn(ch)}<button class="btn" data-quiz="${ch}">Làm trắc nghiệm chương ${ch}</button>${ch < LAST ? `<a class="btn" href="#chuong-${ch + 1}">Chương ${ch + 1} →</a>` : ''}</div></div>`;
  setupSpy(p.secs.length);
}
function setupSpy(total) {
  if (spy) spy.disconnect();
  const secs = $$('#tbody .sec'), btns = $$('#toc button'), vis = new Set();
  const update = () => {
    let idx = -1; secs.forEach((s, i) => { if (vis.has(s)) idx = idx < 0 ? i : idx; }); if (idx < 0) return;
    btns.forEach((b, i) => { b.classList.toggle('on', i === idx); b.classList.toggle('seen', i < idx); });
    const pg = $('#tpg'); if (pg) pg.textContent = `Đang đọc mục ${idx + 1}/${total}`;
    const b = btns[idx], ol = b && b.closest('ol'); if (ol && ol.scrollWidth > ol.clientWidth) ol.scrollTo({ left: b.parentElement.offsetLeft - 16, behavior: smooth() });
  };
  spy = new IntersectionObserver((es) => { es.forEach((e) => (e.isIntersecting ? vis.add(e.target) : vis.delete(e.target))); update(); }, { rootMargin: '-130px 0px -55% 0px' });
  secs.forEach((s) => spy.observe(s));
}
document.addEventListener('click', (e) => {
  const g = e.target.closest('[data-go]'); if (g) document.getElementById(g.dataset.go)?.scrollIntoView({ behavior: smooth() });
  const r = e.target.closest('[data-read]'); if (r) { const k = 'ch' + r.dataset.read; S.read[k] = !S.read[k]; save(); const y = scrollY; renderTheory(+r.dataset.read); scrollTo(0, y); }
});

// ---------- Công thức & sơ đồ ----------
const fsym = (t) => esc(t).replace(/_\{([^}]*)\}/g, '<sub>$1</sub>');
function renderFormulas() {
  $('#formulas').innerHTML = `<h1>${esc(SUB.formulaTab)}</h1><p class="lead">Các công thức, sơ đồ và danh sách cần thuộc lòng, rút ra từ slide bài giảng, xếp theo chương. Chữ viết tắt lấy đúng như trong slide.</p>`
    + `<p class="fkey"><b>Ký hiệu:</b> <b>=</b> gồm / là · <b>+</b> và, kết hợp với · <b>→</b> dẫn tới, chuyển sang · <b>=&gt;</b> kết quả là</p>`
    + CHS.map((ch) => {
      const list = SUB.formulas.filter((x) => x.ch === ch); if (!list.length) return '';
      return `<div class="sechead"><h2>Chương ${ch}. ${esc(CH[ch].title)}</h2></div><div class="fgrid">`
        + list.map((x) => `<div class="fc"><p class="ft">${esc(x.title)}</p>`
          + x.f.map((r) => Array.isArray(r) ? `<p class="fl">${esc(r[0])}</p><p class="f">${fsym(r[1])}</p>` : `<p class="f">${fsym(r)}</p>`).join('')
          + (x.k && x.k.length ? `<ul>${x.k.map(([a, b]) => `<li><b>${fsym(a)}</b>: ${fsym(b)}</li>`).join('')}</ul>` : '')
          + (x.note ? `<p class="fnote">${esc(x.note)}</p>` : '') + '</div>').join('') + '</div>';
    }).join('');
}
renderFormulas();

// ---------- Trắc nghiệm ----------
const SRCS = SUB.sources; // [key, tên, mô tả, hàm lọc]
const cfg = { src: 'all', chs: new Set(CHS), n: 20, mode: 'luyen', wrong: false, fresh: false, flag: false, shuf: true };
let ses = null, tick = null;
const SKEY = KEY + '-ses';
function saveSes() { try { if (ses && !ses.done) { const o = Object.assign({}, ses, { el: Math.floor((Date.now() - ses.t0) / 1000), cfg: Object.assign({}, cfg, { chs: [...cfg.chs] }) }); localStorage.setItem(SKEY, JSON.stringify(o)); } else localStorage.removeItem(SKEY); } catch (e) {} }
function loadSes() { try { const r = JSON.parse(localStorage.getItem(SKEY) || 'null'); if (r && !r.done && Array.isArray(r.qs) && r.qs.length && r.qs.every((x) => byId[x.id]) && Array.isArray(r.ans)) return r; } catch (e) {} return null; }
function resumeSes() {
  const r = loadSes(); if (!r) { renderSetup(); return; }
  if (r.cfg) Object.assign(cfg, r.cfg, { chs: new Set(r.cfg.chs) }); delete r.cfg; r.t0 = Date.now() - (r.el || 0) * 1000; delete r.el; r.i = Math.min(Math.max(0, r.i | 0), r.qs.length - 1); ses = r;
  if (location.hash !== '#trac-nghiem') history.replaceState(null, '', '#trac-nghiem'); clearInterval(tick); if (ses.lim) tick = setInterval(timer, 1000); showView('trac-nghiem'); scrollTo(0, 0); renderQ();
}
addEventListener('pagehide', saveSes); document.addEventListener('visibilitychange', () => { if (document.hidden) saveSes(); });
const NOSHUF = /^(Cả |Tất cả|Không có|Cả hai|Các phương án|[a-d]\s*(và|,)\s*[a-d]|[A-D]\s*(và|,)\s*[A-D])/i;
const srcOf = () => SRCS.find((x) => x[0] === cfg.src) || SRCS[SRCS.length - 1];
const inSrc = (q) => srcOf()[3](q);
function poolFor() { let p = QS.filter((q) => inSrc(q) && cfg.chs.has(q.ch)); if (cfg.wrong) { const w = new Set(wrongIds()); p = p.filter((q) => w.has(q.id)); } else if (cfg.flag) p = p.filter((q) => S.flag && S.flag[q.id]); else if (cfg.fresh) p = p.filter((q) => !S.st[q.id]); return p; }
function fixChs(fill) { const has = (c) => QS.some((q) => q.ch === c && inSrc(q)); [...cfg.chs].forEach((c) => { if (!has(c)) cfg.chs.delete(c); }); if (fill && !cfg.chs.size) CHS.forEach((c) => { if (has(c)) cfg.chs.add(c); }); }
function renderSetup(msg) {
  clearInterval(tick); fixChs();
  const p = poolFor().length, take = cfg.n === 'all' ? p : Math.min(p, cfg.n);
  const cnt = (c) => QS.filter((q) => q.ch === c && inSrc(q)).length;
  const nW = wrongIds().filter((id) => inSrc(byId[id]) && cfg.chs.has(byId[id].ch)).length;
  const sel = QS.filter((q) => inSrc(q) && cfg.chs.has(q.ch)), nD = sel.filter((q) => S.st[q.id]).length, nN = sel.length - nD, nF = sel.filter((q) => S.flag && S.flag[q.id]).length;
  const multi = SRCS.length > 1; let step = 0; const st = () => ++step;
  const srcs = SRCS.map(([k, t, d, f]) => `<button class="pick${cfg.src === k ? ' on' : ''}" data-src="${k}"><b>${esc(t)}</b><em>${QS.filter(f).length} câu</em><span>${esc(d)}</span></button>`).join('');
  const chs = CHS.map((c) => { const n = cnt(c); return n ? `<button class="chip${cfg.chs.has(c) ? ' on' : ''}" data-ch="${c}">Chương ${c} <small>${n}</small></button>` : ''; }).join('');
  const opt = (k, v, l) => `<button class="chip${String(cfg[k]) === String(v) ? ' on' : ''}" data-k="${k}" data-v="${v}">${l}</button>`;
  const h = S.hist.slice(-5).reverse();
  const chTxt = [...cfg.chs].sort((a, b) => a - b).map((c) => 'chương ' + c).join(', ');
  const sv = loadSes(), svA = sv ? sv.ans.filter((x) => x != null).length : 0;
  $('#quiz').innerHTML = `<h1>Trắc nghiệm</h1>${sv ? `<div class="resume"><div><b>Bạn đang làm dở một bài ${sv.mode === 'thi' ? 'thi thử' : 'luyện tập'}</b><span class="mini">Đã làm ${svA}/${sv.qs.length} câu · đang ở câu ${(sv.i | 0) + 1}${sv.lim ? ' · còn ' + Math.max(0, Math.ceil((sv.lim - (sv.el || 0)) / 60)) + ' phút' : ''}</span></div><div class="row"><button class="btn pri" id="resume">Làm tiếp →</button><button class="btn" id="discard">Bỏ bài này, làm mới</button></div></div>` : ''}<p class="lead">Làm theo ${multi ? 3 : 2} bước bên dưới rồi bấm <b>Bắt đầu</b>${sv ? ' (bài đang làm dở sẽ bị thay bằng bài mới)' : ''}.</p>
  <div class="panel" style="margin-top:18px">
  ${multi ? `<div class="qstep"><h3><i>${st()}</i>Chọn bộ đề</h3><div class="picks">${srcs}</div></div>` : ''}
  <div class="qstep"><h3><i>${st()}</i>Chọn chương <span class="row" style="margin-left:auto"><button class="lnk" id="chall">Chọn hết</button><button class="lnk" id="chnone">Bỏ hết</button></span></h3>
    <div class="chips">${chs}</div>
    ${nF || cfg.flag ? `<button class="tg${cfg.flag ? ' on' : ''}" id="flagonly">${cfg.flag ? '☑' : '☐'} ⚑ Chỉ làm những câu đã gắn cờ (${nF} câu)</button>` : ''}
    ${nD || cfg.fresh ? `<button class="tg${cfg.fresh ? ' on' : ''}" id="fresh">${cfg.fresh ? '☑' : '☐'} Làm tiếp những câu chưa làm lần nào (còn ${nN} câu · đã làm ${nD})</button>` : ''}
    ${nW || cfg.wrong ? `<button class="tg${cfg.wrong ? ' on' : ''}" id="wrong">${cfg.wrong ? '☑' : '☐'} Chỉ làm lại những câu mình từng làm sai (${nW} câu)</button>` : ''}</div>
  <div class="qstep"><h3><i>${st()}</i>Chọn cách làm</h3>
    <div class="picks two">
      <button class="pick${cfg.mode === 'luyen' ? ' on' : ''}" data-k="mode" data-v="luyen"><b>Luyện tập</b><span>Chọn xong thấy đúng/sai và lời giải cả 4 đáp án ngay. Hợp để học.</span></button>
      <button class="pick${cfg.mode === 'thi' ? ' on' : ''}" data-k="mode" data-v="thi"><b>Thi thử</b><span>Có đồng hồ 1 phút/câu, nộp bài mới chấm điểm. Hợp để kiểm tra.</span></button>
    </div>
    <div class="frow" style="margin-top:14px"><b>Số câu</b><div class="chips">${opt('n', 10, '10')}${opt('n', 20, '20')}${opt('n', 30, '30')}${opt('n', 40, '40')}${opt('n', 'all', 'Tất cả')}</div></div>
    <button class="tg${cfg.shuf ? ' on' : ''}" id="shuf">${cfg.shuf ? '☑' : '☐'} Xáo trộn thứ tự đáp án A, B, C, D</button></div>
  ${msg ? `<p class="fb n">${esc(msg)}</p>` : ''}
  <div class="ready"><div><b>${p ? 'Sẵn sàng: ' + take + ' câu' : 'Chưa có câu nào'}</b><span class="mini">${p ? `${multi ? esc(srcOf()[1]) + ' · ' : ''}${chTxt}${cfg.wrong ? ' · chỉ câu từng sai' : cfg.flag ? ' · chỉ câu gắn cờ' : cfg.fresh ? ' · chỉ câu chưa làm' : ''} · ${cfg.mode === 'thi' ? 'Thi thử, ' + take + ' phút' : 'Luyện tập'}` : cfg.chs.size ? 'Hãy chọn thêm chương hoặc đổi bộ đề.' : 'Hãy chọn ít nhất một chương.'}</span></div>
    <button class="btn pri big" id="go"${p ? '' : ' disabled'}>Bắt đầu →</button></div>
  <p class="mini" style="margin:12px 0 0">Phím tắt khi làm bài: 1–4 để chọn đáp án, ← → để chuyển câu, F để gắn cờ câu cần làm lại.</p>
  ${h.length ? `<p class="hist">Lần làm gần đây: ${h.map((x) => `${x.s}/${x.n} (${new Date(x.d).toLocaleDateString('vi-VN')})`).join(' · ')} <button class="lnk" id="clr">Xóa lịch sử</button></p>` : ''}</div>`;
}
$('#quiz').addEventListener('click', (e) => {
  const t = e.target.closest('button'); if (!t) return;
  if (t.dataset.src) { cfg.src = t.dataset.src; fixChs(1); renderSetup(); }
  else if (t.id === 'chall') { CHS.forEach((c) => cfg.chs.add(c)); fixChs(); renderSetup(); }
  else if (t.id === 'chnone') { cfg.chs.clear(); renderSetup(); }
  else if (t.id === 'wrong') { cfg.wrong = !cfg.wrong; if (cfg.wrong) cfg.fresh = cfg.flag = false; renderSetup(); }
  else if (t.id === 'fresh') { cfg.fresh = !cfg.fresh; if (cfg.fresh) cfg.wrong = cfg.flag = false; renderSetup(); }
  else if (t.id === 'flagonly') { cfg.flag = !cfg.flag; if (cfg.flag) cfg.wrong = cfg.fresh = false; renderSetup(); }
  else if (t.id === 'flag') { toggleFlag(ses.qs[ses.i].id); renderQ(); }
  else if (t.dataset.rf) { toggleFlag(t.dataset.rf); const on = !!S.flag[t.dataset.rf]; t.classList.toggle('on', on); t.textContent = on ? '⚑ Đã gắn cờ' : '⚑ Gắn cờ để làm lại'; }
  else if (t.id === 'doflag') { Object.assign(cfg, { flag: true, src: 'all', chs: new Set(CHS), n: 'all', wrong: false, fresh: false }); startQuiz(); }
  else if (t.id === 'shuf') { cfg.shuf = !cfg.shuf; renderSetup(); }
  else if (t.dataset.ch) { const c = +t.dataset.ch; cfg.chs.has(c) ? cfg.chs.delete(c) : cfg.chs.add(c); renderSetup(); }
  else if (t.dataset.k) { let v = t.dataset.v; if (t.dataset.k === 'n' && v !== 'all') v = +v; cfg[t.dataset.k] = v; renderSetup(); }
  else if (t.id === 'go') startQuiz();
  else if (t.id === 'resume') resumeSes();
  else if (t.id === 'tosetup') { clearInterval(tick); saveSes(); ses = null; renderSetup(); scrollTo(0, 0); }
  else if (t.id === 'discard') { try { localStorage.removeItem(SKEY); } catch (e) {} renderSetup(); }
  else if (t.id === 'clr') { if (t.dataset.sure) { S.st = {}; S.hist = []; save(); renderSetup(); } else { t.dataset.sure = 1; t.textContent = 'Bấm lần nữa để xóa hết'; } }
  else if (t.dataset.o != null) choose(+t.dataset.o);
  else if (t.dataset.j != null) { ses.i = +t.dataset.j; renderQ(); saveSes(); }
  else if (t.id === 'prev') { ses.i--; renderQ(); saveSes(); }
  else if (t.id === 'next') { ses.i++; renderQ(); saveSes(); }
  else if (t.id === 'submit') finish();
  else if (t.id === 'again') startQuiz();
  else if (t.id === 'redo') { cfg.wrong = true; cfg.fresh = cfg.flag = false; startQuiz(); }
  else if (t.id === 'setup') { ses = null; cfg.wrong = false; renderSetup(); }
});
function startQuiz() {
  if (location.hash !== '#trac-nghiem') history.replaceState(null, '', '#trac-nghiem');
  let p = cfg.fresh ? poolFor() : shuffle(poolFor());
  if (!p.length) { showView('trac-nghiem'); renderSetup('Không có câu nào phù hợp. Hãy chọn thêm chương hoặc đổi bộ đề.'); return; }
  if (cfg.n !== 'all') p = p.slice(0, cfg.n);
  ses = { qs: p.map((q) => ({ id: q.id, ord: cfg.shuf && !q.o.some((o) => NOSHUF.test(o)) ? (cfg.fresh ? seedShuf([...q.o.keys()], q.id) : shuffle([...q.o.keys()])) : [...q.o.keys()] })), ans: p.map(() => null), i: 0, mode: cfg.mode, t0: Date.now(), lim: cfg.mode === 'thi' ? p.length * 60 : 0, done: false };
  clearInterval(tick); if (ses.lim) tick = setInterval(timer, 1000);
  showView('trac-nghiem'); scrollTo(0, 0); renderQ(); saveSes();
}
function timer() { if (!ses || ses.done) { clearInterval(tick); return; } const left = ses.lim - Math.floor((Date.now() - ses.t0) / 1000); const el = $('#tm'); if (el) el.textContent = 'Còn ' + (left < 0 ? 0 : Math.floor(left / 60)) + ':' + String(Math.max(0, left) % 60).padStart(2, '0'); if (left <= 0) finish(); else if (left % 5 === 0) saveSes(); }
function srcTag(q) { return SUB.srcTag ? SUB.srcTag(q) : ''; }
function renderQ() {
  const s = ses, it = s.qs[s.i], q = byId[it.id], a = s.ans[s.i], L = 'ABCD', showAns = s.mode === 'luyen' && a != null;
  const opts = it.ord.map((oi, k) => { let c = 'opt'; if (showAns) { if (oi === q.a) c += ' right'; else if (oi === a) c += ' wrong'; } else if (a === oi) c += ' pick';
    return `<button class="${c}" data-o="${oi}"${showAns ? ' disabled' : ''}><span class="k">${L[k]}</span><span>${esc(q.o[oi])}</span></button>`; }).join('');
  const n = s.qs.length, answered = s.ans.filter((x) => x != null).length;
  const dots = s.qs.map((x, j) => { const aj = s.ans[j]; let c = ''; if (aj != null) c = s.mode === 'luyen' ? (aj === byId[x.id].a ? 'r' : 'w') : 'a'; if (S.flag && S.flag[x.id]) c += ' f'; return `<button class="${c}${j === s.i ? ' cur' : ''}" data-j="${j}" aria-label="Câu ${j + 1}">${j + 1}</button>`; }).join('');
  $('#quiz').innerHTML = `<div class="panel"><div class="qtop"><span><b style="color:var(--ink)">Câu ${s.i + 1}/${n}</b> · ${chName(q.ch)}${srcTag(q)} · ${s.mode === 'luyen' ? 'Luyện tập' : 'Thi thử'} · đã làm ${answered}</span><span class="row">${s.lim ? '<span class="timer" id="tm"></span>' : ''}<button class="flagb${S.flag && S.flag[q.id] ? ' on' : ''}" id="flag" title="Gắn cờ để lưu câu này và làm lại sau (phím F)">${S.flag && S.flag[q.id] ? '⚑ Đã gắn cờ' : '⚑ Gắn cờ'}</button><button class="lnk" id="tosetup" title="Bài đang làm vẫn được lưu, có thể làm tiếp sau">Làm đề khác</button></span></div>
  <div class="qbar"><i style="width:${(answered / n) * 100}%"></i></div>
  <p class="qtext">${esc(q.q)}</p><div class="opts">${opts}</div>
  ${showAns ? `<div class="fb ${a === q.a ? 'y' : 'n'}"><b>${a === q.a ? 'Chính xác!' : 'Chưa đúng — đáp án: ' + L[it.ord.indexOf(q.a)]}</b><span class="fbw">Vì sao đúng:</span> ${esc(whyOk(q))}${flagNote(q)}${whyList(q, it.ord, a)}</div>` : ''}
  <div class="qnav"><button class="btn" id="prev"${s.i ? '' : ' disabled'}>← Câu trước</button><div class="row">${s.i < n - 1 ? '<button class="btn pri" id="next">Câu tiếp →</button>' : ''}<button class="btn${s.i === n - 1 ? ' pri' : ''}" id="submit">${s.mode === 'luyen' ? 'Xem kết quả' : 'Nộp bài'}</button></div></div>
  <div class="dots">${dots}</div></div>`;
  if (s.lim) timer();
}
function choose(oi) { const s = ses; if (!s || s.done) return; if (s.mode === 'luyen') { if (s.ans[s.i] != null) return; s.ans[s.i] = oi; mark(s.qs[s.i].id, oi === byId[s.qs[s.i].id].a); save(); } else s.ans[s.i] = oi; renderQ(); saveSes(); }
function finish() {
  const s = ses; if (!s || s.done) return; s.done = true; clearInterval(tick); saveSes();
  if (s.mode === 'thi') s.qs.forEach((x, j) => { if (s.ans[j] != null) mark(x.id, s.ans[j] === byId[x.id].a); });
  const n = s.qs.length, r = s.qs.filter((x, j) => s.ans[j] === byId[x.id].a).length, sec = Math.round((Date.now() - s.t0) / 1000);
  S.hist.push({ d: Date.now(), s: r, n }); if (S.hist.length > 50) S.hist = S.hist.slice(-50); save();
  const chs = [...new Set(s.qs.map((x) => byId[x.id].ch))].sort((a, b) => a - b);
  const brk = chs.map((c) => { const js = s.qs.map((x, j) => j).filter((j) => byId[s.qs[j].id].ch === c), ok = js.filter((j) => s.ans[j] === byId[s.qs[j].id].a).length; return `<div><span>${chName(c)}</span><div class="meter"><i style="width:${(ok / js.length) * 100}%"></i></div><span>${ok}/${js.length}</span></div>`; }).join('');
  const L = 'ABCD', wr = s.qs.map((x, j) => ({ x, j })).filter((o) => s.ans[o.j] !== byId[o.x.id].a);
  const rev = wr.map(({ x, j }) => { const q = byId[x.id], a = s.ans[j]; return `<div class="rev"><p><b>Câu ${j + 1}.</b> ${esc(q.q)}</p><p style="color:var(--no)">Bạn chọn: ${a == null ? '(bỏ trống)' : L[x.ord.indexOf(a)] + '. ' + esc(q.o[a])}</p><p style="color:var(--ok)"><b>Đáp án: ${L[x.ord.indexOf(q.a)]}. ${esc(q.o[q.a])}</b></p><p class="mini">${esc(whyOk(q))}</p>${flagNote(q)}${whyList(q, x.ord, a)}<button class="flagb${S.flag && S.flag[q.id] ? ' on' : ''}" data-rf="${q.id}" style="margin-top:10px">${S.flag && S.flag[q.id] ? '⚑ Đã gắn cờ' : '⚑ Gắn cờ để làm lại'}</button></div>`; }).join('');
  const sc = Math.round((r / n) * 100) / 10;
  $('#quiz').innerHTML = `<div class="panel"><div class="score"><div class="big">${r}/${n}</div><div><b style="font-size:20px">${sc >= 8 ? 'Rất tốt!' : sc >= 5 ? 'Đạt — ôn lại câu sai để chắc hơn.' : 'Cần ôn thêm lý thuyết.'}</b><br><span class="mini">Quy ra thang 10: ${sc.toLocaleString('vi-VN')} điểm · thời gian ${Math.floor(sec / 60)} phút ${sec % 60} giây</span></div></div>
  <div class="brk">${brk}</div>
  <div class="row"><button class="btn pri" id="again">Làm đề mới cùng cấu hình</button>${wr.length ? '<button class="btn" id="redo">Ôn lại các câu sai</button>' : ''}${flagIds().length ? `<button class="btn" id="doflag">⚑ Làm các câu đã gắn cờ (${flagIds().length})</button>` : ''}<button class="btn" id="setup">Đổi cấu hình</button></div>
  ${wr.length ? `<h3 style="margin-top:28px">Các câu làm sai (${wr.length})</h3>${rev}` : '<p class="fb y"><b>Không sai câu nào!</b>Thử tăng số câu hoặc chọn thêm chương.</p>'}</div>`;
}

// ---------- Thẻ nhớ ----------
const fs = { chs: new Set(CHS), only: false, i: 0, flip: false, order: null };
function fcList() { if (!fs.order) fs.order = FC.map((_, i) => i); return fs.order.filter((i) => fs.chs.has(FC[i][0]) && (!fs.only || !S.fc[i])); }
function renderFlash() {
  const list = fcList(); if (fs.i >= list.length) fs.i = Math.max(0, list.length - 1);
  const i = list[fs.i], c = FC[i], known = Object.keys(S.fc).filter((k) => S.fc[k] && FC[k] && fs.chs.has(FC[k][0])).length;
  $('#flash').innerHTML = `<h1>Thẻ nhớ</h1><p class="lead">Đọc mặt trước, tự nói ra câu trả lời, rồi bấm vào thẻ (hoặc phím cách) để lật.</p>
  <div class="panel" style="margin-top:18px;padding:16px"><div class="chips">${CHS.map((ch) => `<button class="chip${fs.chs.has(ch) ? ' on' : ''}" data-fch="${ch}">Chương ${ch}</button>`).join('')}<button class="chip${fs.only ? ' on' : ''}" id="fonly">Chỉ thẻ chưa thuộc</button><button class="chip" id="fmix">Xáo trộn</button></div></div>
  ${c ? `<button class="fcard${fs.flip ? ' flip' : ''}" id="fcard"><small>Chương ${c[0]} · thẻ ${fs.i + 1}/${list.length}${S.fc[i] ? ' · đã thuộc' : ''}</small>${fs.flip ? `<span class="bk">${esc(c[2])}</span>` : `<span class="fr">${esc(c[1])}</span><small>Bấm để lật</small>`}</button>
  <div class="fctl"><button class="btn" id="fprev"${fs.i ? '' : ' disabled'}>← Trước</button><div class="row"><button class="btn" id="fno">Chưa thuộc</button><button class="btn pri" id="fyes">Thuộc rồi</button></div><button class="btn" id="fnext"${fs.i < list.length - 1 ? '' : ' disabled'}>Tiếp →</button></div>`
    : `<p class="fb y"><b>Hết thẻ!</b>Bạn đã thuộc mọi thẻ trong các chương đã chọn.</p>`}
  <p class="mini" style="margin-top:14px">Đã thuộc ${known} thẻ trong các chương đang chọn.</p>`;
}
$('#flash').addEventListener('click', (e) => {
  const t = e.target.closest('button'); if (!t) return; const list = fcList();
  if (t.dataset.fch) { const c = +t.dataset.fch; fs.chs.has(c) ? fs.chs.delete(c) : fs.chs.add(c); fs.i = 0; fs.flip = false; }
  else if (t.id === 'fonly') { fs.only = !fs.only; fs.i = 0; fs.flip = false; }
  else if (t.id === 'fmix') { fs.order = shuffle(FC.map((_, i) => i)); fs.i = 0; fs.flip = false; }
  else if (t.id === 'fcard') fs.flip = !fs.flip;
  else if (t.id === 'fprev') { fs.i--; fs.flip = false; }
  else if (t.id === 'fnext') { fs.i++; fs.flip = false; }
  else if (t.id === 'fyes' || t.id === 'fno') { S.fc[list[fs.i]] = t.id === 'fyes' ? 1 : 0; save(); if (!(fs.only && t.id === 'fyes')) fs.i++; fs.flip = false; }
  renderFlash();
});

// ---------- Điều hướng ----------
const VIEWS = { 'tong-quan': 'v-tong-quan', 'cong-thuc': 'v-cong-thuc', 'trac-nghiem': 'v-trac-nghiem', 'the-nho': 'v-the-nho' };
function showView(h) { const id = VIEWS[h] || 'v-ly-thuyet', nk = VIEWS[h] ? h : 'ly-thuyet'; $$('.view').forEach((v) => (v.hidden = v.id !== id)); $$('#nav a').forEach((a) => a.classList.toggle('on', a.dataset.n === nk)); if (id !== 'v-ly-thuyet' && spy) spy.disconnect(); }
function route() {
  let h = location.hash.slice(1); const m = /^chuong-(\d+)$/.exec(h), chOkk = m && CH[+m[1]];
  if (!chOkk && !VIEWS[h]) h = 'tong-quan';
  showView(chOkk ? 'ly-thuyet' : h); scrollTo(0, 0);
  if (chOkk) renderTheory(+m[1]);
  else if (h === 'tong-quan') renderHome();
  else if (h === 'trac-nghiem') { if (ses && !ses.done) renderQ(); else if (!ses) { if (!skipAuto && loadSes()) resumeSes(); else renderSetup(); } skipAuto = false; }
  else if (h === 'the-nho') renderFlash();
}
if (S.lastCh && CH[S.lastCh]) $('#navlt').href = '#chuong-' + S.lastCh;
addEventListener('hashchange', route); route();
addEventListener('keydown', (e) => {
  if (e.target.matches('input,select,textarea') || e.ctrlKey || e.metaKey || e.altKey) return;
  const h = location.hash.slice(1);
  if (h === 'trac-nghiem' && ses && !ses.done) {
    const k = e.key.toLowerCase(), idx = '1234'.indexOf(k);
    if (idx >= 0) { choose(ses.qs[ses.i].ord[idx]); e.preventDefault(); }
    else if (k === 'f') { toggleFlag(ses.qs[ses.i].id); renderQ(); }
    else if (e.key === 'ArrowRight' && ses.i < ses.qs.length - 1) { ses.i++; renderQ(); saveSes(); }
    else if (e.key === 'ArrowLeft' && ses.i > 0) { ses.i--; renderQ(); saveSes(); }
  } else if (h === 'the-nho') {
    const l = fcList().length;
    if (e.key === ' ') { fs.flip = !fs.flip; renderFlash(); e.preventDefault(); }
    else if (e.key === 'ArrowRight' && fs.i < l - 1) { fs.i++; fs.flip = false; renderFlash(); }
    else if (e.key === 'ArrowLeft' && fs.i > 0) { fs.i--; fs.flip = false; renderFlash(); }
  }
});
