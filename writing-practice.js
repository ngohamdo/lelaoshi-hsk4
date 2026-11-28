/* Luyện viết theo dạng đề HSK4 (书写): 看图，用词造句 + 写短文 (≥80字).
   Thêm bài mới: thêm một khóa số bài vào window.WRITING_PRACTICE theo đúng cấu trúc của bài 11. */
window.WRITING_PRACTICE = {
  "11": {
    grammar: ['即使……，也……', '就是……，也……', '不是……，而是……', '就是说'],
    pics: [
      { img: 'images/l11-t1.jpg', word: '散步', alt: 'Hai bạn trẻ đi dạo trong công viên',
        levels: ['他们在公园里散步。',
                 '周末早上，李文和朋友在公园里一边散步一边聊天儿。',
                 '天气这么好，他们一边在公园里散步，一边看老人们打太极拳，觉得很放松。'],
        vi: 'Trời đẹp thế này, họ vừa đi dạo trong công viên vừa xem các cụ tập thái cực quyền, thấy rất thư thái.' },
      { img: 'images/l11-t2.jpg', word: '线上', alt: 'Cô gái cho bạn xem bài học trên điện thoại',
        levels: ['她在看线上课程。',
                 '吃饭的时候，安妮用手机给朋友们看线上课程的视频。',
                 '现在线上学习很方便，即使不在教室，她也能用手机上课。'],
        vi: 'Bây giờ học trực tuyến rất tiện, dù không ở lớp cô ấy vẫn học được bằng điện thoại.' },
      { img: 'images/l11-t3.jpg', word: '养成', alt: 'Hai đứa trẻ đá bóng, mẹ ngồi đọc sách',
        levels: ['孩子们养成了运动的习惯。',
                 '每天放学后，两个孩子都去公园踢球，养成了运动的好习惯。',
                 '妈妈认为，教育的目的不是让孩子考高分，而是帮助他们养成好习惯。'],
        vi: 'Mẹ cho rằng mục đích của giáo dục không phải là để con thi điểm cao, mà là giúp con hình thành thói quen tốt.' },
      { img: 'images/l11-t4.jpg', word: '继续', alt: 'Ông cụ học máy tính',
        levels: ['爷爷继续学习电脑。',
                 '虽然已经七十多岁了，爷爷每周还去老年大学继续学习电脑。',
                 '爷爷说，即使年龄大了，也要继续学习，这样生活才不无聊。'],
        vi: 'Ông nói, dù tuổi đã cao cũng phải tiếp tục học, như vậy cuộc sống mới không nhàm chán.' },
      { img: 'images/l11-t1.jpg', word: '羡慕', alt: 'Người già tập thái cực quyền trong công viên',
        levels: ['我很羡慕这些老人。',
                 '公园里的老人有的跳舞，有的打太极拳，让人很羡慕。',
                 '看到老人们的生活这么丰富，在公园散步的年轻人都很羡慕他们。'],
        vi: 'Thấy cuộc sống của các cụ phong phú như vậy, những người trẻ đi dạo trong công viên đều rất ngưỡng mộ.' }
    ],
    essay: {
      prompt: '你身边有没有一直坚持学习的人？请写一篇不少于80字的短文，介绍一下这个人，并谈谈你对“活到老，学到老”的看法。',
      promptVi: 'Bên cạnh bạn có người luôn kiên trì học tập không? Hãy viết một đoạn văn ít nhất 80 chữ giới thiệu người đó và nói quan điểm của bạn về “sống đến già, học đến già”.',
      must: [['即使……也……', /即使[^。！？]*也/], ['不是……，而是……', /不是[^。！？]*而是/]],
      outline: [
        ['Mở', 'Giới thiệu người đó là ai', '我身边有一个一直坚持学习的人，他／她就是……'],
        ['Thân 1', 'Người đó học gì, học như thế nào (con số, thói quen cụ thể)', '他／她今年……岁了，每天／每周都……'],
        ['Thân 2', 'Vì sao người đó học, ý nghĩa của việc học', '他／她常说，学习不是……，而是……。即使……，也……'],
        ['Kết', 'Quan điểm của bạn, quay lại chủ đề', '我觉得，学习是一生的事情，就是说，……']
      ],
      model: '我身边有一个一直坚持学习的人，她就是我的奶奶。奶奶今年六十八岁了，每周都去老年大学学习弹钢琴和用电脑。她常说，学习不是为了考高分，而是为了让生活更丰富。即使年龄大了，她也每天准时练习一个小时钢琴。现在她还会上网和网友聊天儿，生活一点儿都不无聊。我很羡慕奶奶。我觉得，学习是人一生的事情，就是说，我们要活到老，学到老。',
      modelVi: 'Bên cạnh tôi có một người luôn kiên trì học tập, đó là bà tôi. Năm nay bà 68 tuổi, tuần nào cũng đến trường đại học người cao tuổi học đàn piano và dùng máy tính. Bà thường nói, học không phải để thi điểm cao, mà là để cuộc sống phong phú hơn. Dù tuổi đã cao, ngày nào bà cũng đúng giờ tập đàn một tiếng. Bây giờ bà còn biết lên mạng trò chuyện với bạn trên mạng, cuộc sống chẳng nhàm chán chút nào. Tôi rất ngưỡng mộ bà. Tôi nghĩ học tập là việc của cả đời người, nghĩa là chúng ta phải sống đến già, học đến già.'
    }
  }
};

(function () {
  const css = `
.wp{display:grid;gap:16px}
.wp-steps{margin:0;padding-left:22px;display:grid;gap:6px;font-size:15px}
.wp-steps b{color:var(--accent)}
.wp-pics{display:grid;gap:14px}
.wp-pic{display:grid;grid-template-columns:minmax(200px,34%) minmax(0,1fr);gap:18px;align-items:start;padding:16px;border-radius:16px;background:var(--surface-2)}
.wp-pic img{width:100%;height:auto;border-radius:12px;display:block}
.wp-q{display:grid;gap:10px}
.wp-qhead{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
.wp-no{background:var(--accent);color:var(--accent-ink);font-weight:700;font-size:13px;border-radius:999px;padding:3px 10px}
.wp-word{font-family:var(--hz);font-size:30px;font-weight:700;color:var(--seal)}
.wp-input{width:100%;font-family:var(--hz);font-size:19px;line-height:1.6;padding:10px 12px;border:1px solid var(--line);border-radius:10px;background:var(--surface);color:var(--ink);resize:vertical}
.wp-input:focus{outline:2px solid var(--accent);outline-offset:1px;border-color:transparent}
.wp-ans{border-radius:12px;background:var(--surface);overflow:hidden}
.wp-ans>summary{cursor:pointer;padding:9px 12px;font-size:13px;font-weight:650;color:var(--accent)}
.wp-lv{display:grid;grid-template-columns:auto minmax(0,1fr);gap:6px 10px;padding:4px 12px 12px;align-items:start}
.wp-lv span{font-size:11px;font-weight:700;color:var(--ink-2);background:var(--surface-2);border-radius:6px;padding:2px 7px;white-space:nowrap;margin-top:4px}
.wp-lv p{margin:0;font-family:var(--hz);font-size:18px;line-height:1.6}
.wp-lv p.vi{font-family:var(--ui);font-size:13px;color:var(--ink-2)}
.wp-prompt{background:var(--accent-soft);border-radius:14px;padding:16px 18px;display:grid;gap:6px}
.wp-prompt .hz{font-size:20px;line-height:1.7}
.wp-must{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
.wp-must .chip{font-size:16px;padding:4px 12px;background:var(--surface);color:var(--accent);font-weight:700}
.wp-outline{overflow-x:auto;border:1px solid var(--line);border-radius:13px}
.wp-outline table{min-width:640px}
.wp-outline td:first-child{width:80px;font-weight:700;color:var(--accent)}
.wp-outline td:last-child{font-family:var(--hz);font-size:16px}
.wp-essay{min-height:220px}
.wp-check{display:grid;gap:6px;margin:0;padding:0;list-style:none}
.wp-check li{display:flex;gap:8px;align-items:center;font-size:14px}
.wp-check li:before{content:"○";width:20px;text-align:center;color:var(--ink-2);font-weight:700}
.wp-check li.ok{color:var(--good)}
.wp-check li.ok:before{content:"✓";color:var(--good)}
.wp-count{font-variant-numeric:tabular-nums;font-weight:700}
.wp-model p{font-family:var(--hz);font-size:19px;line-height:1.9;margin:0;text-indent:2em}
.wp-model p.vi{font-family:var(--ui);font-size:14px;line-height:1.7;text-indent:0;color:var(--ink-2);margin-top:10px}
.wp-model mark{background:var(--good-soft);color:var(--good);font-weight:700;border-radius:4px;padding:0 2px}
@media(max-width:700px){.wp-pic{grid-template-columns:1fr}}
`;
  const style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);

  const KEY = n => 'hsk4:write:' + n;
  const load = n => { try { return JSON.parse(localStorage.getItem(KEY(n))) || {}; } catch (e) { return {}; } };
  const store = (n, v) => { try { localStorage.setItem(KEY(n), JSON.stringify(v)); } catch (e) {} };
  /* Đếm số chữ như khi chấm HSK: chữ Hán + dấu câu tiếng Trung + chữ số. */
  const countChars = s => (s.match(/[㐀-鿿　-〿！-～“”‘’…—0-9]/g) || []).length;

  window.renderWritingPractice = function (lessonNumber, h) {
    const d = window.WRITING_PRACTICE && window.WRITING_PRACTICE[String(lessonNumber)];
    if (!d) return '';
    const saved = load(lessonNumber);
    const e = d.essay;
    const markGrammar = s => h(s).replace(/即使|不是|而是|就是说|也(?=每天)/g, m => `<mark>${m}</mark>`);
    return `<details class="lesson-collapsible" open data-ink="wp-${lessonNumber}">
      <summary><div><div class="eyebrow">书写 · Kỹ năng viết HSK4</div><h2>Luyện viết · ${d.pics.length + 1} câu</h2></div><span class="collapse-label" aria-hidden="true"></span></summary>
      <div class="lesson-collapsible-body wp" data-wp="${lessonNumber}">

        <details class="reference-card">
          <summary><span class="reference-number">Cách làm</span><span class="hz">Phương pháp giải hai dạng đề</span></summary>
          <div class="reference-body">
            <div><b>Dạng 1 · 看图，用词造句</b> (khoảng 2 phút mỗi câu)</div>
            <ol class="wp-steps">
              <li><b>Nhìn tranh:</b> trả lời 3 câu hỏi: ai? ở đâu? đang làm gì?</li>
              <li><b>Xem từ cho sẵn:</b> nó là từ loại gì, đứng ở đâu trong câu (xem dòng “Vị trí” ở bảng từ mới).</li>
              <li><b>Viết câu lõi</b> (bậc 1), rồi <b>thêm thời gian / nơi chốn / cách thức</b> (bậc 2), rồi <b>thêm lý do hoặc kết quả bằng ngữ pháp của bài</b> (bậc 3).</li>
              <li><b>Soát:</b> có đúng từ cho sẵn không, câu có khớp với tranh không, cuối câu có dấu “。” chưa.</li>
            </ol>
            <div><b>Dạng 2 · 写短文</b> (khoảng 15 phút)</div>
            <ol class="wp-steps">
              <li><b>Đọc đề, gạch chân yêu cầu:</b> viết về ai/cái gì, cần bao nhiêu ý, bắt buộc dùng mẫu câu nào.</li>
              <li><b>Lập dàn ý 3 phút</b> theo khung 4 phần: mở – thân 1 – thân 2 – kết.</li>
              <li><b>Viết theo khung</b>: mỗi phần 1–2 câu, mỗi ý có một chi tiết cụ thể (con số, thời gian, ví dụ).</li>
              <li><b>Soát theo danh sách kiểm tra</b>: đủ 80 chữ, có mẫu câu bắt buộc, dùng từ mới của bài, không sai chữ Hán.</li>
            </ol>
          </div>
        </details>

        <div class="eyebrow">第一部分 · 看图，用词造句 · Nhìn tranh, dùng từ đặt câu</div>
        <div class="wp-pics">${d.pics.map((q, i) => `
          <div class="wp-pic">
            <img src="${h(q.img)}" alt="${h(q.alt)}" loading="lazy">
            <div class="wp-q">
              <div class="wp-qhead"><span class="wp-no">${i + 1}</span><span class="wp-word">${h(q.word)}</span></div>
              <textarea class="wp-input" rows="2" data-wp-key="p${i}" placeholder="用“${h(q.word)}”造句……">${h(saved['p' + i] || '')}</textarea>
              <details class="wp-ans"><summary>Xem câu mẫu theo 3 bậc</summary>
                <div class="wp-lv">${q.levels.map((s, k) => `<span>Bậc ${k + 1}</span><p>${h(s)}</p>`).join('')}<span></span><p class="vi">${h(q.vi)}</p></div>
              </details>
            </div>
          </div>`).join('')}
        </div>

        <div class="eyebrow">第二部分 · 写短文 · Viết đoạn văn</div>
        <div class="wp-prompt">
          <div class="hz">${h(e.prompt)}</div>
          <div class="small muted">${h(e.promptVi)}</div>
          <div class="wp-must"><span class="small">Bắt buộc dùng:</span>${e.must.map(m => `<span class="chip acc hz">${h(m[0])}</span>`).join('')}</div>
        </div>
        <div class="wp-outline"><table><thead><tr><th>Phần</th><th>Viết gì</th><th>Câu mở đầu gợi ý</th></tr></thead>
          <tbody>${e.outline.map(r => `<tr><td>${h(r[0])}</td><td>${h(r[1])}</td><td>${h(r[2])}</td></tr>`).join('')}</tbody></table></div>
        <textarea class="wp-input wp-essay" data-wp-key="essay" placeholder="在这里写你的短文……">${h(saved.essay || '')}</textarea>
        <div class="row small"><span>Số chữ: <span class="wp-count" data-wp-count>0</span>/80</span><span class="sp"></span><span class="muted">Bài viết được lưu tự động trên trình duyệt này.</span></div>
        <ul class="wp-check" data-wp-check></ul>
        <details class="reference-card">
          <summary><span class="reference-number">Bài mẫu</span><span class="hz">Xem bài mẫu sau khi đã tự viết xong</span></summary>
          <div class="reference-body wp-model"><p>${markGrammar(e.model)}</p><p class="vi">${h(e.modelVi)}</p>
            <div class="small muted">Số chữ: ${countChars(e.model)}</div></div>
        </details>
      </div>
    </details>`;
  };

  /* Tự kiểm tra đoạn văn: số chữ, mẫu câu bắt buộc, số từ mới của bài đã dùng. */
  function refresh(box) {
    const n = box.dataset.wp, d = window.WRITING_PRACTICE[n];
    const ta = box.querySelector('[data-wp-key="essay"]'); if (!ta) return;
    const text = ta.value, c = countChars(text);
    box.querySelector('[data-wp-count]').textContent = c;
    const words = (typeof VOCAB !== 'undefined' ? VOCAB : []).filter(w => String(w.bai) === n && w.tu.length > 1 && text.includes(w.tu));
    const items = [[c >= 80, `Đủ 80 chữ (hiện có ${c})`]]
      .concat(d.essay.must.map(m => [m[1].test(text), `Có dùng ${m[0]}`]))
      .concat([[words.length >= 3, `Dùng ít nhất 3 từ mới của Bài ${n} (đã dùng ${words.length}${words.length ? ': ' + words.map(w => w.tu).join('、') : ''})`],
               [/。[^。]*。[^。]*。[^。]*。/.test(text), 'Có ít nhất 4 câu (đủ mở – thân – thân – kết)']]);
    box.querySelector('[data-wp-check]').innerHTML = items.map(([ok, t]) => `<li class="${ok ? 'ok' : ''}">${t}</li>`).join('');
  }
  document.addEventListener('input', ev => {
    const ta = ev.target.closest('[data-wp-key]'); if (!ta) return;
    const box = ta.closest('[data-wp]'), n = box.dataset.wp, v = load(n);
    v[ta.dataset.wpKey] = ta.value; store(n, v);
    if (ta.dataset.wpKey === 'essay') refresh(box);
  });
  /* Khi trang bài học vẽ xong, cập nhật phần tự kiểm tra cho bài viết đã lưu. */
  new MutationObserver(() => document.querySelectorAll('[data-wp]').forEach(b => { if (!b.dataset.wpReady) { b.dataset.wpReady = 1; refresh(b); } }))
    .observe(document.documentElement, { childList: true, subtree: true });
})();
