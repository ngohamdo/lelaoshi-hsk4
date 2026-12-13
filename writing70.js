/* Mục "Luyện viết câu 70" – giao diện. Nội dung nằm ở writing70-data.js.
   Địa chỉ: #viet-cau-70  →  #viet-cau-70/dang-1  →  #viet-cau-70/dang-1/cum-tu */
(() => {
  const ROOT = 'viet-cau-70';
  const SECTIONS = [
    ['cach-lam','Cách làm','解题思路'],
    ['khung','Khung viết','写作模板'],
    ['mo-ket','Mở bài & kết bài vạn năng','万能开头和结尾'],
    ['mau-cau','Mẫu câu & từ vựng thường dùng','句型和词语']
  ];
  const ALIAS = { 'cum-tu':'mau-cau' }; /* địa chỉ cũ */
  const ROLE = { mo:'Mở bài', than:'Thân bài', ket:'Kết bài' };
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const SPK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H2v6h4l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/></svg>';
  const say = t => `<button class="icon-btn w70-say" data-say="${esc(t)}" aria-label="Nghe" title="Nghe">${SPK}</button>`;
  const types = () => window.W70_TYPES || [];
  const IMG_V = '20261130';
  const avatar = (t, cls) => `<img class="${cls}" src="images/w70-${t.id.split('-')[1]}.webp?v=${IMG_V}" alt="" loading="lazy" onerror="this.remove()">`;

  /* ---------- styles ---------- */
  const css = `
  .w70-hero{background:linear-gradient(135deg,#514FC5,#7B72E7);color:#fff;border-radius:24px;padding:clamp(22px,4.5vw,44px);margin-bottom:18px;box-shadow:0 20px 46px rgba(80,75,190,.22)}
  .w70-hero h1{color:#fff;margin:6px 0 10px}.w70-hero .lede{color:rgba(255,255,255,.86);margin:0 0 14px}
  .w70-hero .eyebrow{color:rgba(255,255,255,.75)}.w70-hero .chip{background:rgba(255,255,255,.18);color:#fff}
  .w70-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(340px,1fr));gap:14px}
  .w70-card{position:relative;border:0;border-radius:20px;background:var(--surface);color:var(--ink);padding:22px;text-align:left;display:flex;flex-direction:column;gap:6px;align-items:flex-start;box-shadow:0 1px 0 rgba(31,31,47,.06);overflow:hidden;transition:transform .18s,box-shadow .18s;min-height:190px}
  .w70-card:hover{transform:translateY(-2px);box-shadow:0 14px 30px rgba(38,36,65,.10)}
  .w70-card .num{font-size:13px;font-weight:700;letter-spacing:.08em;color:var(--ink-2)}
  .w70-card .bg{position:absolute;right:16px;top:8px;font-family:var(--hz);font-size:64px;font-weight:700;color:var(--accent);opacity:.1;pointer-events:none}
  .w70-card strong{font-size:18px;line-height:1.3}.w70-card .signs{font-family:var(--hz);color:var(--ink-2);font-size:14px}
  .w70-card .go{margin-top:auto;color:var(--accent);font-weight:650}
  .w70-steps{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:10px}
  .w70-step{background:var(--surface);border-radius:16px;padding:16px;box-shadow:0 1px 0 rgba(31,31,47,.06)}
  .w70-step b{display:block;color:var(--accent);margin-bottom:4px}
  .w70-ladder{display:flex;flex-wrap:wrap;gap:6px;align-items:center}
  .w70-ladder span{background:var(--accent-soft);color:var(--ink);border-radius:999px;padding:5px 12px;font-size:13px;font-weight:600}
  .w70-ladder i{color:var(--ink-2);font-style:normal}
  .w70-sec-nav{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;padding:2px 0 12px;position:sticky;top:0;z-index:5;background:var(--bg)}
  .w70-sec-nav::-webkit-scrollbar{display:none}
  .w70-sec-nav button{border:0;border-radius:999px;padding:8px 13px;background:var(--surface);color:var(--ink-2);white-space:nowrap;font-weight:600;font-size:13px;box-shadow:0 1px 0 rgba(31,31,47,.06)}
  .w70-sec-nav button .n{opacity:.6;margin-right:4px}
  .w70-sec-nav button[aria-current="page"]{background:var(--ink);color:var(--bg)}
  .w70-panel{background:var(--surface);border-radius:20px;padding:clamp(16px,3vw,26px);box-shadow:0 1px 0 rgba(31,31,47,.06);display:grid;gap:16px}
  .w70-panel h2{margin:0}.w70-panel h2 .hz{color:var(--accent);margin-right:8px}
  .w70-tbl{overflow-x:auto;border:1px solid var(--line);border-radius:14px}
  .w70-tbl table{width:100%;border-collapse:collapse}.w70-tbl th,.w70-tbl td{padding:9px 12px;border-bottom:1px solid var(--line);text-align:left;vertical-align:top}
  .w70-tbl tr:last-child td{border-bottom:0}.w70-tbl .hz{font-size:18px}
  .w70-pat{border-left:4px solid var(--accent);background:var(--surface-2);border-radius:12px;padding:12px 14px;display:grid;gap:4px}
  .w70-pat .p{font-family:var(--hz);font-size:18px;font-weight:700;color:var(--accent)}
  .w70-pat .ex{font-family:var(--hz);font-size:16px;display:flex;gap:6px;align-items:center}
  .w70-role{display:inline-block;font-size:12px;font-weight:700;border-radius:6px;padding:2px 8px;margin-right:8px;vertical-align:2px}
  .w70-role.mo{background:#DDEBFF;color:#1E4E9A}.w70-role.than{background:var(--accent-soft);color:var(--accent)}.w70-role.ket{background:var(--warn-soft);color:var(--warn)}
  .w70-tpl{display:grid;gap:8px}.w70-tpl div{background:var(--surface-2);border-radius:12px;padding:12px 14px;font-family:var(--hz);font-size:17px;line-height:1.8}
  .w70-tip{background:var(--warn-soft);border-radius:14px;padding:13px 16px}
  .w70-essay{font-family:var(--hz);font-size:18px;line-height:2}
  .w70-essay .s{border-radius:6px;padding:2px 3px;cursor:pointer}.w70-essay .s.mo{background:rgba(30,78,154,.10)}.w70-essay .s.than{background:rgba(13,117,99,.10)}.w70-essay .s.ket{background:rgba(169,111,23,.13)}
  .w70-essay .s.on{outline:2px solid var(--accent)}
  .w70-note{list-style:none;margin:0;padding:0;display:grid;gap:8px}
  .w70-note li{display:grid;grid-template-columns:auto 1fr;gap:10px;align-items:start;background:var(--surface-2);border-radius:12px;padding:10px 12px}
  .w70-note li.on{outline:2px solid var(--accent)}
  .w70-note .zh{font-family:var(--hz);font-size:16px}
  .w70-vi{color:var(--ink-2);background:var(--surface-2);border-radius:12px;padding:12px 14px}
  .w70-box{background:var(--surface-2);border-radius:16px;padding:16px;display:grid;gap:10px}
  .w70-box .base{font-family:var(--hz);font-size:20px;font-weight:700}
  .w70-box ol{margin:0;padding-left:20px;display:grid;gap:8px}
  .w70-box ol li .hz{font-size:16px}
  .w70-ta{width:100%;min-height:110px;border:1px solid var(--line);border-radius:12px;padding:12px;background:var(--surface);color:var(--ink);font-family:var(--hz);font-size:17px;line-height:1.8;resize:vertical}
  .w70-ta.big{min-height:230px}
  .w70-count{display:flex;align-items:center;gap:10px;font-size:13px;color:var(--ink-2)}
  .w70-count .bar{flex:1;height:8px;border-radius:99px;background:var(--surface-2);overflow:hidden}.w70-count .bar i{display:block;height:100%;background:var(--warn);border-radius:99px;transition:width .2s}
  .w70-count.ok .bar i{background:var(--good)}.w70-count.ok b{color:var(--good)}
  .w70-hidden{display:none!important}
  .w70-ans{border-left:4px solid var(--good);background:var(--good-soft);border-radius:12px;padding:12px 14px;font-family:var(--hz);font-size:17px;line-height:1.8}
  .w70-err{display:grid;gap:6px;background:var(--surface-2);border-radius:14px;padding:14px}
  .w70-err .w{font-family:var(--hz);font-size:17px;color:var(--bad);text-decoration:line-through;text-decoration-thickness:1px}
  .w70-err .r{font-family:var(--hz);font-size:17px;color:var(--good);font-weight:700}
  .w70-topics{display:flex;flex-wrap:wrap;gap:8px}
  .w70-topics button{border:1px solid var(--line);background:var(--surface);border-radius:12px;padding:7px 11px;text-align:left;display:grid;gap:1px}
  .w70-topics button .hz{font-size:15px}.w70-topics button small{color:var(--ink-2);font-size:12px}
  .w70-topics button[aria-pressed="true"]{border-color:var(--accent);background:var(--accent-soft)}
  .w70-topics button.has::after{content:"✎ đã có bài";font-size:11px;color:var(--good);font-weight:600}
  .w70-check{display:grid;gap:6px}.w70-check label{display:flex;gap:8px;align-items:flex-start}
  .w70-used{display:flex;flex-wrap:wrap;gap:6px}.w70-used span{font-family:var(--hz);font-size:14px;border-radius:8px;padding:2px 8px;background:var(--surface-2);color:var(--ink-2)}
  .w70-used span.y{background:var(--good-soft);color:var(--good);font-weight:700}
  .w70-pager{display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap}
  .w70-ref h3{font-family:var(--hz);font-size:19px;margin:0}
  .w70-signs{display:flex;flex-wrap:wrap;gap:12px}
  .w70-sign{font-family:var(--hz);font-size:clamp(24px,3.4vw,34px);font-weight:700;color:var(--accent);background:var(--accent-soft);border:2px solid var(--accent);border-radius:14px;padding:10px 20px;line-height:1.2}
  .w70-block{display:grid;gap:12px}.w70-block>h3{margin:0;display:flex;align-items:center;gap:10px}
  .w70-block>h3 .no{display:inline-grid;place-items:center;width:28px;height:28px;border-radius:50%;background:var(--ink);color:var(--bg);font-size:14px}
  .w70-top{list-style:none;margin:0;padding:0;display:grid;gap:8px}
  .w70-top li{display:grid;grid-template-columns:auto 1fr;gap:12px;align-items:start;background:var(--surface-2);border-radius:12px;padding:12px 14px}
  .w70-top .k{font-weight:700;color:var(--accent);font-size:18px}
  .w70-top .zh{font-family:var(--hz);font-size:19px;font-weight:700}
  .w70-col{display:grid;gap:4px;background:var(--surface-2);border-radius:12px;padding:12px 14px}
  .w70-col .c{display:flex;flex-wrap:wrap;align-items:baseline;gap:8px}.w70-col .c b{font-family:var(--hz);font-size:19px;color:var(--accent)}
  .w70-col .ex{font-family:var(--hz);font-size:16px;display:flex;gap:6px;align-items:center}
  .w70-use{background:var(--warn-soft);border-radius:8px;padding:6px 10px;font-size:14px;justify-self:start}
  .w70-card{padding-right:158px}
  .w70-av{position:absolute;right:16px;top:50%;transform:translateY(-50%);width:128px;height:128px;border-radius:20px;background:#EDEAFA;object-fit:cover;transition:transform .18s}
  .w70-card:hover .w70-av{transform:translateY(-50%) scale(1.05)}
  .w70-hero-type{display:flex;align-items:center;justify-content:space-between;gap:16px}
  .w70-hero-av{width:clamp(88px,12vw,132px);height:clamp(88px,12vw,132px);border-radius:22px;background:#EDEAFA;object-fit:cover;flex:none;box-shadow:0 8px 24px rgba(30,20,90,.25)}
  @media(max-width:620px){.w70-card{padding-right:120px}.w70-av{width:92px;height:92px;right:12px}}
  .w70-ok{border-left:4px solid var(--good)}.w70-ok .p{color:var(--good)}
  .w70-apply{font-size:13px;color:var(--ink-2)}.w70-apply .hz{font-size:15px;color:var(--ink)}
  .w70-src{display:inline-block;font-size:12px;font-weight:700;border-radius:6px;padding:2px 8px;text-decoration:none;background:var(--surface);border:1px solid var(--line);color:var(--ink-2)}
  .w70-src.cti{background:var(--good-soft);color:var(--good);border-color:transparent}
  .w70-words{display:flex;flex-wrap:wrap;gap:8px;margin-top:4px}
  .w70-words>span{background:var(--surface);border-radius:10px;padding:5px 10px}
  .w70-words .hz{font-size:18px;font-weight:700;color:var(--accent)}.w70-words small{color:var(--ink-2)}.w70-words em{font-style:normal;font-size:13px}
  .w70-fr{border-left:4px solid var(--line);background:var(--surface-2);border-radius:12px;padding:12px 14px;display:grid;gap:6px}
  .w70-fr.mo{border-color:#1E4E9A}.w70-fr.than{border-color:var(--accent)}.w70-fr.ket{border-color:var(--warn)}
  .w70-fr .h{display:flex;align-items:center;gap:6px}
  .w70-mau{font-size:17px;font-weight:700;color:var(--accent)}
  .w70-frs{margin:0;padding-left:20px;display:grid;gap:4px}
  .w70-sp{display:grid;gap:4px;border-radius:12px;padding:10px 12px}
  .w70-sp.mo{background:rgba(30,78,154,.07)}.w70-sp.than{background:rgba(13,117,99,.07)}.w70-sp.ket{background:rgba(169,111,23,.09)}
  .w70-top .w70-ans{margin-top:8px}
  @media(max-width:980px){.w70-sec-nav{position:static}}
  @media(max-width:620px){.w70-essay{font-size:17px}.w70-card{min-height:160px}}
  `;
  if (!document.getElementById('w70-css')) { const st = document.createElement('style'); st.id = 'w70-css'; st.textContent = css; document.head.appendChild(st); }

  /* ---------- trang chủ: 6 dạng ---------- */
  function home(v) {
    const g = window.W70_GENERAL || { steps:[], ladder:[], connectors:'' };
    v.innerHTML = `
      <div class="w70-hero">
        <div class="eyebrow">HSK4 3.0 · 书写 · 第70题</div>
        <h1>Luyện viết câu 70</h1>
        <p class="lede"><span class="hz">根据给定的话题，写一篇不少于80字的短文。</span> Viết một đoạn văn ít nhất 80 chữ Hán theo chủ đề cho sẵn. Chọn một trong 6 dạng đề bên dưới để học cách làm.</p>
        <div class="row" style="gap:8px"><span class="chip">≥ 80 chữ</span><span class="chip">Nên viết 100–120 chữ</span><span class="chip">6 dạng đề</span></div>
      </div>
      <h2>Chọn dạng đề</h2>
      <div class="w70-grid">${types().map((t, i) => `
        <button class="w70-card" data-go="${ROOT}/${t.id}">
          ${avatar(t, 'w70-av')}
          <span class="num">DẠNG ${i + 1}</span>
          <span class="hz" style="font-size:20px;color:var(--accent)">${esc(t.hz)}</span>
          <strong>${esc(t.name)}</strong>
          <span class="signs">${t.signs.map(esc).join(' · ')}</span>
          <span class="go">Vào học →</span>
        </button>`).join('')}</div>
      <h2 style="margin-top:28px">Cách làm chung cho mọi dạng</h2>
      <div class="w70-steps">${g.steps.map(s => `<div class="w70-step"><b class="hz">${esc(s[0])}</b><strong>${esc(s[1])}</strong><div class="small muted" style="margin-top:4px">${esc(s[2])}</div></div>`).join('')}</div>
      <h3 style="margin-top:20px">Lộ trình luyện: đi từng bậc, không viết cả đoạn ngay</h3>
      <div class="w70-ladder">${g.ladder.map((x, i) => `${i ? '<i>→</i>' : ''}<span>${esc(x)}</span>`).join('')}</div>
      <div class="w70-tip" style="margin-top:16px"><b>Từ nối dùng được cho mọi dạng:</b> <span class="hz">${esc(g.connectors)}</span></div>`;
  }

  /* ---------- trang của một dạng ---------- */
  function typePage(v, t, secId) {
    const idx = types().indexOf(t);
    const sec = SECTIONS.find(s => s[0] === (ALIAS[secId] || secId)) || SECTIONS[0];
    const si = SECTIONS.indexOf(sec);
    const prev = SECTIONS[si - 1], next = SECTIONS[si + 1];
    v.innerHTML = `
      <button class="btn ghost" data-go="${ROOT}" style="margin-bottom:12px">← 6 dạng đề</button>
      <div class="w70-hero w70-hero-type" style="padding:clamp(18px,3.5vw,32px)">
        <div><div class="eyebrow">Dạng ${idx + 1} · Luyện viết câu 70</div>
        <h1 style="font-size:clamp(28px,4vw,46px);margin-bottom:0"><span class="hz">${esc(t.hz)}</span> – ${esc(t.name)}</h1></div>
        ${avatar(t, 'w70-hero-av')}
      </div>
      <nav class="w70-sec-nav" aria-label="Các phần">${SECTIONS.map((s, i) =>
        `<button data-go="${ROOT}/${t.id}/${s[0]}" ${s === sec ? 'aria-current="page"' : ''}><span class="n">${i + 1}</span>${esc(s[1])}</button>`).join('')}</nav>
      <section class="w70-panel">
        <h2><span class="hz">${esc(sec[2])}</span>${esc(sec[1])}</h2>
        ${RENDER[sec[0]](t)}
      </section>
      <div class="w70-pager" style="margin-top:16px">
        ${prev ? `<button class="btn" data-go="${ROOT}/${t.id}/${prev[0]}">← ${esc(prev[1])}</button>` : '<span></span>'}
        ${next ? `<button class="btn pri" data-go="${ROOT}/${t.id}/${next[0]}">${esc(next[1])} →</button>` : `<button class="btn pri" data-go="${ROOT}">Chọn dạng khác →</button>`}
      </div>`;
    const nav = v.querySelector('.w70-sec-nav'), curBtn = nav.querySelector('[aria-current]');
    if (curBtn) nav.scrollLeft = curBtn.offsetLeft - nav.clientWidth / 2 + curBtn.clientWidth / 2;
  }

  const cnt = x => x.replace(/[，。：、！？；“”（）\s]/g, '').length;
  const pat = (p, mean, ex, cls = '') => `<div class="w70-pat ${cls}"><span class="p">${esc(p)}</span><span class="small muted">${esc(mean)}</span>
    ${ex ? `<span class="w70-apply">Ví dụ áp dụng: <span class="hz">${esc(ex)}</span></span>` : ''}</div>`;

  const framePart = (role, f) => `
      <div class="w70-fr ${role}">
        <div class="h"><span class="w70-role ${role}">${ROLE[role]}</span><span class="small muted">${esc(f.len)}</span></div>
        <div><b>Làm gì:</b> ${esc(f.what)}</div>
        ${f.mau ? `<div><b>Mẫu:</b>${f.mau.map(m => `<div class="hz w70-mau">${esc(m)}</div>`).join('')}</div>` : ''}
        ${f.steps ? `<ol class="w70-frs">${f.steps.map(x => `<li>${esc(x[0])}<div class="hz w70-mau">${esc(x[1])}</div></li>`).join('')}</ol>` : ''}
        <div><b>Ví dụ:</b> <span class="hz">${esc(f.vd)}</span></div>
      </div>`;

  const sampleBox = (sm, i) => {
    const all = sm.parts.map(x => x[2]).join('');
    return `
      <div class="w70-block"><h3><span class="no">${i + 1}</span>Bài mẫu: <span class="hz">${esc(sm.title)}</span></h3>
        ${sm.parts.map(x => `<div class="w70-sp ${x[0]}"><div><span class="w70-role ${x[0]}">${ROLE[x[0]]}</span><b>${esc(x[1])}</b></div><div class="w70-essay">${esc(x[2])}</div></div>`).join('')}
        <div class="w70-count-line small muted">Cả bài ≈ ${cnt(all)} chữ ${say(all)}</div>
      </div>`;
  };

  const RENDER = {
    'cach-lam': t => `
      <div class="w70-block">
        <h3><span class="no">1</span>Cách nhận biết đề</h3>
        <div class="w70-signs">${t.signs.map(s => `<span class="w70-sign">${esc(s)}</span>`).join('')}</div>
        <p class="muted" style="margin:0">Đề có một trong các từ khóa trên → thuộc dạng <b>${esc(t.name.toLowerCase())}</b>. ${esc(t.focus)}</p>
      </div>
      <div class="w70-block">
        <h3><span class="no">2</span>Các đề hay gặp (${t.exams.length} đề)</h3>
        <div><button class="btn" data-w70="toggle-top" aria-expanded="false">Mở rộng ▾</button></div>
        <ol class="w70-top w70-hidden">${t.exams.map((x, i) => `<li><span class="k">${i + 1}</span><div><div class="zh">${esc(x.zh)} ${say(x.zh)}</div>
          ${x.src ? `<div style="margin-top:4px"><a class="w70-src" href="${esc(x.src.url)}" target="_blank" rel="noopener">${esc(x.src.label)}</a></div>` : ''}
          <div style="margin-top:8px"><button class="btn ghost" data-w70="toggle-essay" aria-expanded="false">Xem bài mẫu ▾</button></div>
          <div class="w70-ans w70-hidden">${esc(x.essay)} ${say(x.essay)}<div class="small muted" style="font-family:inherit">≈ ${cnt(x.essay)} chữ${i < t.samples.length ? ' · phân tích từng phần ở mục Khung viết' : ''}</div></div>
          </div></li>`).join('')}</ol>
      </div>
      <div class="w70-block">
        <h3><span class="no">3</span>Các bước triển khai</h3>
        <div class="w70-steps">${t.steps.map((s, i) => `<div class="w70-step"><b>${i + 1}. ${esc(s[0])}</b><div>${esc(s[1])}</div></div>`).join('')}</div>
      </div>`,

    'mau-cau': t => `
      <div class="w70-block"><h3><span class="no">1</span>Mẫu câu bắt buộc nắm <span class="hz muted" style="font-weight:400">必备句型</span></h3>
      ${t.patterns.map(p => `<div class="w70-pat">
      <span class="p">${esc(p.p)}</span>
      ${p.use ? `<span class="w70-use"><b>Khi nào dùng:</b> ${esc(p.use)}</span>` : ''}
      <span class="ex">${esc(p.ex)} ${say(p.ex)}</span>
      <span class="small muted">${esc(p.vi)}</span></div>`).join('')}</div>
      <div class="w70-block"><h3><span class="no">2</span>Cụm từ thường dùng <span class="hz muted" style="font-weight:400">常用搭配</span></h3>
      ${t.colloc.map(c => `<div class="w70-col">
        <div class="c"><b>${esc(c[0])}</b><span class="small muted">${esc(c[1])}</span></div>
        <div class="ex">${esc(c[2])} ${say(c[2])}</div>
        <div class="small muted">${esc(c[3])}</div></div>`).join('')}</div>
      ${t.vocab ? `<div class="w70-block"><h3><span class="no">3</span>Từ vựng theo nhóm</h3>
      ${t.vocab.map(g => `<div class="w70-col"><b>${esc(g.g)}</b><div class="w70-words">${g.w.map(w => `<span><span class="hz">${esc(w[0])}</span> <small>${esc(w[1])}</small> <em>${esc(w[2])}</em></span>`).join('')}</div></div>`).join('')}</div>` : ''}`,

    'mo-ket': t => `
      <p class="muted" style="margin:0">Học thuộc 1 mở bài + 1 kết bài, khi thi chỉ cần thay phần …… cho hợp đề.</p>
      <div class="w70-block"><h3><span class="w70-role mo">Mở bài</span>Mở bài vạn năng</h3>${t.open.map(o => pat(o[0], o[1], o[2])).join('')}</div>
      <div class="w70-block"><h3><span class="w70-role ket">Kết bài</span>Kết bài vạn năng</h3>${t.close.map(o => pat(o[0], o[1], o[2], 'w70-ok')).join('')}</div>`,

    'khung': t => `
      <div class="w70-block"><h3>Khung chung</h3>
        ${framePart('mo', t.frame.mo)}${framePart('than', t.frame.than)}${framePart('ket', t.frame.ket)}
        ${t.frame.variant ? `<div class="w70-tip"><b>Biến thể:</b> ${esc(t.frame.variant)}</div>` : ''}
      </div>
      ${t.samples.map(sampleBox).join('')}`
  };

  document.addEventListener('click', e => {
    const eb = e.target.closest('[data-w70="toggle-essay"]');
    if (eb) {
      const box = eb.parentElement.nextElementSibling, open = box.classList.toggle('w70-hidden') === false;
      eb.setAttribute('aria-expanded', open);
      eb.textContent = open ? 'Ẩn bài mẫu ▴' : 'Xem bài mẫu ▾';
      return;
    }
    const b = e.target.closest('[data-w70="toggle-top"]');
    if (!b) return;
    const list = b.parentElement.nextElementSibling, open = list.classList.toggle('w70-hidden') === false;
    b.setAttribute('aria-expanded', open);
    b.textContent = open ? 'Thu gọn ▴' : 'Mở rộng ▾';
  });

  /* ---------- entry ---------- */
  window.renderWriting70 = (v, hash) => {
    const parts = String(hash || ROOT).split('/');
    const t = types().find(x => x.id === parts[1]);
    if (!t) return home(v);
    typePage(v, t, parts[2]);
  };
})();
