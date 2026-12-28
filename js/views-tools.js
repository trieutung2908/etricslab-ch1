/* =========================================================
   Tools & Analytics Views:
   - AI Tutor (5 modes + Socratic guard + safe proxy option)
   - Flashcards (SM-2 Spaced Repetition + Auto Wrong Queue + Common Mistakes)
   - Progress Tracking (Visual charts, mastery matrix, history, JSON backup)
   ========================================================= */
(function () {
  window.Etrics = window.Etrics || {};
  var esc = window.Etrics.util.esc;

  /* ---------- 6. AI TUTOR ---------- */
  function renderTutor(el, params) {
    var store = window.Etrics.store;
    var state = store.getState();
    var mode = 'from_scratch';
    var contextMod = (params && params.module) || 'm1';

    var modOpts = window.Etrics.curriculum.modules.map(function (m) {
      return '<option value="' + m.id + '"' + (m.id === contextMod ? ' selected' : '') + '>M' + m.num + ': ' + esc(m.titleVi) + '</option>';
    }).join('');

    var suggestions = [
      'Giải thích P-value bằng ví dụ siêu dễ hiểu',
      'Phân biệt Pooled cross-sectional và Panel data',
      'Tại sao phương sai mẫu phải chia n − 1?',
      'Sự khác nhau giữa SD và SE là gì?',
      'Cho đáp án câu Data 2 Slide 12 giúp mình!',
      'Kiểm tra lỗ hổng kiến thức hiện tại của mình'
    ];

    function renderModes() {
      return window.Etrics.tutor.modes.map(function (md) {
        return '<button type="button" class="mode-btn ' + (md.id === mode ? 'active' : '') + '" data-mode="' + md.id + '">' +
          '<strong>' + esc(md.label) + '</strong><small>' + esc(md.desc) + '</small></button>';
      }).join('');
    }

    function renderMessages() {
      var list = state.tutorHistory;
      if (!list.length) {
        return '<div class="msg msg-ai">' +
          '<p>Chào bạn! Mình là <strong>AI Gia sư Kinh tế lượng Chương 1</strong> (bám sát 29 slide <em>Etrics_Chap1.pptx</em>).</p>' +
          '<p>Bạn có thể chọn 1 trong 5 chế độ bên trái. Đặc biệt, khi đang luyện tập, mình sẽ <strong>ưu tiên gợi ý từng bước</strong> thay vì đưa thẳng đáp án để bạn hiểu sâu bản chất!</p>' +
          '</div>';
      }
      return list.map(function (m) {
        return '<div class="msg ' + (m.role === 'user' ? 'msg-user' : 'msg-ai') + '">' +
          (m.role === 'user' ? esc(m.text) : m.text) + '</div>';
      }).join('');
    }

    el.innerHTML =
      '<div class="page-header"><div><h1>AI Gia sư cá nhân</h1>' +
      '<p class="page-subtitle">Học từ con số 0 · Giải thích nhiều cách · Gợi ý Socratic từng bước · Phát hiện lỗ hổng kiến thức từ dữ liệu làm bài thật.</p></div>' +
      '<button id="btn-ai-cfg" type="button" class="btn btn-ghost btn-sm">⚙ Kết nối AI Proxy (tùy chọn)</button></div>' +
      '<div id="ai-cfg-panel" class="card card-compact hidden" style="margin-bottom:14px">' +
      '<div class="callout callout-info" style="margin-top:0"><strong>Bảo mật API key:</strong> Frontend tuyệt đối <strong>không</strong> lưu API key trực tiếp. Mặc định hệ thống dùng bộ Gia sư tri thức Chapter 1 chạy 100% offline. Nếu bạn dựng backend proxy riêng (ví dụ Node/Python), chỉ cần dán URL endpoint vào đây (VD: <code>http://localhost:3000/api/tutor</code>).</div>' +
      '<div class="row"><input id="ai-proxy-in" class="input" placeholder="Để trống để dùng AI Gia sư nội bộ offline" value="' + esc(state.aiConfig.proxyUrl || '') + '" style="flex:1;min-width:220px" /><button id="ai-proxy-save" class="btn btn-primary btn-sm" type="button">Lưu cấu hình</button></div>' +
      '</div>' +
      '<div class="tutor-layout">' +
      '<div class="stack">' +
      '<div class="card card-compact"><div class="small muted" style="font-weight:700;margin-bottom:6px">CHỌN CHỦ ĐỀ ĐANG HỌC</div><select id="tutor-mod" class="select">' + modOpts + '</select></div>' +
      '<div class="card card-compact stack" style="gap:7px"><div class="small muted" style="font-weight:700">CHẾ ĐỘ GIẢNG DẠY (5)</div><div id="tutor-modes" class="stack" style="gap:7px">' + renderModes() + '</div></div>' +
      '<button id="tutor-gap-btn" type="button" class="btn btn-soft btn-full">🔍 Phát hiện lỗ hổng ngay</button>' +
      '</div>' +
      '<div class="chat-box">' +
      '<div class="chat-header"><div><strong id="chat-mode-title">Chế độ: Học từ đầu</strong><div class="small muted">Nguồn: ' + (state.aiConfig.proxyUrl ? 'Backend AI Proxy + Fallback nội bộ' : 'AI Gia sư nội bộ Chapter 1 (Offline)') + '</div></div><button id="tutor-clear" type="button" class="btn btn-ghost btn-sm">Xóa hội thoại</button></div>' +
      '<div id="chat-messages" class="chat-messages">' + renderMessages() + '</div>' +
      '<div class="chat-suggestions">' + suggestions.map(function (s) { return '<button type="button" class="chip-btn js-sugg">' + esc(s) + '</button>'; }).join('') + '</div>' +
      '<form id="tutor-form" class="chat-input-bar">' +
      '<input id="tutor-input" class="input" type="text" placeholder="Hỏi bất cứ điều gì bạn chưa hiểu (VD: P-value là gì, khác gì alpha?)..." autocomplete="off" />' +
      '<button type="submit" class="btn btn-primary">Gửi</button>' +
      '</form></div></div>';

    var msgBox = el.querySelector('#chat-messages');
    msgBox.scrollTop = msgBox.scrollHeight;

    function bindModes() {
      el.querySelectorAll('.mode-btn').forEach(function (b) {
        b.addEventListener('click', function () {
          mode = b.dataset.mode;
          el.querySelector('#tutor-modes').innerHTML = renderModes();
          var mObj = window.Etrics.tutor.modes.find(function (x) { return x.id === mode; });
          el.querySelector('#chat-mode-title').textContent = 'Chế độ: ' + mObj.label;
          bindModes();
        });
      });
    }
    bindModes();

    el.querySelector('#tutor-mod').addEventListener('change', function (e) { contextMod = e.target.value; });
    el.querySelector('#btn-ai-cfg').addEventListener('click', function () { el.querySelector('#ai-cfg-panel').classList.toggle('hidden'); });
    el.querySelector('#ai-proxy-save').addEventListener('click', function () {
      state.aiConfig.proxyUrl = el.querySelector('#ai-proxy-in').value.trim();
      store.save();
      window.Etrics.app.toast('Đã lưu cấu hình AI Proxy (không có API key nào lưu ở trình duyệt).');
      renderTutor(el, params);
    });
    el.querySelector('#tutor-clear').addEventListener('click', function () {
      state.tutorHistory = [];
      store.save();
      msgBox.innerHTML = renderMessages();
    });

    async function send(text) {
      var trimmed = (text || '').trim();
      if (!trimmed) return;
      state.tutorHistory.push({ role: 'user', text: trimmed, mode: mode, moduleId: contextMod, time: Date.now() });
      if (state.tutorHistory.length > 60) state.tutorHistory = state.tutorHistory.slice(-60);
      msgBox.innerHTML = renderMessages() + '<div class="msg msg-ai muted">Đang suy nghĩ câu giải thích dễ hiểu nhất...</div>';
      msgBox.scrollTop = msgBox.scrollHeight;

      var res = await window.Etrics.tutor.ask(trimmed, mode, contextMod);
      state.tutorHistory.push({ role: 'ai', text: res.html, mode: mode, moduleId: contextMod, time: Date.now() });
      store.save();
      msgBox.innerHTML = renderMessages();
      msgBox.scrollTop = msgBox.scrollHeight;
    }

    el.querySelector('#tutor-form').addEventListener('submit', function (e) {
      e.preventDefault();
      var inp = el.querySelector('#tutor-input');
      var txt = inp.value;
      inp.value = '';
      send(txt);
    });
    el.querySelectorAll('.js-sugg').forEach(function (b) {
      b.addEventListener('click', function () { send(b.textContent); });
    });
    el.querySelector('#tutor-gap-btn').addEventListener('click', function () {
      mode = 'review';
      el.querySelector('#tutor-modes').innerHTML = renderModes();
      el.querySelector('#chat-mode-title').textContent = 'Chế độ: Ôn tập kiến thức cũ';
      bindModes();
      send('Hãy phân tích lỗ hổng kiến thức hiện tại của mình');
    });
  }

  /* ---------- 7. FLASHCARDS (SM-2 SPACED REPETITION) ---------- */
  function renderFlashcards(el) {
    var store = window.Etrics.store;
    var fcData = window.Etrics.flashcards;
    var deck = 'terms'; // terms | formulas | wrong | mistakes
    var showDueOnly = false;
    var idx = 0;

    function draw() {
      var openWrong = store.getState().wrongQueue.filter(function (w) { return !w.resolved; });
      var dueAll = store.getDueFlashcardIds(fcData.all).length;

      el.innerHTML =
        '<div class="page-header"><div><h1>Flashcards &amp; Ghi nhớ thông minh (SRS)</h1>' +
        '<p class="page-subtitle">Thuật toán Spaced Repetition (SM-2) tự động hẹn lịch ôn lại trước khi bạn quên. Câu làm sai được tự động gom vào đây!</p></div>' +
        '<div class="row"><span class="badge badge-supp">Đến hạn hôm nay: ' + dueAll + ' thẻ</span><label class="small row" style="cursor:pointer"><input id="fc-due-toggle" type="checkbox"' + (showDueOnly ? ' checked' : '') + '/> Chỉ hiện thẻ đến hạn</label></div></div>' +
        '<div class="tabs">' +
        '<button type="button" class="tab-btn ' + (deck === 'terms' ? 'active' : '') + '" data-deck="terms">Thuật ngữ tiếng Anh (' + fcData.terms.length + ')</button>' +
        '<button type="button" class="tab-btn ' + (deck === 'formulas' ? 'active' : '') + '" data-deck="formulas">Công thức (' + fcData.formulas.length + ')</button>' +
        '<button type="button" class="tab-btn ' + (deck === 'wrong' ? 'active' : '') + '" data-deck="wrong">Câu bạn làm sai (' + openWrong.length + ')</button>' +
        '<button type="button" class="tab-btn ' + (deck === 'mistakes' ? 'active' : '') + '" data-deck="mistakes">Lỗi sai thường gặp (' + fcData.commonMistakes.length + ')</button>' +
        '</div>' +
        '<div id="fc-body"></div>';

      el.querySelectorAll('.tab-btn').forEach(function (b) {
        b.addEventListener('click', function () { deck = b.dataset.deck; idx = 0; draw(); });
      });
      el.querySelector('#fc-due-toggle').addEventListener('change', function (e) { showDueOnly = e.target.checked; idx = 0; draw(); });

      var body = el.querySelector('#fc-body');
      if (deck === 'mistakes') {
        body.innerHTML = '<div class="grid grid-2">' +
          fcData.commonMistakes.map(function (m, i) {
            return '<div class="card card-compact" style="border-left:4px solid var(--danger)">' +
              '<div class="row-between" style="margin-bottom:4px"><span class="badge badge-danger">Lỗi #' + (i + 1) + '</span><span class="badge badge-slide">' + m.moduleId.toUpperCase() + '</span></div>' +
              '<h3 style="margin-bottom:4px">' + esc(m.title) + '</h3>' +
              '<p class="small muted" style="margin:0">' + esc(m.detail) + '</p></div>';
          }).join('') + '</div>';
        return;
      }

      if (deck === 'wrong') {
        if (!openWrong.length) {
          body.innerHTML = '<div class="card" style="text-align:center;padding:40px"><h3>🎉 Danh sách câu làm sai đang trống!</h3><p class="muted">Khi bạn trả lời sai ở Quiz, Practice hoặc Thi thử, câu hỏi sẽ tự động xuất hiện ở đây để bạn ôn lại.</p><a href="#practice" class="btn btn-primary">Đi luyện tập ngay</a></div>';
          return;
        }
        body.innerHTML = '<div class="stack">' + openWrong.map(function (w) {
          return '<div class="card card-compact" style="border-left:4px solid var(--warning)">' +
            '<div class="row-between" style="margin-bottom:6px"><div class="row"><span class="badge badge-slide">' + w.moduleId.toUpperCase() + '</span><span class="badge badge-neutral">' + w.type.toUpperCase() + '</span></div><button type="button" class="btn btn-sm btn-success js-resolve-wq" data-qid="' + esc(w.qId) + '">✓ Đã hiểu, gỡ khỏi danh sách</button></div>' +
            '<div style="font-weight:650;margin-bottom:6px">' + esc(w.prompt) + '</div>' +
            '<div class="small"><span style="color:var(--danger)">Bạn từng chọn: ' + esc(w.userAnswer) + '</span> · <strong style="color:var(--success)">Đáp án đúng: ' + esc(w.correctAnswer) + '</strong></div>' +
            '<div class="small muted" style="margin-top:4px">' + esc(w.explanation) + '</div></div>';
        }).join('') + '</div>';
        body.querySelectorAll('.js-resolve-wq').forEach(function (b) {
          b.addEventListener('click', function () {
            store.resolveWrongQuestion(b.dataset.qid);
            store.save();
            window.Etrics.app.toast('Đã đánh dấu câu hỏi là đã hiểu!');
            draw();
          });
        });
        return;
      }

      // Active flip deck (terms / formulas)
      var list = deck === 'terms' ? fcData.terms : fcData.formulas;
      if (showDueOnly) {
        var now = Date.now();
        list = list.filter(function (c) {
          var rec = store.getState().flashcards[c.id];
          return !rec || rec.dueAt <= now;
        });
      }
      if (!list.length) {
        body.innerHTML = '<div class="card" style="text-align:center;padding:42px"><h3>🎉 Bạn đã ôn hết mọi thẻ đến hạn trong bộ này!</h3><p class="muted">Quay lại sau hoặc tắt bộ lọc "Chỉ hiện thẻ đến hạn" để ôn tự do.</p></div>';
        return;
      }
      var card = list[idx % list.length];
      var rec = store.getState().flashcards[card.id];
      var dueText = rec ? (rec.interval < 1 ? 'Hẹn ôn sau ~15 phút' : 'Chu kỳ hiện tại: ' + rec.interval + ' ngày') : 'Thẻ mới (chưa ôn lần nào)';

      body.innerHTML =
        '<div class="fc-stage">' +
        '<div id="fc-card" class="fc-card" tabindex="0" role="button" aria-label="Nhấn để lật thẻ">' +
        '<div class="fc-face fc-front">' +
        '<div class="row-between"><span class="badge badge-slide">' + card.moduleId.toUpperCase() + ' · ' + esc(card.sub) + '</span><span class="small muted">Thẻ ' + ((idx % list.length) + 1) + '/' + list.length + '</span></div>' +
        '<div class="fc-main"><div class="fc-term">' + esc(card.front) + '</div><div class="small muted">Nhấn vào thẻ để xem giải thích &amp; bản chất</div></div>' +
        '<div class="small muted" style="text-align:center">' + dueText + '</div>' +
        '</div>' +
        '<div class="fc-face fc-back">' +
        '<div class="row-between"><span class="badge badge-success">Đáp án / Bản chất</span><span class="small muted">' + esc(card.front) + '</span></div>' +
        '<div class="fc-main"><div style="font-size:1.08rem;line-height:1.6;max-width:540px">' + esc(card.back) + '</div></div>' +
        '<div class="small muted" style="text-align:center">Tự đánh giá mức độ nhớ bên dưới để thuật toán SRS xếp lịch!</div>' +
        '</div></div></div>' +
        '<div class="fc-rating-row">' +
        '<button type="button" class="btn btn-danger js-rate" data-q="1">Quên (~15p)</button>' +
        '<button type="button" class="btn btn-secondary js-rate" data-q="2">Khó (1 ngày)</button>' +
        '<button type="button" class="btn btn-soft js-rate" data-q="3">Nhớ được</button>' +
        '<button type="button" class="btn btn-success js-rate" data-q="4">Rất dễ</button>' +
        '</div>' +
        '<div class="row" style="justify-content:center;margin-top:14px">' +
        '<button id="fc-prev" type="button" class="btn btn-ghost btn-sm">← Thẻ trước</button>' +
        '<button id="fc-flip-btn" type="button" class="btn btn-secondary btn-sm">Lật thẻ</button>' +
        '<button id="fc-next" type="button" class="btn btn-ghost btn-sm">Thẻ sau →</button>' +
        '</div>';

      var cardEl = body.querySelector('#fc-card');
      function flip() { cardEl.classList.toggle('flipped'); }
      cardEl.addEventListener('click', flip);
      cardEl.addEventListener('keydown', function (e) { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); flip(); } });
      body.querySelector('#fc-flip-btn').addEventListener('click', flip);
      body.querySelector('#fc-prev').addEventListener('click', function () { idx = (idx - 1 + list.length) % list.length; draw(); });
      body.querySelector('#fc-next').addEventListener('click', function () { idx = (idx + 1) % list.length; draw(); });
      body.querySelectorAll('.js-rate').forEach(function (b) {
        b.addEventListener('click', function () {
          var q = parseInt(b.dataset.q, 10);
          var r = store.reviewFlashcard(card.id, q);
          window.Etrics.app.toast('Đã xếp lịch ôn lại sau ' + (r.interval < 1 ? '15 phút' : r.interval + ' ngày') + '!');
          window.Etrics.app.refreshChrome();
          idx += 1;
          draw();
        });
      });
    }

    draw();
  }

  /* ---------- 8. PROGRESS TRACKING ---------- */
  function renderProgress(el) {
    var store = window.Etrics.store;
    var state = store.getState();
    var sum = store.getOverallSummary();
    var mods = window.Etrics.curriculum.modules;

    var barRows = sum.statuses.map(function (st) {
      var m = mods.find(function (x) { return x.id === st.moduleId; });
      var val = st.combinedScore !== null ? st.combinedScore : 0;
      var cls = st.status === 'mastered' ? 'success' : (st.status === 'weak' ? 'danger' : (st.status === 'passed' ? '' : 'warning'));
      return '<div class="bar-row">' +
        '<a href="#lesson/' + m.id + '" class="bar-label" title="' + esc(m.titleVi) + '">M' + m.num + ': ' + esc(m.titleVi) + '</a>' +
        '<div class="progress-track"><div class="progress-fill ' + cls + '" style="width:' + val + '%"></div></div>' +
        '<div class="small" style="text-align:right"><strong>' + (st.combinedScore !== null ? st.combinedScore + '%' : (st.read ? 'Đọc' : '—')) + '</strong></div></div>';
    }).join('');

    // SVG Score trend line chart from examHistory (oldest → newest)
    var exams = state.examHistory.slice().reverse();
    var trendSvg = '<p class="small muted" style="margin:0">Hãy hoàn thành ít nhất 1 bài <a href="#exam">Thi thử</a> để xem biểu đồ tiến bộ điểm số qua từng lần thi.</p>';
    if (exams.length >= 1) {
      var w = 460, h = 150, pad = 28;
      var pts = exams.map(function (ex, i) {
        var x = exams.length === 1 ? w / 2 : pad + (i / (exams.length - 1)) * (w - pad * 2);
        var y = (h - pad) - (ex.score10 / 10) * (h - pad * 2);
        return { x: x, y: y, s: ex.score10 };
      });
      var path = pts.map(function (p, i) { return (i === 0 ? 'M ' : 'L ') + p.x.toFixed(1) + ' ' + p.y.toFixed(1); }).join(' ');
      var targetY = (h - pad) - 0.7 * (h - pad * 2);
      trendSvg = '<svg viewBox="0 0 ' + w + ' ' + h + '" width="100%" style="display:block;max-height:170px">' +
        '<line x1="' + pad + '" y1="' + targetY + '" x2="' + (w - pad) + '" y2="' + targetY + '" stroke="#059669" stroke-dasharray="5 4" stroke-width="1.3"/>' +
        '<text x="' + (w - pad) + '" y="' + (targetY - 4) + '" text-anchor="end" font-size="10" fill="#059669">Mục tiêu 7.0</text>' +
        '<line x1="' + pad + '" y1="' + (h - pad) + '" x2="' + (w - pad) + '" y2="' + (h - pad) + '" stroke="var(--border-strong)"/>' +
        '<path d="' + path + '" fill="none" stroke="var(--primary)" stroke-width="2.5"/>' +
        pts.map(function (p) {
          return '<circle cx="' + p.x + '" cy="' + p.y + '" r="4.5" fill="var(--primary)"/><text x="' + p.x + '" y="' + (p.y - 9) + '" text-anchor="middle" font-size="10.5" font-weight="700" fill="currentColor">' + p.s + '</text>';
        }).join('') + '</svg>';
    }

    var ps = state.practiceStats;
    var historyHtml = state.activityLog.slice(0, 20).map(function (item) {
      return '<div class="timeline-item"><span class="timeline-dot"></span><div><strong>' + esc(item.title) + '</strong>' + (item.detail ? ' <span class="muted">· ' + esc(item.detail) + '</span>' : '') + '<div class="small muted">' + new Date(item.date).toLocaleString('vi-VN') + '</div></div></div>';
    }).join('') || '<p class="small muted">Chưa có lịch sử hoạt động.</p>';

    el.innerHTML =
      '<div class="page-header"><div><h1>Theo dõi Tiến độ &amp; Phát hiện Lỗ hổng</h1>' +
      '<p class="page-subtitle">Toàn bộ dữ liệu được lưu tự động trên trình duyệt (localStorage). Không đánh dấu thành thạo chỉ vì mở bài đọc!</p></div>' +
      '<div class="row">' +
      '<button id="btn-export-data" type="button" class="btn btn-secondary btn-sm">↓ Sao lưu JSON</button>' +
      '<label class="btn btn-secondary btn-sm" style="margin:0">↑ Khôi phục<input id="input-import-data" type="file" accept=".json" class="hidden" /></label>' +
      '<button id="btn-reset-data" type="button" class="btn btn-danger btn-sm">Đặt lại tiến độ</button>' +
      '</div></div>' +

      '<div class="grid grid-4" style="margin-bottom:18px">' +
      '<div class="kpi-card"><span class="kpi-label">Hoàn thành chương</span><span class="kpi-value">' + sum.completionPct + '%</span><span class="kpi-foot">' + sum.readCount + ' đọc · ' + sum.passedCount + ' kiểm tra đạt</span></div>' +
      '<div class="kpi-card"><span class="kpi-label">Đã nắm vững (Mastered)</span><span class="kpi-value" style="color:var(--success)">' + sum.masteredCount + '/12</span><span class="kpi-foot">Cần Quiz ≥ 80% &amp; Practice ≥ 70%</span></div>' +
      '<div class="kpi-card"><span class="kpi-label">Chủ đề yếu (Weak)</span><span class="kpi-value" style="color:var(--danger)">' + sum.weakModules.length + '</span><span class="kpi-foot">' + sum.openWrongCount + ' câu làm sai chờ ôn</span></div>' +
      '<div class="kpi-card"><span class="kpi-label">Điểm TB kiểm tra</span><span class="kpi-value">' + (sum.avgScore10 !== null ? sum.avgScore10.toFixed(1) : '—') + '</span><span class="kpi-foot">' + sum.totalPracticed + ' câu luyện tập đã làm</span></div>' +
      '</div>' +

      '<div class="grid grid-2" style="margin-bottom:18px">' +
      '<div class="card"><h2 style="margin-bottom:12px">Mức độ nắm vững theo 12 Module</h2>' + barRows + '</div>' +
      '<div class="stack">' +
      '<div class="card"><h2 style="margin-bottom:10px">Biểu đồ điểm Thi thử (mục tiêu 7.0+)</h2>' + trendSvg + '</div>' +
      '<div class="card"><h2 style="margin-bottom:10px">Thống kê luyện tập theo dạng &amp; độ khó</h2>' +
      '<div class="grid grid-3" style="text-align:center">' +
      '<div class="callout" style="margin:0"><div class="small muted">Trắc nghiệm</div><strong>' + ps.byType.mcq.c + '/' + ps.byType.mcq.a + '</strong></div>' +
      '<div class="callout" style="margin:0"><div class="small muted">Tính toán</div><strong>' + ps.byType.calc.c + '/' + ps.byType.calc.a + '</strong></div>' +
      '<div class="callout" style="margin:0"><div class="small muted">Tự luận đạt 7+</div><strong>' + ps.byType.essay.c + '/' + ps.byType.essay.a + '</strong></div>' +
      '</div>' +
      '<div class="grid grid-3" style="text-align:center;margin-top:8px">' +
      '<div class="small muted">Level 1: <strong>' + ps.byLevel[1].c + '/' + ps.byLevel[1].a + '</strong></div>' +
      '<div class="small muted">Level 2: <strong>' + ps.byLevel[2].c + '/' + ps.byLevel[2].a + '</strong></div>' +
      '<div class="small muted">Level 3: <strong>' + ps.byLevel[3].c + '/' + ps.byLevel[3].a + '</strong></div>' +
      '</div></div></div></div>' +

      '<div class="card"><h2 style="margin-bottom:8px">Lịch sử học tập (20 hoạt động gần nhất)</h2>' + historyHtml + '</div>';

    el.querySelector('#btn-export-data').addEventListener('click', function () {
      var blob = new Blob([store.exportJSON()], { type: 'application/json' });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = 'etricslab-progress-backup.json';
      a.click();
      URL.revokeObjectURL(url);
      window.Etrics.app.toast('Đã tải xuống file sao lưu tiến độ!');
    });

    el.querySelector('#input-import-data').addEventListener('change', function (e) {
      var file = e.target.files[0];
      if (!file) return;
      var reader = new FileReader();
      reader.onload = function () {
        try {
          store.importJSON(reader.result);
          window.Etrics.app.refreshChrome();
          window.Etrics.app.toast('Đã khôi phục tiến độ học tập thành công!');
          renderProgress(el);
        } catch (err) {
          window.Etrics.app.toast('File sao lưu không hợp lệ!');
        }
      };
      reader.readAsText(file);
    });

    el.querySelector('#btn-reset-data').addEventListener('click', function () {
      if (!confirm('Bạn chắc chắn muốn xóa toàn bộ tiến độ học tập đã lưu trên trình duyệt này?')) return;
      store.resetAll();
      window.Etrics.app.refreshChrome();
      window.Etrics.app.toast('Đã đặt lại toàn bộ tiến độ học tập.');
      renderProgress(el);
    });
  }

  window.Etrics.viewsTools = {
    renderTutor: renderTutor,
    renderFlashcards: renderFlashcards,
    renderProgress: renderProgress
  };
})();
