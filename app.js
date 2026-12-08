// KafiLog app module. No task text lives here; data is decrypted at runtime.
const TZ = 'Asia/Riyadh';
const DAY = 86400;
const STALE_DAYS = 2;
const PROJ = {
  villa: 'فيلا (MEP)', mep: 'حزم MEP والمواصفات', leed: 'LEED وإدارة المخلفات',
  report: 'تقارير المقاول', docs: 'مستندات وترجمة', personal: 'شخصي وأدوات'
};
const OWN = { a: 'عند المساعد', u: 'مستنية قرارك', w: 'مستنية طرف خارجي' };
const ST = { o: 'مفتوحة', d: 'منجزة', x: 'ملغاة' };

const CSS = `
:host{all:initial;display:block;direction:rtl;font-family:system-ui,-apple-system,"Segoe UI","Noto Kufi Arabic",Tahoma,sans-serif;color:#e9eef5}
*{box-sizing:border-box;margin:0;padding:0;-webkit-tap-highlight-color:transparent}
.kl{--bg:#0b1118;--p:#131c27;--p2:#1a2634;--ln:#243346;--tx:#e9eef5;--mu:#8a9bb0;--ac:#3ddbc0;--wn:#ffb454;--rd:#ff6b6b;--bl:#6aa8ff;
background:radial-gradient(1200px 500px at 80% -10%,#15263a 0,transparent 60%),var(--bg);min-height:100vh;padding:14px 14px 96px;max-width:760px;margin:0 auto;position:relative;line-height:1.55}
.kl.kl-host{padding-bottom:24px;min-height:0}
.kl-top{display:flex;align-items:center;gap:10px;margin:4px 0 14px}
.kl-logo{width:40px;height:40px;border-radius:11px;flex:none}
.kl-h1{font-size:20px;font-weight:800;letter-spacing:.2px}
.kl-sub{font-size:12px;color:var(--mu)}
.kl-badge{margin-inline-start:auto;font-size:11px;padding:4px 9px;border-radius:99px;border:1px solid var(--ln);color:var(--mu);white-space:nowrap}
.kl-badge.old{color:#1b1200;background:var(--wn);border-color:var(--wn);font-weight:700}
.kl-ban{background:#3a2a0b;border:1px solid var(--wn);color:#ffd9a0;padding:10px 12px;border-radius:12px;font-size:13px;margin-bottom:12px}
.kl-h2{font-size:16px;font-weight:700;margin:18px 2px 8px;display:flex;align-items:center;gap:8px}
.kl-h2 small{color:var(--mu);font-weight:400;font-size:12px}
.kl-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:10px}
.kl-grid.c3{grid-template-columns:repeat(3,1fr);gap:8px}.kl-grid.c3 .kl-num{font-size:28px}.kl-grid.c3 .kl-card{padding:12px 10px}
.kl-card{background:linear-gradient(160deg,var(--p2),var(--p));border:1px solid var(--ln);border-radius:18px;padding:14px;box-shadow:0 10px 24px -12px #000,inset 0 1px 0 #ffffff12;position:relative}
.kl-num{font-size:34px;font-weight:800;line-height:1.1;font-variant-numeric:tabular-nums}
.kl-lab{font-size:12.5px;color:var(--mu);margin-top:3px}
.kl-note{font-size:11px;color:var(--mu);margin-top:3px;opacity:.85}
.kl-num.ac{color:var(--ac)}.kl-num.wn{color:var(--wn)}.kl-num.bl{color:var(--bl)}.kl-num.rd{color:var(--rd)}
.kl-row{display:flex;align-items:flex-start;gap:10px;padding:11px 12px;background:var(--p);border:1px solid var(--ln);border-radius:14px;margin-bottom:8px}
.kl-row.done .kl-tt{text-decoration:line-through;opacity:.55}
.kl-tt{font-size:14.5px;font-weight:600;word-break:break-word;direction:auto;text-align:start}
.mask .kl-tt{color:transparent;background:#3b4c63;border-radius:6px;user-select:none;text-shadow:none;display:inline-block;min-width:60%;height:1.1em;vertical-align:middle;overflow:hidden}
.kl-meta{display:flex;flex-wrap:wrap;gap:6px;margin-top:5px}
.kl-chip{font-size:11px;padding:2px 8px;border-radius:99px;background:#0e1620;border:1px solid var(--ln);color:var(--mu)}
.kl-chip.u{color:var(--wn);border-color:#5a4318}.kl-chip.w{color:var(--bl);border-color:#27406a}.kl-chip.a{color:var(--ac);border-color:#1d5a50}.kl-chip.s{color:var(--rd);border-color:#5a2424}
.kl-ck{width:26px;height:26px;border-radius:50%;border:2px solid var(--ln);background:transparent;flex:none;position:relative;cursor:pointer;margin-top:1px}
.kl-ck.on{background:var(--ac);border-color:var(--ac)}
.kl-ck.on::after{content:"";position:absolute;inset:5px 7px 8px 7px;border:solid #06201b;border-width:0 0 3px 3px;transform:rotate(-45deg) scale(.9)}
.kl-ring{position:absolute;width:26px;height:26px;border-radius:50%;border:3px solid var(--ac);pointer-events:none;animation:ring .75s ease-out forwards}
@keyframes ring{0%{transform:scale(.6);opacity:1}100%{transform:scale(3.2);opacity:0;border-width:1px}}
.kl-empty{padding:26px 14px;text-align:center;color:var(--mu);border:1px dashed var(--ln);border-radius:16px;font-size:13.5px}
.kl-nav{position:fixed;bottom:0;left:0;right:0;display:flex;justify-content:center;padding:8px 10px calc(8px + env(safe-area-inset-bottom));background:#0b1118ee;border-top:1px solid var(--ln);backdrop-filter:blur(8px);z-index:5}
.kl-nav.in{position:static;border:1px solid var(--ln);border-radius:16px;margin-bottom:12px;padding:6px}
.kl-nav>div{display:flex;width:100%;max-width:760px;gap:4px}
.kl-nb{flex:1;background:none;border:0;color:var(--mu);font:inherit;font-size:11px;padding:6px 2px;border-radius:12px;display:flex;flex-direction:column;align-items:center;gap:3px;cursor:pointer}
.kl-nb svg{width:22px;height:22px;stroke:currentColor;fill:none;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.kl-nb.on{color:var(--ac);background:#3ddbc01a}
.kl-tabs{display:flex;gap:8px;overflow-x:auto;padding-bottom:6px;margin:6px 0 10px}
.kl-tab{flex:none;background:var(--p);color:var(--mu);border:1px solid var(--ln);border-radius:99px;padding:6px 13px;font:inherit;font-size:12.5px;cursor:pointer}
.kl-tab.on{color:#06201b;background:var(--ac);border-color:var(--ac);font-weight:700}
.kl-bar{height:8px;background:#0e1620;border-radius:9px;overflow:hidden;margin:10px 0 6px}
.kl-bar i{display:block;height:100%;background:linear-gradient(90deg,var(--ac),#7be9d6);border-radius:9px}
.kl-pn{font-weight:700;font-size:15px}
.kl-kan{display:flex;gap:10px;overflow-x:auto;padding-bottom:10px;scroll-snap-type:x mandatory}
.kl-col{flex:0 0 78%;max-width:300px;scroll-snap-align:start;background:#0e1620;border:1px solid var(--ln);border-radius:16px;padding:10px}
.kl-col h3{font-size:13px;margin:2px 4px 8px;display:flex;justify-content:space-between}
.kl-col .kl-row{background:var(--p2)}
.kl-more{display:grid;gap:10px}
.kl-mb{display:flex;align-items:center;gap:12px;text-align:start;font:inherit;color:inherit;cursor:pointer;width:100%}
.kl-day{font-size:12px;color:var(--mu);margin:14px 4px 6px}
.kl-ev{display:flex;gap:10px;align-items:flex-start;font-size:13.5px;padding:8px 4px;border-bottom:1px solid #1b2837}
.kl-dot{width:9px;height:9px;border-radius:50%;margin-top:6px;flex:none}
.kl-lock{min-height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:24px;text-align:center}
.kl-lock img{width:84px;height:84px;border-radius:22px}
.kl-in{width:100%;max-width:320px;background:var(--p);border:1px solid var(--ln);border-radius:14px;color:var(--tx);font:inherit;font-size:16px;padding:13px 14px;text-align:center;direction:ltr;outline:none}
.kl-in:focus{border-color:var(--ac)}
.kl-btn{width:100%;max-width:320px;background:var(--ac);color:#06201b;border:0;border-radius:14px;font:inherit;font-weight:800;font-size:15px;padding:13px;cursor:pointer}
.kl-err{color:var(--rd);font-size:13px;min-height:20px}
.shake{animation:shake .4s}
@keyframes shake{20%,60%{transform:translateX(8px)}40%,80%{transform:translateX(-8px)}}
.kl-in2{animation:up .5s ease both;animation-delay:calc(var(--i,0)*45ms)}
@keyframes up{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}
.kl-wk img{width:100%;border-radius:16px;border:1px solid var(--ln);display:block}
.kl-small{font-size:12px;color:var(--mu)}
@media(prefers-reduced-motion:reduce){.kl-in2,.kl-ring,.shake{animation:none}}
`;

const ICONS = {
  ov: '<path d="M4 11l8-7 8 7v9a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z"/>',
  sm: '<path d="M12 3l2.2 5.3 5.8.5-4.4 3.8 1.4 5.6L12 15l-5 3.2 1.4-5.6L4 8.8l5.8-.5z"/>',
  pr: '<rect x="3" y="4" width="7" height="16" rx="2"/><rect x="14" y="4" width="7" height="9" rx="2"/>',
  fu: '<path d="M4 12a8 8 0 1 0 3-6.2M4 4v4h4"/><path d="M12 8v4l3 2"/>',
  mo: '<circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/>'
};

const b64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
async function decrypt(blob, pw) {
  const enc = new TextEncoder();
  const km = await crypto.subtle.importKey('raw', enc.encode(pw), 'PBKDF2', false, ['deriveKey']);
  const key = await crypto.subtle.deriveKey({ name: 'PBKDF2', salt: b64(blob.salt), iterations: blob.iter, hash: 'SHA-256' }, km, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
  const pt = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b64(blob.iv) }, key, b64(blob.ct));
  return JSON.parse(new TextDecoder().decode(pt));
}

const dayKey = (ts) => new Intl.DateTimeFormat('en-CA', { timeZone: TZ }).format(new Date(ts * 1000));
const fDay = (ts) => new Intl.DateTimeFormat('ar-u-nu-latn', { timeZone: TZ, weekday: 'long', day: 'numeric', month: 'long' }).format(new Date(ts * 1000));
const fShort = (ts) => new Intl.DateTimeFormat('ar-u-nu-latn', { timeZone: TZ, day: 'numeric', month: 'short' }).format(new Date(ts * 1000));
const fTime = (ts) => new Intl.DateTimeFormat('ar-u-nu-latn', { timeZone: TZ, hour: 'numeric', minute: '2-digit' }).format(new Date(ts * 1000));
const fFull = (ts) => fShort(ts) + ' ' + fTime(ts);
function ago(ts, now) {
  const d = Math.max(0, now - ts);
  if (d < 3600) return 'قبل ' + Math.max(1, Math.round(d / 60)) + ' د';
  if (d < DAY) return 'قبل ' + Math.round(d / 3600) + ' س';
  return 'قبل ' + Math.floor(d / DAY) + ' يوم';
}
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

// All numbers are derived here from the decrypted task list.
export function compute(tasks, now) {
  const wk = now - 7 * DAY;
  const t0 = Math.floor(now / DAY) * DAY; // coarse; today uses dayKey below
  const today = dayKey(now);
  const open = tasks.filter((t) => t.s === 'o');
  const done = tasks.filter((t) => t.s === 'd');
  const canc = tasks.filter((t) => t.s === 'x');
  const stale = open.filter((t) => now - t.u >= STALE_DAYS * DAY).sort((a, b) => a.u - b.u);
  const mine = open.filter((t) => t.w === 'u').sort((a, b) => b.u - a.u);
  const ext = open.filter((t) => t.w === 'w');
  const agent = open.filter((t) => t.w === 'a');
  const added7 = tasks.filter((t) => t.c >= wk);
  const closed7 = done.filter((t) => t.m >= wk);
  const addedToday = tasks.filter((t) => dayKey(t.c) === today);
  const closedToday = done.filter((t) => dayKey(t.m) === today);
  const oldOpen = open.filter((t) => t.c < wk);
  const pj = {};
  for (const k of Object.keys(PROJ)) pj[k] = { k, name: PROJ[k], tasks: [], open: 0, done: 0, x: 0, moved: 0, closed7: 0, added7: 0, last: 0 };
  for (const t of tasks) {
    const p = pj[t.p]; p.tasks.push(t);
    p[t.s === 'o' ? 'open' : t.s === 'd' ? 'done' : 'x']++;
    p.last = Math.max(p.last, t.u, t.m, t.c);
    if (t.c >= wk) { p.moved++; p.added7++; }
    if (t.s !== 'o' && t.m >= wk) { p.moved++; if (t.s === 'd') p.closed7++; }
    if (t.s === 'o' && t.u >= wk && t.n > 1) p.moved += 0;
  }
  const projects = Object.values(pj).filter((p) => p.tasks.length);
  const top = [...projects].sort((a, b) => b.closed7 - a.closed7 || b.moved - a.moved).filter((p) => p.moved > 0);
  const mover = [...projects].sort((a, b) => b.moved - a.moved)[0];
  return { now, wk, today, tasks, open, done, canc, stale, mine, ext, agent, added7, closed7, addedToday, closedToday, oldOpen, projects, top, mover };
}

export function mount(host, opts) {
  const root = host.attachShadow ? host.attachShadow({ mode: 'open' }) : host;
  const style = document.createElement('style'); style.textContent = CSS; root.appendChild(style);
  const app = document.createElement('div'); root.appendChild(app);
  const hosted = !!opts.hosted;
  const mask = /mask/.test(location.href);
  let state = { raw: null, gen: 0, fromCache: false, page: 'ov', view: 'cards', pf: 'all', open: {}, pw: '' };
  let ov = {};
  try { ov = JSON.parse(localStorage.getItem('kl_ov') || '{}'); } catch (e) { ov = {}; }
  const saveOv = () => { try { localStorage.setItem('kl_ov', JSON.stringify(ov)); } catch (e) {} };
  const effective = () => state.raw.map((t) => (ov[t.i] ? { ...t, s: 'd', m: ov[t.i], loc: 1 } : t));
  const logo = opts.icon || '6-icon-192.png';
  let fails = 0;

  function lock(msg) {
    app.innerHTML = `<div class="kl ${hosted ? 'kl-host' : ''}"><div class="kl-lock"><img src="${logo}" alt="KafiLog"><div class="kl-h1" style="font-size:26px">KafiLog</div><div class="kl-sub">أدخل كلمة السر لفتح لوحتك</div><input class="kl-in" id="pw" type="password" autocomplete="current-password" autofocus aria-label="كلمة السر"><button class="kl-btn" id="go">فتح</button><div class="kl-err" id="er">${msg || ''}</div></div></div>`;
    const inp = app.querySelector('#pw'), er = app.querySelector('#er'), go = app.querySelector('#go');
    const submit = async () => {
      go.disabled = true; er.textContent = '...';
      try {
        const data = await decrypt(state.blob, inp.value);
        state.raw = data.tasks; state.gen = data.gen; state.pw = '';
        render();
      } catch (e) {
        fails++;
        await new Promise((r) => setTimeout(r, Math.min(4000, 400 * fails)));
        inp.classList.add('shake'); setTimeout(() => inp.classList.remove('shake'), 450);
        er.textContent = 'كلمة السر غلط'; inp.value = ''; go.disabled = false; inp.focus();
      }
    };
    go.onclick = submit;
    inp.onkeydown = (e) => { if (e.key === 'Enter') submit(); };
  }

  function badge(now) {
    const age = now - state.gen;
    const old = state.fromCache || age > DAY;
    return `<span class="kl-badge ${old ? 'old' : ''}">${old ? 'بيانات قديمة · ' : 'لقطة · '}${fFull(state.gen)}</span>`;
  }
  function banner(now) {
    if (state.fromCache) return `<div class="kl-ban">⚠ لا يوجد اتصال. هذه نسخة محفوظة قديمة من بياناتك بتاريخ ${fFull(state.gen)}، وليست الحالة الحالية.</div>`;
    if (now - state.gen > DAY) return `<div class="kl-ban">⚠ البيانات عمرها أكثر من يوم (بتاريخ ${fFull(state.gen)}). قد لا تعكس الوضع الحالي.</div>`;
    return '';
  }
  const chips = (t, now, M) => {
    const c = [`<span class="kl-chip">${esc(PROJ[t.p])}</span>`];
    if (t.s === 'o') {
      c.push(`<span class="kl-chip ${t.w}">${OWN[t.w]}</span>`);
      if (now - t.u >= STALE_DAYS * DAY) c.push(`<span class="kl-chip s">راكدة ${Math.floor((now - t.u) / DAY)} يوم</span>`);
      else c.push(`<span class="kl-chip">آخر نشاط ${ago(t.u, now)}</span>`);
    } else c.push(`<span class="kl-chip ${t.s === 'd' ? 'a' : ''}">${ST[t.s]} ${ago(t.m, now)}${t.loc ? ' · محلي' : ''}</span>`);
    return c.join('');
  };
  const row = (t, now, i, canClose) => `<div class="kl-row kl-in2 ${t.s === 'd' ? 'done' : ''}" style="--i:${i}">${canClose && (t.s === 'o' || t.loc) ? `<button class="kl-ck ${t.s === 'd' ? 'on' : ''}" data-id="${t.i}" aria-label="قفل المهمة"></button>` : ''}<div style="min-width:0;flex:1"><div class="kl-tt">${esc(t.t)}</div><div class="kl-meta">${chips(t, now)}</div></div></div>`;
  const stat = (n, l, cls, note, i) => `<div class="kl-card kl-in2" style="--i:${i}"><div class="kl-num ${cls || ''}">${n}</div><div class="kl-lab">${l}</div>${note ? `<div class="kl-note">${note}</div>` : ''}</div>`;
  const list = (arr, now, empty, canClose = true, lim = 50) => arr.length ? arr.slice(0, lim).map((t, i) => row(t, now, i, canClose)).join('') : `<div class="kl-empty">${empty}</div>`;

  const pages = {
    ov(M, now) {
      const sh = M.projects.length;
      return `<div class="kl-h2">أنا فين النهاردة؟ <small>${fDay(now)}</small></div>
<div class="kl-grid c3">${stat(M.addedToday.length, 'أُضيفت اليوم', 'bl', '', 0)}${stat(M.closedToday.length, 'اتقفلت اليوم', 'ac', '', 1)}${stat(M.open.length, 'مفتوحة الآن', '', 'شامل شغل قديم', 2)}</div>
<div class="kl-h2">الأرقام</div>
<div class="kl-grid c3">${stat(sh, 'مشاريع', '', '', 3)}${stat(M.tasks.length, 'كل المهام', '', 'منذ أول مهمة مسجلة', 4)}${stat(M.done.length, 'منجزة', 'ac', '', 5)}${stat(M.canc.length, 'ملغاة', '', '', 6)}${stat(M.mine.length, 'مستني رد مني', 'wn', '', 7)}${stat(M.stale.length, 'راكدة ' + STALE_DAYS + '+ أيام', M.stale.length ? 'rd' : '', 'لا توجد مواعيد استحقاق مسجلة، فالتأخر = ركود', 8)}</div>
<div class="kl-h2">مستني رد مني <small>${M.mine.length}</small></div>${list(M.mine, now, 'ما في شيء مستني ردك.', true, 4)}
<div class="kl-h2">راكد <small>${M.stale.length}</small></div>${list(M.stale, now, 'ما في مهام راكدة.', true, 3)}`;
    },
    sm(M, now) {
      const sec = (t, a, e) => `<div class="kl-h2">${t} <small>${a.length}</small></div>${list(a, now, e)}`;
      return sec('يحتاج قرارك الآن', M.mine, 'لا شيء ينتظرك.') + sec('راكدة', M.stale.filter((t) => t.w !== 'u'), 'لا شيء راكد.') + sec('مستنية طرف خارجي', M.ext, 'لا شيء.') + sec('عند المساعد', M.agent, 'لا شيء.') + `<div class="kl-small" style="margin-top:10px">الترتيب: الأحدث نشاطًا أولًا لما ينتظر قرارك. القفل هنا محلي على هذا الجهاز ولا يغيّر قائمة مهامك الأصلية.</div>`;
    },
    fg(M, now) {
      return `<div class="kl-h2">حاجات ممكن أنساها <small>${M.stale.length}</small></div><div class="kl-small" style="margin:-2px 2px 10px">مهام مفتوحة لم يتحرك فيها شيء منذ ${STALE_DAYS} أيام أو أكثر، الأقدم أولاً.</div>${list(M.stale, now, 'كل المهام المفتوحة فيها نشاط حديث.')}`;
    },
    pr(M, now) {
      const f = state.pf; const ps = M.projects;
      const tabs = `<div class="kl-tabs"><button class="kl-tab ${state.view === 'cards' ? 'on' : ''}" data-view="cards">كروت</button><button class="kl-tab ${state.view === 'kan' ? 'on' : ''}" data-view="kan">كانبان</button></div>`;
      if (state.view === 'cards') {
        return tabs + ps.map((p, i) => {
          const live = p.open + p.done; const pc = live ? Math.round((p.done / live) * 100) : 0;
          const o = state.open[p.k];
          return `<div class="kl-card kl-in2" style="--i:${i};margin-bottom:10px"><div style="display:flex;justify-content:space-between;align-items:center"><div class="kl-pn">${esc(p.name)}</div><div class="kl-num ${p.open ? 'wn' : 'ac'}" style="font-size:22px">${p.open}<span class="kl-lab" style="font-size:11px"> مفتوحة</span></div></div><div class="kl-bar"><i style="width:${pc}%"></i></div><div class="kl-small">${p.done} منجزة من ${live} (${pc}%) · ${p.x} ملغاة · آخر حركة ${ago(p.last, now)}</div><button class="kl-tab" data-tog="${p.k}" style="margin-top:10px">${o ? 'إخفاء المهام' : 'عرض المهام (' + p.tasks.length + ')'}</button>${o ? `<div style="margin-top:10px">${p.tasks.slice().sort((a, b) => (a.s === 'o' ? 0 : 1) - (b.s === 'o' ? 0 : 1) || b.u - a.u).map((t, j) => row(t, now, j, true)).join('')}</div>` : ''}</div>`;
        }).join('');
      }
      const ft = `<div class="kl-tabs"><button class="kl-tab ${f === 'all' ? 'on' : ''}" data-pf="all">الكل</button>${ps.map((p) => `<button class="kl-tab ${f === p.k ? 'on' : ''}" data-pf="${p.k}">${esc(p.name)}</button>`).join('')}</div>`;
      const sel = M.tasks.filter((t) => f === 'all' || t.p === f);
      const cols = [
        ['عند المساعد', sel.filter((t) => t.s === 'o' && t.w === 'a')],
        ['مستني قراري', sel.filter((t) => t.s === 'o' && t.w === 'u')],
        ['مستني الغير', sel.filter((t) => t.s === 'o' && t.w === 'w')],
        ['منجزة آخر 7 أيام', sel.filter((t) => t.s === 'd' && t.m >= M.wk)]
      ];
      const older = sel.filter((t) => t.s === 'd' && t.m < M.wk).length;
      return tabs + ft + `<div class="kl-kan">${cols.map(([n, a]) => `<div class="kl-col"><h3><span>${n}</span><span class="kl-small">${a.length}</span></h3>${a.length ? a.map((t, j) => row(t, now, j, true)).join('') : '<div class="kl-empty" style="padding:14px">فاضي</div>'}${n.startsWith('منجزة') ? `<div class="kl-small" style="margin:6px 4px">+ ${older} منجزة أقدم من 7 أيام</div>` : ''}</div>`).join('')}</div>`;
    },
    fu(M, now) {
      const arr = M.open.filter((t) => t.w !== 'a').sort((a, b) => a.u - b.u);
      return `<div class="kl-h2">المتابعات <small>${arr.length}</small></div><div class="kl-small" style="margin:-2px 2px 10px">مهام مفتوحة بانتظار ردك أو رد طرف خارجي. الأقدم نشاطاً أولاً.</div>${list(arr, now, 'لا توجد متابعات مفتوحة.')}`;
    },
    id(M, now) {
      return `<div class="kl-h2">الأفكار</div><div class="kl-empty">لا توجد أفكار مسجلة في بياناتك. ما اخترعت لك شيء.<br>أي فكرة تسجلها كمهمة بوسم "فكرة" بتظهر هنا لما نربط المصدر.</div>`;
    },
    lg(M, now) {
      const ev = [];
      for (const t of M.tasks) { ev.push({ ts: t.c, k: 'new', t }); if (t.s !== 'o') ev.push({ ts: t.m, k: t.s, t }); else if (t.u > t.c + 60) ev.push({ ts: t.u, k: 'upd', t }); }
      ev.sort((a, b) => b.ts - a.ts);
      const col = { new: 'var(--bl)', d: 'var(--ac)', x: 'var(--mu)', upd: 'var(--wn)' };
      const lab = { new: 'أُضيفت', d: 'اتقفلت', x: 'أُلغيت', upd: 'تحديث' };
      let h = '<div class="kl-h2">سجل النشاط <small>' + Math.min(ev.length, 70) + ' من ' + ev.length + '</small></div>', last = '';
      for (const e of ev.slice(0, 70)) {
        const d = dayKey(e.ts); if (d !== last) { h += `<div class="kl-day">${fDay(e.ts)}</div>`; last = d; }
        h += `<div class="kl-ev"><span class="kl-dot" style="background:${col[e.k]}"></span><div style="min-width:0"><span class="kl-small">${fTime(e.ts)} · ${lab[e.k]}</span><div class="kl-tt">${esc(e.t.t)}</div></div></div>`;
      }
      return h;
    },
    wk(M, now) {
      const bars = M.top.slice(0, 3);
      return `<div class="kl-h2">الأسبوع <small>${fShort(M.wk)} → ${fShort(now)}</small></div>
<div class="kl-grid c3">${stat(M.added7.length, 'مهام أُضيفت', 'bl', 'آخر 7 أيام', 0)}${stat(M.closed7.length, 'مهام اتقفلت', 'ac', 'آخر 7 أيام', 1)}${stat(M.open.length, 'مفتوحة الآن', 'wn', 'تشمل ' + M.oldOpen.length + ' من شغل أقدم من أسبوع', 2)}</div>
<div class="kl-h2">أعلى المشاريع</div>${bars.length ? bars.map((p) => `<div class="kl-row"><div style="flex:1"><div class="kl-pn">${esc(p.name)}</div><div class="kl-small">${p.closed7} اتقفلت · ${p.added7} أُضيفت</div></div></div>`).join('') : '<div class="kl-empty">لا حركة هذا الأسبوع.</div>'}
<div class="kl-h2">المشروع الأكثر حركة</div><div class="kl-card">${M.mover ? `<div class="kl-pn">${esc(M.mover.name)}</div><div class="kl-small">${M.mover.moved} حركة (إضافة أو إقفال أو إلغاء)</div>` : 'لا حركة.'}</div>
<div class="kl-h2">كارت الأسبوع <small>1080×1350</small></div><div class="kl-wk"><img id="card" alt="كارت الأسبوع" ></div><div class="kl-small" style="margin-top:8px">بدون نصوص مهام، أرقام وأسماء مشاريع عامة فقط. اضغط مطوّلاً على الصورة لحفظها.</div>`;
    },
    mo(M, now) {
      const b = (k, t, d) => `<button class="kl-card kl-mb kl-in2" data-go="${k}"><div><div class="kl-pn">${t}</div><div class="kl-small">${d}</div></div></button>`;
      return `<div class="kl-h2">المزيد</div><div class="kl-more">${b('fg', 'حاجات ممكن أنساها', M.stale.length + ' مهمة راكدة')}${b('id', 'الأفكار', 'لا توجد أفكار مسجلة')}${b('lg', 'سجل النشاط', 'كل إضافة وإقفال وتحديث')}${b('wk', 'الأسبوع', 'آخر 7 أيام + كارت للمشاركة')}</div>`;
    }
  };
  const NAV = [['ov', 'نظرة'], ['sm', 'المهام'], ['pr', 'المشاريع'], ['fu', 'المتابعات'], ['mo', 'المزيد']];
  const navOn = (p) => (['fg', 'id', 'lg', 'wk'].includes(p) ? 'mo' : p);

  function drawCard(M) {
    const c = document.createElement('canvas'); c.width = 1080; c.height = 1350;
    const x = c.getContext('2d'); x.direction = 'rtl'; x.textAlign = 'right';
    const F = 'system-ui,"Noto Kufi Arabic",Tahoma,sans-serif';
    const g = x.createLinearGradient(0, 0, 1080, 1350); g.addColorStop(0, '#0b1118'); g.addColorStop(1, '#14283a');
    x.fillStyle = g; x.fillRect(0, 0, 1080, 1350);
    x.strokeStyle = '#3ddbc033'; x.lineWidth = 3; x.beginPath(); x.arc(980, 120, 150, 0, 7); x.stroke(); x.beginPath(); x.arc(980, 120, 100, 0, 7); x.stroke();
    const T = (s, px, py, size, col, w = 700, al = 'right') => { x.font = `${w} ${size}px ${F}`; x.fillStyle = col; x.textAlign = al; x.fillText(s, px, py); };
    T('KafiLog', 1000, 130, 64, '#e9eef5', 800);
    T('أسبوعي: ' + fShort(M.wk) + ' إلى ' + fShort(M.now), 1000, 195, 34, '#8a9bb0', 500);
    const tile = (n, lab, sub, px, py, w, col) => {
      x.fillStyle = '#1a2634'; x.strokeStyle = '#243346'; x.lineWidth = 2; x.beginPath(); x.roundRect(px, py, w, 300, 28); x.fill(); x.stroke();
      T(String(n), px + w / 2, py + 150, 120, col, 800, 'center'); T(lab, px + w / 2, py + 215, 38, '#e9eef5', 700, 'center'); if (sub) T(sub, px + w / 2, py + 260, 26, '#8a9bb0', 500, 'center');
    };
    tile(M.added7.length, 'مهام أُضيفت', 'آخر 7 أيام', 700, 260, 300, '#6aa8ff');
    tile(M.closed7.length, 'مهام اتقفلت', 'آخر 7 أيام', 380, 260, 300, '#3ddbc0');
    tile(M.open.length, 'مفتوحة الآن', 'تشمل ' + M.oldOpen.length + ' شغل أقدم', 60, 260, 300, '#ffb454');
    T('أعلى المشاريع (مهام اتقفلت)', 1000, 665, 40, '#e9eef5', 800);
    const tp = M.top.slice(0, 3); const mx = Math.max(1, ...tp.map((p) => p.closed7));
    tp.forEach((p, i) => {
      const y = 710 + i * 95; T(p.name, 1000, y + 40, 34, '#e9eef5', 600);
      x.fillStyle = '#0e1620'; x.beginPath(); x.roundRect(120, y + 55, 860, 18, 9); x.fill();
      x.fillStyle = '#3ddbc0'; x.beginPath(); x.roundRect(120 + 860 * (1 - p.closed7 / mx), y + 55, 860 * (p.closed7 / mx), 18, 9); x.fill();
      T(String(p.closed7), 100, y + 40, 34, '#3ddbc0', 800, 'right');
    });
    T('المشروع الأكثر حركة', 1000, 1050, 40, '#e9eef5', 800);
    x.fillStyle = '#1a2634'; x.beginPath(); x.roundRect(60, 1085, 940, 150, 28); x.fill();
    if (M.mover) { T(M.mover.name, 1000, 1160, 52, '#3ddbc0', 800); T(M.mover.moved + ' حركة (إضافة أو إقفال أو إلغاء)', 1000, 1210, 28, '#8a9bb0', 500); }
    T('كل الأرقام محسوبة من بيانات KafiLog. المفتوحة تشمل شغلاً قديماً.', 540, 1300, 26, '#8a9bb0', 500, 'center');
    return c.toDataURL('image/png');
  }

  function render() {
    const M = compute(effective(), Math.floor(Date.now() / 1000)); const now = M.now;
    const p = state.page;
    const nav = `<nav class="kl-nav ${hosted ? 'in' : ''}"><div>${NAV.map(([k, l]) => `<button class="kl-nb ${navOn(p) === k ? 'on' : ''}" data-p="${k}"><svg viewBox="0 0 24 24">${ICONS[k]}</svg>${l}</button>`).join('')}</div></nav>`;
    app.innerHTML = `<div class="kl ${hosted ? 'kl-host' : ''} ${mask ? 'mask' : ''}"><div class="kl-top"><img class="kl-logo" src="${logo}" alt=""><div><div class="kl-h1">KafiLog</div><div class="kl-sub">لوحة شغلي في شاشة واحدة</div></div>${badge(now)}</div>${hosted ? nav : ''}${banner(now)}<main>${pages[p](M, now)}</main>${hosted ? '' : nav}</div>`;
    const $ = (s) => app.querySelectorAll(s);
    $('[data-p]').forEach((b) => (b.onclick = () => go(b.dataset.p)));
    $('[data-go]').forEach((b) => (b.onclick = () => go(b.dataset.go)));
    $('[data-view]').forEach((b) => (b.onclick = () => { state.view = b.dataset.view; render(); }));
    $('[data-pf]').forEach((b) => (b.onclick = () => { state.pf = b.dataset.pf; render(); }));
    $('[data-tog]').forEach((b) => (b.onclick = () => { state.open[b.dataset.tog] = !state.open[b.dataset.tog]; render(); }));
    $('.kl-ck').forEach((b) => (b.onclick = () => {
      const id = b.dataset.id;
      if (ov[id]) { delete ov[id]; saveOv(); render(); return; }
      ov[id] = Math.floor(Date.now() / 1000); saveOv();
      const r = document.createElement('span'); r.className = 'kl-ring'; b.appendChild(r); b.classList.add('on');
      setTimeout(render, 650);
    }));
    if (p === 'wk') { const im = app.querySelector('#card'); if (im) im.src = drawCard(M); }
  }
  function go(p) { state.page = p; try { history.replaceState(null, '', '#/' + p + (mask ? '?mask' : '')); } catch (e) {} render(); window.scrollTo && window.scrollTo(0, 0); }

  const h = (location.hash.match(/#\/(\w+)/) || [])[1]; if (h && pages[h]) state.page = h;
  window.__kl = { go: (p) => go(p), M: () => compute(effective(), Math.floor(Date.now() / 1000)), state };
  (async () => {
    try {
      if (opts.blob) state.blob = opts.blob;
      else {
        const r = await fetch(opts.url, { cache: 'no-store' });
        if (!r.ok) throw new Error('http ' + r.status);
        state.fromCache = r.headers.get('x-kl-cache') === '1';
        state.blob = await r.json();
      }
      lock('');
    } catch (e) {
      app.innerHTML = `<div class="kl"><div class="kl-lock"><div class="kl-h1">KafiLog</div><div class="kl-ban">تعذر تحميل البيانات ولا توجد نسخة محفوظة. اتصل بالإنترنت وأعد المحاولة.</div></div></div>`;
    }
  })();
}
