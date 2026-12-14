/* Mục "Mô tả ảnh HSKK" (看图说话) – giao diện. Nội dung ở hskk-pic-data.js.
   Địa chỉ: #mo-ta-anh  →  #mo-ta-anh/<số bài> */
(() => {
  const ROOT = 'mo-ta-anh';
  const IMG_V = '20261214b';
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const SPK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H2v6h4l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/></svg>';
  const say = (t, rate) => `<button class="icon-btn" data-say="${esc(t)}"${rate ? ` data-rate="${rate}"` : ''} aria-label="Nghe" title="Nghe">${SPK}</button>`;
  const sets = () => (window.HSKK_PIC_SETS || []).slice().sort((a, b) => a.bai - b.bai);
  const STEPS = [
    ['bj','背景','Bối cảnh','Khi nào? Ở đâu? Ai? Tranh không vẽ, phải tự thêm.','那天 / 去年…… / 上个星期五……'],
    ['qy','起因','Nguyên nhân','Tranh 1: chuyện gì xảy ra? Gặp vấn đề gì?','没想到 / 突然 / 谁知道……'],
    ['jg','经过','Diễn biến','Tranh 2: đã làm gì tiếp theo? Có ai giúp? Nói gì?','于是 / 后来 / 过了一会儿 / 第二天……'],
    ['jh','结果','Kết quả + bài học','Tranh 3: kết quả ra sao? Học được gì?','最后 / 从那以后 / 这件事让我明白……']
  ];

  const css = `
  .hp-hero{background:linear-gradient(135deg,#514FC5,#7B72E7);color:#fff;border-radius:24px;padding:clamp(22px,4.5vw,44px);margin-bottom:18px;box-shadow:0 20px 46px rgba(80,75,190,.22)}
  .hp-hero h1{color:#fff;margin:6px 0 10px}.hp-hero .lede{color:rgba(255,255,255,.86);margin:0 0 14px}.hp-hero .eyebrow{color:rgba(255,255,255,.75)}
  .hp-hero .chip{background:rgba(255,255,255,.18);color:#fff}.hp-hero .hz-q{font-family:var(--hz);font-size:20px;margin:0 0 14px}
  .hp-sec{background:var(--surface);border-radius:18px;padding:20px 22px;margin-bottom:16px;box-shadow:0 1px 0 rgba(31,31,47,.06)}
  .hp-sec h2{margin:0 0 12px;font-size:20px}
  .hp-steps{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px}
  .hp-step{background:var(--surface-2);border-radius:14px;padding:14px;border-top:4px solid var(--accent)}
  .hp-step .t{font-family:var(--hz);font-size:22px;font-weight:700;color:var(--accent)}.hp-step b{display:block;margin:2px 0 6px}
  .hp-step .c{font-family:var(--hz);color:var(--ink-2);margin-top:6px;font-size:14px}
  .hp-list{margin:0;padding-left:22px;display:grid;gap:7px}
  .hp-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:14px}
  .hp-card{border:0;border-radius:18px;background:var(--surface);color:var(--ink);padding:0;text-align:left;overflow:hidden;box-shadow:0 1px 0 rgba(31,31,47,.06);transition:transform .18s,box-shadow .18s;display:flex;flex-direction:column}
  .hp-card:hover{transform:translateY(-2px);box-shadow:0 14px 30px rgba(38,36,65,.10)}
  .hp-card .strip{display:grid;grid-template-columns:repeat(3,1fr);gap:2px;background:#fff}.hp-card .strip img{width:100%;aspect-ratio:1;object-fit:cover;display:block}
  .hp-card .in{padding:14px 16px}.hp-card .num{font-size:12px;font-weight:700;letter-spacing:.08em;color:var(--ink-2)}
  .hp-card strong{display:block;font-size:18px;margin:2px 0}.hp-card .hz{font-family:var(--hz);color:var(--accent)}
  .hp-pics{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-bottom:12px}
  .hp-pic{position:relative;margin:0}.hp-pic img{width:100%;aspect-ratio:1;object-fit:cover;border-radius:14px;display:block;box-shadow:0 6px 18px rgba(38,36,65,.12)}
  .hp-pic figcaption{position:absolute;left:8px;top:8px;background:var(--ink);color:var(--bg);border-radius:999px;width:28px;height:28px;display:grid;place-items:center;font-weight:700;font-size:14px}
  .hp-timer{display:flex;gap:10px;align-items:center;flex-wrap:wrap}
  .hp-clock{font-variant-numeric:tabular-nums;font-size:34px;font-weight:700;min-width:96px;color:var(--ink)}.hp-clock.end{color:var(--warn)}
  .hp-q{font-family:var(--hz);font-size:19px;margin:0 0 6px}
  .hp-sec details>summary{cursor:pointer;font-weight:650;color:var(--accent);list-style:none}.hp-sec details>summary::-webkit-details-marker{display:none}
  .hp-sec details>summary:after{content:" ▾"}.hp-sec details[open]>summary:after{content:" ▴"}
  .hp-sec details[open]>summary{margin-bottom:12px}
  .hp-vocab{display:flex;flex-wrap:wrap;gap:8px}.hp-vocab span{background:var(--accent-soft);border-radius:10px;padding:6px 10px;font-size:14px}.hp-vocab b{font-family:var(--hz);font-size:16px;margin-right:4px}.hp-vocab i{color:var(--accent);font-style:normal;margin-right:4px}
  .hp-draft{display:grid;gap:8px}.hp-draft div{background:var(--surface-2);border-radius:12px;padding:10px 14px;font-family:ui-monospace,Menlo,Consolas,monospace;font-size:14px;line-height:1.7}
  .hp-draft div b{font-family:var(--hz);color:var(--accent);margin-right:8px;font-size:15px}
  .hp-part{margin-top:14px}.hp-part:first-child{margin-top:0}.hp-part h3{margin:0 0 6px;font-size:15px;color:var(--accent)}
  .hp-line{display:grid;grid-template-columns:auto 1fr;gap:4px 10px;align-items:start;padding:8px 0;border-bottom:1px dashed var(--line)}
  .hp-line .zh{font-family:var(--hz);font-size:18px;line-height:1.7}.hp-line .py{color:var(--accent);font-size:14px}.hp-line .vi{color:var(--ink-2);font-size:14px}
  .hp-line>div{grid-column:2}.hp-line>button{grid-row:1/span 3}
  .hp-nopy .hp-line .py{display:none}
  .hp-callout{background:var(--warn-soft);border-radius:14px;padding:13px 16px}
  @media(max-width:620px){.hp-pics{gap:6px}.hp-pic figcaption{width:22px;height:22px;font-size:12px}.hp-clock{font-size:28px}}
  `;
  const ensureCss = () => { if (!document.getElementById('hp-css')) { const s = document.createElement('style'); s.id = 'hp-css'; s.textContent = css; document.head.appendChild(s); } };
  const img = (s, n) => `images/hskk-anh-${s.id}-${n}.webp?v=${IMG_V}`;

  const stepsHtml = () => `<div class="hp-steps">${STEPS.map(([, t, vi, q, c]) => `<div class="hp-step"><div class="t">${t}</div><b>${vi}</b><div>${q}</div><div class="c">${c}</div></div>`).join('')}</div>`;

  function home(v) {
    v.innerHTML = `
    <section class="hp-hero">
      <div class="eyebrow">HSK 4 · Phần nói · Câu 3</div>
      <h1>Mô tả ảnh HSKK · 看图说话</h1>
      <p class="hz-q">请根据下面三幅图片，讲一个完整的故事。</p>
      <p class="lede">Đề cho 3 tranh liên tiếp, phải kể thành một câu chuyện có đầu có cuối. Không phải miêu tả từng tranh.</p>
      <div class="hp-meta" style="display:flex;gap:8px;flex-wrap:wrap"><span class="chip">Chuẩn bị 3 phút</span><span class="chip">Nói 2 phút</span><span class="chip">${sets().length} bộ tranh</span></div>
    </section>
    <section class="hp-sec"><h2>Công thức 4 bước</h2>${stepsHtml()}
      <p style="margin:12px 0 0">Bước 1 và phần bài học ở bước 4 <b>không có trong tranh</b>, phải tự thêm. Chính hai phần này biến 3 tranh thành một câu chuyện.</p></section>
    <section class="hp-sec"><h2>Cách làm</h2><ul class="hp-list">
      <li><b>3 phút chuẩn bị:</b> tưởng tượng khung cảnh trong đầu, rồi chép keyword ra nháp <b>bằng pinyin</b>, nối bằng mũi tên theo 4 bước. Không viết thành câu.</li>
      <li><b>Chọn ngôi kể ngay từ đầu.</b> Kể ngôi thứ nhất (我) là dễ nhất. Chọn 小明/他 thì giữ đến hết.</li>
      <li><b>Mỗi tranh một từ chuyển cảnh:</b> 没想到 / 于是 / 后来 / 最后.</li>
      <li><b>2 phút khá dài.</b> Thêm cảm xúc (我很着急), một câu thoại (她说：“……”), một chi tiết sau tranh 3 để đủ thời lượng.</li>
    </ul></section>
    <section class="hp-sec"><h2>Lỗi hay gặp</h2><ul class="hp-list">
      <li>Kể rời từng tranh: 图一……图二……, không có từ nối nên không thành chuyện.</li>
      <li>Thiếu bối cảnh hoặc thiếu kết thúc, chỉ nói những gì nhìn thấy.</li>
      <li>Đổi ngôi kể giữa chừng (我 → 他).</li>
      <li>Kể chuyện đã xảy ra mà dùng 正在, hoặc thiếu/lạm dụng 了.</li>
      <li>Bài học sáo rỗng, không rút ra từ câu chuyện.</li>
    </ul></section>
    <h2 style="margin:22px 0 12px">Luyện tập</h2>
    <div class="hp-grid">${sets().map(s => `
      <button class="hp-card" data-go="${ROOT}/${s.id}">
        <div class="strip">${[1, 2, 3].map(n => `<img src="${img(s, n)}" alt="" loading="lazy">`).join('')}</div>
        <div class="in"><div class="num">BÀI ${s.bai}</div><strong>${esc(s.title)} <span class="hz">${esc(s.hz)}</span></strong></div>
      </button>`).join('')}</div>`;
  }

  let timer = null;
  function startTimer(el, secs) {
    clearInterval(timer);
    const clock = el.querySelector('.hp-clock');
    const end = Date.now() + secs * 1000;
    const tick = () => {
      if (!document.body.contains(clock)) { clearInterval(timer); return; }
      const left = Math.max(0, Math.round((end - Date.now()) / 1000));
      clock.textContent = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`;
      clock.classList.toggle('end', left === 0);
      if (left === 0) { clearInterval(timer); beep(); }
    };
    tick(); timer = setInterval(tick, 250);
  }
  function beep() {
    try { const a = new (window.AudioContext || window.webkitAudioContext)(), o = a.createOscillator(), g = a.createGain();
      o.connect(g); g.connect(a.destination); o.frequency.value = 880; g.gain.value = .15; o.start(); o.stop(a.currentTime + .6); } catch (e) {}
  }

  function setPage(v, s) {
    const full = s.story.map(r => r[1]).join('');
    v.innerHTML = `
    <button class="btn" data-go="${ROOT}" style="margin-bottom:14px">← Tất cả bộ tranh</button>
    <section class="hp-sec">
      <div class="eyebrow">${esc(s.title)} · Phỏng theo 新HSK教程4 · Bài ${s.bai}</div>
      <p class="hp-q" style="margin-top:6px">请根据下面三幅图片，讲一个完整的故事。</p>
      <div class="hp-pics">${[1, 2, 3].map(n => `<figure class="hp-pic"><img src="${img(s, n)}" alt="Tranh ${n}"><figcaption>${n}</figcaption></figure>`).join('')}</div>
      <div class="hp-timer"><span class="hp-clock">3:00</span>
        <button class="btn pri" data-hp="t" data-s="180">Chuẩn bị 3:00</button>
        <button class="btn" data-hp="t" data-s="120">Nói 2:00</button></div>
    </section>
    <section class="hp-sec"><h2>Công thức 4 bước</h2>${stepsHtml()}</section>
    <section class="hp-sec"><details><summary>Gợi ý từ vựng</summary>
      <div class="hp-vocab">${s.vocab.map(([z, p, m]) => `<span><b>${esc(z)}</b><i>${esc(p)}</i>${esc(m)}</span>`).join('')}</div></details></section>
    <section class="hp-sec"><details><summary>Nháp mẫu (pinyin)</summary>
      <div class="hp-draft">${STEPS.map(([k, t]) => `<div><b>${t}</b>${esc(s.draft[k])}</div>`).join('')}</div></details></section>
    <section class="hp-sec" id="hp-model"><details><summary>Bài kể mẫu</summary>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px">
        <button class="btn pri" data-say="${esc(full)}" data-rate="0.85">Nghe cả bài</button>
        <button class="btn" data-hp="py">Ẩn/hiện pinyin</button></div>
      ${STEPS.map(([k, t, vi]) => `<div class="hp-part"><h3>${t} · ${vi}</h3>${s.story.filter(r => r[0] === k).map(r => `
        <div class="hp-line">${say(r[1])}<div class="zh">${esc(r[1])}</div><div class="py">${esc(r[2])}</div><div class="vi">${esc(r[3])}</div></div>`).join('')}</div>`).join('')}
    </details></section>
    <div style="display:flex;justify-content:space-between;gap:8px;margin-top:6px">${nav(s, -1, '← ')}${nav(s, 1, '', ' →')}</div>`;
  }
  function nav(s, d, pre = '', post = '') {
    const l = sets(), o = l[l.indexOf(s) + d];
    return o ? `<button class="btn" data-go="${ROOT}/${o.id}">${pre}Bài ${o.bai}: ${esc(o.title)}${post}</button>` : '<span></span>';
  }

  document.addEventListener('click', e => {
    const b = e.target.closest('[data-hp]');
    if (!b) return;
    if (b.dataset.hp === 't') startTimer(b.closest('.hp-sec'), +b.dataset.s);
    if (b.dataset.hp === 'py') document.getElementById('hp-model').classList.toggle('hp-nopy');
  });

  window.renderHskkPic = (v, hash) => {
    ensureCss(); clearInterval(timer);
    const id = String(hash || ROOT).split('/')[1];
    const s = sets().find(x => x.id === id);
    s ? setPage(v, s) : home(v);
  };
})();
