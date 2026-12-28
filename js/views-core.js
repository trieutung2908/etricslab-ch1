/* =========================================================
   Core Views: Dashboard · Learning Path · Lesson Detail
   ========================================================= */
(function () {
  window.Etrics = window.Etrics || {};
  var esc = window.Etrics.util.esc;

  function statusBadge(st) {
    if (st.status === 'mastered') return '<span class="badge badge-success">✓ Đã nắm vững</span>';
    if (st.status === 'passed') return '<span class="badge badge-slide">Đạt cơ bản</span>';
    if (st.status === 'weak') return '<span class="badge badge-danger">⚠ Cần củng cố</span>';
    if (st.status === 'in_progress') return '<span class="badge badge-supp">' + esc(st.label) + '</span>';
    return '<span class="badge badge-neutral">Chưa bắt đầu</span>';
  }

  function svgDonut(pct, size, stroke, color, bg) {
    var r = (size - stroke) / 2;
    var c = 2 * Math.PI * r;
    var off = c * (1 - Math.max(0, Math.min(100, pct)) / 100);
    return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 ' + size + ' ' + size + '">' +
      '<circle cx="' + (size / 2) + '" cy="' + (size / 2) + '" r="' + r + '" fill="none" stroke="' + (bg || 'rgba(255,255,255,0.22)') + '" stroke-width="' + stroke + '"/>' +
      '<circle cx="' + (size / 2) + '" cy="' + (size / 2) + '" r="' + r + '" fill="none" stroke="' + (color || '#34d399') + '" stroke-width="' + stroke + '" stroke-linecap="round" stroke-dasharray="' + c.toFixed(1) + '" stroke-dashoffset="' + off.toFixed(1) + '" transform="rotate(-90 ' + (size / 2) + ' ' + (size / 2) + ')"/>' +
      '<text x="50%" y="54%" text-anchor="middle" font-size="' + Math.round(size * 0.22) + '" font-weight="750" fill="currentColor">' + pct + '%</text>' +
      '</svg>';
  }

  /* ---------- 1. DASHBOARD ---------- */
  function renderDashboard(el) {
    var store = window.Etrics.store;
    var mods = window.Etrics.curriculum.modules;
    var sum = store.getOverallSummary();
    var dueCount = store.getDueFlashcardIds(window.Etrics.flashcards.all).length;
    var state = store.getState();

    // Determine recommended next module
    var nextMod = mods[0];
    if (sum.weakModules.length > 0) {
      nextMod = mods.find(function (m) { return m.id === sum.weakModules[0].moduleId; }) || mods[0];
    } else {
      var firstNotPassed = sum.statuses.find(function (s) { return s.status !== 'mastered' && s.status !== 'passed'; });
      if (firstNotPassed) nextMod = mods.find(function (m) { return m.id === firstNotPassed.moduleId; }) || mods[0];
    }

    var recentHtml = state.activityLog.slice(0, 6).map(function (item) {
      var d = new Date(item.date);
      var timeStr = d.toLocaleDateString('vi-VN') + ' ' + d.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
      return '<div class="timeline-item"><span class="timeline-dot"></span><div><div><strong>' + esc(item.title) + '</strong>' + (item.detail ? ' <span class="muted">· ' + esc(item.detail) + '</span>' : '') + '</div><div class="small muted">' + timeStr + '</div></div></div>';
    }).join('') || '<p class="muted small" style="margin:0">Chưa có hoạt động nào. Mở <a href="#lesson/m1">Module 1</a> để bắt đầu hành trình từ con số 0 nhé!</p>';

    var weakListHtml = sum.weakModules.length
      ? sum.weakModules.map(function (w) {
          var m = mods.find(function (x) { return x.id === w.moduleId; });
          return '<div class="row-between" style="padding:8px 0;border-bottom:1px solid var(--border)"><div><strong>M' + m.num + ': ' + esc(m.titleVi) + '</strong><div class="small muted">Điểm tổng hợp: ' + (w.combinedScore !== null ? w.combinedScore + '%' : '—') + '</div></div><a href="#lesson/' + m.id + '" class="btn btn-sm btn-danger">Ôn lại</a></div>';
        }).join('')
      : '<p class="small muted" style="margin:0">Chưa phát hiện module yếu nào (hệ thống tự cập nhật ngay sau khi bạn làm kiểm tra hoặc luyện tập).</p>';

    var masteredListHtml = sum.masteredModules.length
      ? '<div class="row">' + sum.masteredModules.map(function (w) {
          var m = mods.find(function (x) { return x.id === w.moduleId; });
          return '<span class="badge badge-success">✓ M' + m.num + ': ' + esc(m.titleVi) + '</span>';
        }).join('') + '</div>'
      : '<p class="small muted" style="margin:0">Chưa có module nào đạt mức <em>Đã nắm vững</em> (cần kiểm tra cuối module ≥ 80% và luyện tập ≥ 70% — chỉ đọc bài sẽ không được tính là thành thạo!).</p>';

    el.innerHTML =
      '<div class="hero-banner">' +
      '<div>' +
      '<span class="hero-eyebrow">Etrics_Chap1.pptx · Bùi Dương Hải (NEU)</span>' +
      '<h1>Học Kinh tế lượng từ con số 0 — Hiểu bản chất, vững điểm thi 7–8+</h1>' +
      '<p>Lộ trình 12 module được sắp xếp đúng thứ tự 29 slide gốc. Mọi kiến thức nền tảng mở rộng đều gắn nhãn <strong>Bổ trợ</strong> rõ ràng, đi kèm mô phỏng trực quan, AI Gia sư và bài tập có biến thể không giới hạn.</p>' +
      '<div class="row hero-actions">' +
      '<a href="#lesson/' + nextMod.id + '" class="btn btn-white btn-lg">Tiếp tục: M' + nextMod.num + ' — ' + esc(nextMod.titleVi) + ' →</a>' +
      '<a href="#path" class="btn btn-outline-white">Xem cả 12 module</a>' +
      '</div></div>' +
      '<div class="hero-ring-box" style="color:#fff">' +
      svgDonut(sum.completionPct, 96, 9, '#34d399', 'rgba(255,255,255,0.22)') +
      '<div class="hero-ring-meta"><strong>Tiến độ Chương 1</strong><span>Đã đọc: ' + sum.readCount + '/12 bài</span><span>Kiểm tra đạt: ' + sum.passedCount + '/12</span><span>Nắm vững: ' + sum.masteredCount + '/12</span></div>' +
      '</div></div>' +

      '<div class="grid grid-4" style="margin-bottom:18px">' +
      '<div class="kpi-card"><span class="kpi-label">Tổng số module</span><span class="kpi-value">' + sum.totalModules + '</span><span class="kpi-foot">Chương 1: Introduction (29 slides)</span></div>' +
      '<div class="kpi-card"><span class="kpi-label">Bài giảng đã đọc</span><span class="kpi-value">' + sum.readCount + '<span style="font-size:1rem;color:var(--text-muted)">/12</span></span><span class="kpi-foot">Hoàn thành chương: ' + sum.completionPct + '%</span></div>' +
      '<div class="kpi-card"><span class="kpi-label">Điểm TB kiểm tra</span><span class="kpi-value">' + (sum.avgScore10 !== null ? sum.avgScore10.toFixed(1) + '/10' : '—') + '</span><span class="kpi-foot">' + (sum.avgQuizPct !== null ? 'Tỷ lệ đúng TB: ' + sum.avgQuizPct + '%' : 'Chưa làm bài kiểm tra nào') + '</span></div>' +
      '<div class="kpi-card"><span class="kpi-label">Số câu đã luyện</span><span class="kpi-value">' + sum.totalPracticed + '</span><span class="kpi-foot">' + (sum.practiceAccuracy !== null ? 'Độ chính xác: ' + sum.practiceAccuracy + '%' : 'Thử làm ở mục Luyện tập') + ' · SRS đến hạn: ' + dueCount + '</span></div>' +
      '</div>' +

      '<div class="grid grid-2" style="margin-bottom:18px">' +
      '<div class="card"><div class="row-between" style="margin-bottom:10px"><h2>🔴 Chủ đề cần củng cố</h2><a href="#practice" class="small">Luyện tập ngay →</a></div>' + weakListHtml + '</div>' +
      '<div class="card"><div class="row-between" style="margin-bottom:10px"><h2>🟢 Chủ đề đã nắm vững</h2><a href="#progress" class="small">Chi tiết tiến độ →</a></div>' + masteredListHtml + '</div>' +
      '</div>' +

      '<div class="grid grid-2">' +
      '<div class="card"><h2 style="margin-bottom:10px">⚡ Hành động nhanh hôm nay</h2><div class="grid grid-2">' +
      '<a href="#tutor" class="card card-compact card-hover" style="text-decoration:none;color:inherit"><div style="font-weight:700;color:var(--primary)">🤖 AI Gia sư cá nhân</div><div class="small muted">Học từ đầu, giải thích dễ hiểu, gợi ý Socratic từng bước.</div></a>' +
      '<a href="#flashcards" class="card card-compact card-hover" style="text-decoration:none;color:inherit"><div style="font-weight:700;color:var(--warning)">🃏 Flashcards (SRS)</div><div class="small muted">' + dueCount + ' thẻ đến hạn · ' + sum.openWrongCount + ' câu làm sai chờ ôn.</div></a>' +
      '<a href="#practice" class="card card-compact card-hover" style="text-decoration:none;color:inherit"><div style="font-weight:700;color:var(--success)">🎯 Luyện tập 3 dạng</div><div class="small muted">Trắc nghiệm, Tính toán (đổi số mới), Tự luận chấm điểm.</div></a>' +
      '<a href="#exam" class="card card-compact card-hover" style="text-decoration:none;color:inherit"><div style="font-weight:700;color:var(--purple)">⏱️ Thi thử Chương 1</div><div class="small muted">Mô phỏng đề tổng hợp có bấm giờ &amp; chấm điểm thang 10.</div></a>' +
      '</div></div>' +
      '<div class="card"><div class="row-between" style="margin-bottom:8px"><h2>🕒 Lịch sử học tập gần đây</h2><a href="#progress" class="small">Xem tất cả →</a></div>' + recentHtml + '</div>' +
      '</div>';
  }

  /* ---------- 2. LEARNING PATH ---------- */
  function renderLearningPath(el) {
    var cur = window.Etrics.curriculum;
    var store = window.Etrics.store;
    var groups = [];
    cur.modules.forEach(function (m) {
      if (groups.indexOf(m.group) === -1) groups.push(m.group);
    });

    var groupsHtml = groups.map(function (grp) {
      var list = cur.modules.filter(function (m) { return m.group === grp; });
      return '<div style="margin-bottom:24px"><h2 style="margin-bottom:12px">' + esc(grp) + '</h2>' +
        '<div class="grid grid-3">' +
        list.map(function (m) {
          var st = store.getModuleStatus(m.id);
          var numClass = st.status === 'mastered' ? 'mastered' : (st.status === 'weak' ? 'weak' : '');
          var pct = st.quiz ? st.quiz.bestScore : (st.read ? 30 : 0);
          var fillClass = st.status === 'mastered' ? 'success' : (st.status === 'weak' ? 'danger' : '');
          return '<div class="card card-hover module-card">' +
            '<div class="row-between">' +
            '<div class="row"><span class="module-num ' + numClass + '">M' + m.num + '</span><span class="badge badge-slide">' + esc(m.slides) + '</span></div>' +
            statusBadge(st) +
            '</div>' +
            '<div><h3 style="margin:0">' + esc(m.titleVi) + '</h3><div class="small muted">' + esc(m.title) + '</div></div>' +
            '<p class="small" style="margin:0;flex:1">' + esc(m.summary) + '</p>' +
            '<div><div class="row-between small muted" style="margin-bottom:4px"><span>' + esc(m.difficulty) + ' · ~' + m.estMin + ' phút</span><span>' + (st.quiz ? 'Điểm quiz: ' + st.quiz.bestScore + '%' : (st.read ? 'Đã đọc bài' : '0%')) + '</span></div>' +
            '<div class="progress-track"><div class="progress-fill ' + fillClass + '" style="width:' + pct + '%"></div></div></div>' +
            '<div class="row" style="margin-top:2px">' +
            '<a href="#lesson/' + m.id + '" class="btn btn-primary btn-sm" style="flex:1">' + (st.read ? 'Xem lại bài' : 'Bắt đầu học') + '</a>' +
            '<a href="#practice?module=' + m.id + '" class="btn btn-secondary btn-sm">Luyện tập</a>' +
            '</div></div>';
        }).join('') + '</div></div>';
    }).join('');

    var roadmapHtml = cur.chapters.map(function (ch) {
      return '<div class="chapter-roadmap-item ' + (ch.status === 'active' ? 'active' : '') + '">' +
        '<span class="badge ' + (ch.status === 'active' ? 'badge-slide' : 'badge-neutral') + '">Ch. ' + ch.number + '</span>' +
        '<div><div><strong>' + esc(ch.title) + '</strong></div><div class="small muted">' + esc(ch.note) + '</div></div></div>';
    }).join('');

    el.innerHTML =
      '<div class="page-header"><div><h1>Lộ trình học Chapter 1: Introduction</h1>' +
      '<p class="page-subtitle">12 module được sắp xếp đúng theo thứ tự file <strong>Etrics_Chap1.pptx</strong>. Quy tắc nắm vững: bạn phải đạt <strong>≥ 80% kiểm tra cuối module</strong> và luyện tập đạt <strong>≥ 70%</strong> mới được đánh dấu <em>Đã nắm vững</em>.</p></div>' +
      '<a href="#exam" class="btn btn-soft">Thi thử tổng hợp →</a></div>' +
      groupsHtml +
      '<div class="card"><h2 style="margin-bottom:6px">Lộ trình toàn khóa học (Slide 4 — Sẵn sàng mở rộng)</h2>' +
      '<p class="small muted" style="margin-bottom:12px">Cấu trúc dữ liệu của website được tách riêng để dễ dàng bổ sung Chương 2–7 khi bạn cung cấp thêm slide.</p>' +
      '<div class="grid grid-3">' + roadmapHtml + '</div></div>';
  }

  /* ---------- 3. LESSON DETAIL (9-step pedagogical flow) ---------- */
  function renderLessonDetail(el, moduleId) {
    var cur = window.Etrics.curriculum;
    var store = window.Etrics.store;
    var mod = cur.modules.find(function (m) { return m.id === moduleId; }) || cur.modules[0];
    var lesson = cur.lessons[mod.id];
    var st = store.getModuleStatus(mod.id);
    var idx = cur.modules.findIndex(function (m) { return m.id === mod.id; });
    var prevMod = idx > 0 ? cur.modules[idx - 1] : null;
    var nextMod = idx < cur.modules.length - 1 ? cur.modules[idx + 1] : null;

    var tocItems = lesson.steps.map(function (s) {
      return '<a class="toc-link" data-scroll="step-' + s.num + '"><span class="toc-num">' + s.num + '</span><span>' + esc(s.title.split(':')[0]) + '</span></a>';
    }).join('') +
      '<a class="toc-link" data-scroll="step-terms"><span class="toc-num">A</span><span>Thuật ngữ tiếng Anh</span></a>' +
      (mod.widget ? '<a class="toc-link" data-scroll="step-widget"><span class="toc-num">✦</span><span>Mô phỏng tương tác</span></a>' : '') +
      '<a class="toc-link" data-scroll="step-9"><span class="toc-num">9</span><span>Kiểm tra cuối module</span></a>';

    var stepsHtml = lesson.steps.map(function (s) {
      var badge = s.tag === 'slide'
        ? '<span class="badge badge-slide">Nội dung slide · ' + esc(s.source) + '</span>'
        : '<span class="badge badge-supp">' + (s.source && s.source !== 'Bổ trợ nền tảng' ? 'Bổ trợ nền tảng · ' + esc(s.source) : 'Bổ trợ nền tảng') + '</span>';
      return '<section id="step-' + s.num + '" class="lesson-section">' +
        '<div class="lesson-section-head"><div class="step-title-wrap"><span class="step-circle">' + s.num + '</span><h2 style="margin:0">' + esc(s.title) + '</h2></div>' + badge + '</div>' +
        '<div>' + s.html + '</div></section>';
    }).join('');

    var termsHtml = '<section id="step-terms" class="lesson-section">' +
      '<div class="lesson-section-head"><div class="step-title-wrap"><span class="step-circle" style="background:var(--purple)">A</span><h2 style="margin:0">Giải thích thuật ngữ tiếng Anh</h2></div><span class="badge badge-purple">' + lesson.terms.length + ' thuật ngữ</span></div>' +
      '<div class="vocab-grid">' +
      lesson.terms.map(function (t) {
        return '<div class="vocab-card"><div class="vocab-en">' + esc(t.en) + '</div><div class="vocab-vi">' + esc(t.vi) + '</div><div class="vocab-note">' + esc(t.note) + '</div></div>';
      }).join('') + '</div></section>';

    var widgetHtml = mod.widget
      ? '<section id="step-widget" class="lesson-section"><div class="lesson-section-head"><div class="step-title-wrap"><span class="step-circle" style="background:#059669">✦</span><h2 style="margin:0">Mô phỏng tương tác giúp hiểu bản chất</h2></div><span class="badge badge-success">Thực hành trực quan</span></div><div id="lesson-widget-mount"></div></section>'
      : '';

    var quizQs = (lesson.quizIds || []).map(function (qid) { return window.Etrics.questions.getById(qid); }).filter(Boolean);
    var quizHtml = '<section id="step-9" class="lesson-section">' +
      '<div class="lesson-section-head"><div class="step-title-wrap"><span class="step-circle">9</span><h2 style="margin:0">Kiểm tra cuối Module ' + mod.num + ' (xác nhận đã hiểu)</h2></div>' +
      (st.quiz ? '<span class="badge ' + (st.quiz.bestScore >= 70 ? 'badge-success' : 'badge-danger') + '">Điểm cao nhất: ' + st.quiz.bestScore + '% (' + st.quiz.attempts + ' lần)</span>' : '<span class="badge badge-neutral">Chưa làm</span>') +
      '</div>' +
      '<p class="small muted">Trả lời đúng ≥ 70% để vượt qua kiểm tra module; đạt ≥ 80% (kèm luyện tập tốt) để được đánh dấu <strong>Đã nắm vững</strong>.</p>' +
      '<div id="module-quiz-area">' +
      quizQs.map(function (q, qi) {
        return '<div class="card card-compact" style="margin-bottom:12px" data-qid="' + q.id + '">' +
          '<div style="font-weight:650;margin-bottom:8px">Câu ' + (qi + 1) + ' (Lv' + q.level + '): ' + esc(q.prompt) + '</div>' +
          '<div class="option-list">' +
          q.options.map(function (opt, oi) {
            return '<button type="button" class="option-item js-mq-opt" data-qi="' + qi + '" data-oi="' + oi + '"><span class="option-key">' + String.fromCharCode(65 + oi) + '</span><span>' + esc(opt) + '</span></button>';
          }).join('') +
          '</div><div class="js-mq-fb"></div></div>';
      }).join('') +
      '</div>' +
      '<div class="row-between" style="margin-top:14px">' +
      '<button id="btn-submit-mquiz" type="button" class="btn btn-primary">Nộp bài &amp; Chấm điểm</button>' +
      '<button id="btn-mark-read" type="button" class="btn ' + (st.read ? 'btn-success' : 'btn-secondary') + '">' + (st.read ? '✓ Đã đọc xong bài giảng (Nhấn để bỏ)' : 'Đánh dấu đã đọc bài giảng') + '</button>' +
      '</div>' +
      '<div id="mquiz-summary" style="margin-top:12px"></div>' +
      '</section>';

    el.innerHTML =
      '<div class="page-header">' +
      '<div><div class="row" style="margin-bottom:6px"><a href="#path" class="small">← Lộ trình</a><span class="badge badge-slide">Module ' + mod.num + ' · ' + esc(mod.slides) + '</span>' + statusBadge(st) + '</div>' +
      '<h1>' + esc(mod.titleVi) + '</h1>' +
      '<p class="page-subtitle">' + esc(mod.title) + ' — ' + esc(mod.summary) + '</p></div>' +
      '<div class="row">' +
      '<a href="#tutor?module=' + mod.id + '" class="btn btn-soft btn-sm">Hỏi AI Gia sư bài này</a>' +
      '<a href="#practice?module=' + mod.id + '" class="btn btn-secondary btn-sm">Luyện thêm bài tập</a>' +
      '</div></div>' +
      '<div class="callout callout-info" style="margin-bottom:18px"><strong>Minh bạch nguồn kiến thức:</strong> ' + esc(lesson.officialNote) + '</div>' +
      '<div class="lesson-layout">' +
      '<aside class="lesson-toc no-print"><div class="lesson-toc-title">Mục lục 9 bước</div>' + tocItems + '</aside>' +
      '<div>' + termsHtml + widgetHtml + stepsHtml + quizHtml +
      '<div class="row-between no-print" style="margin-top:20px">' +
      (prevMod ? '<a href="#lesson/' + prevMod.id + '" class="btn btn-secondary">← M' + prevMod.num + ': ' + esc(prevMod.titleVi) + '</a>' : '<span></span>') +
      (nextMod ? '<a href="#lesson/' + nextMod.id + '" class="btn btn-primary">Tiếp theo: M' + nextMod.num + ': ' + esc(nextMod.titleVi) + ' →</a>' : '<a href="#exam" class="btn btn-success">Vào Thi thử Chương 1 →</a>') +
      '</div></div></div>';

    // Mount interactive widget if present
    if (mod.widget) {
      window.Etrics.widgets.render(mod.widget, el.querySelector('#lesson-widget-mount'));
    }

    // Smooth TOC scrolling
    el.querySelectorAll('.toc-link').forEach(function (a) {
      a.addEventListener('click', function () {
        var target = el.querySelector('#' + a.dataset.scroll);
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });

    // Hint toggles
    el.querySelectorAll('.js-toggle-hint').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var panel = el.querySelector('#' + btn.dataset.target);
        if (!panel) return;
        panel.classList.toggle('hidden');
        btn.textContent = panel.classList.contains('hidden') ? 'Hiện gợi ý từng bước' : 'Ẩn gợi ý';
      });
    });

    // Mark read button (distinct from mastery!)
    var readBtn = el.querySelector('#btn-mark-read');
    readBtn.addEventListener('click', function () {
      var nowRead = !store.getState().lessonsRead[mod.id];
      store.markLessonRead(mod.id, nowRead);
      window.Etrics.app.refreshChrome();
      window.Etrics.app.toast(nowRead ? 'Đã đánh dấu đã đọc. Hãy làm bài kiểm tra để được ghi nhận thành thạo!' : 'Đã bỏ đánh dấu đã đọc.');
      readBtn.className = 'btn ' + (nowRead ? 'btn-success' : 'btn-secondary');
      readBtn.textContent = nowRead ? '✓ Đã đọc xong bài giảng (Nhấn để bỏ)' : 'Đánh dấu đã đọc bài giảng';
    });

    // Checkpoint quiz logic
    var selections = {};
    el.querySelectorAll('.js-mq-opt').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var qi = btn.dataset.qi;
        var oi = parseInt(btn.dataset.oi, 10);
        selections[qi] = oi;
        el.querySelectorAll('.js-mq-opt[data-qi="' + qi + '"]').forEach(function (b) { b.classList.remove('selected'); });
        btn.classList.add('selected');
      });
    });

    el.querySelector('#btn-submit-mquiz').addEventListener('click', function () {
      if (Object.keys(selections).length < quizQs.length) {
        window.Etrics.app.toast('Bạn hãy chọn đáp án cho tất cả ' + quizQs.length + ' câu trước khi nộp nhé!');
        return;
      }
      var correct = 0;
      quizQs.forEach(function (q, qi) {
        var chosen = selections[qi];
        var isRight = chosen === q.answer;
        if (isRight) correct += 1;
        var card = el.querySelector('[data-qid="' + q.id + '"]');
        card.querySelectorAll('.js-mq-opt').forEach(function (b) {
          var bi = parseInt(b.dataset.oi, 10);
          b.disabled = true;
          b.classList.remove('selected');
          if (bi === q.answer) b.classList.add('correct');
          else if (bi === chosen && !isRight) b.classList.add('wrong');
        });
        card.querySelector('.js-mq-fb').innerHTML =
          '<div class="callout ' + (isRight ? 'callout-success' : 'callout-danger') + '" style="margin-bottom:0">' +
          '<strong>' + (isRight ? '✓ Chính xác!' : '✗ Chưa đúng — Đáp án đúng là ' + String.fromCharCode(65 + q.answer) + '.') + '</strong><br/>' +
          '<span class="small">' + esc(q.whyCorrect) + '</span>' +
          (!isRight && q.whyWrong[chosen] ? '<div class="small" style="margin-top:4px"><em>Vì sao phương án bạn chọn sai:</em> ' + esc(q.whyWrong[chosen]) + '</div>' : '') +
          '</div>';

        store.recordPracticeAttempt({
          qId: q.id, moduleId: mod.id, type: 'mcq', level: q.level, isCorrect: isRight,
          prompt: q.prompt, correctAnswer: q.options[q.answer], userAnswer: q.options[chosen], explanation: q.whyCorrect
        });
      });

      var res = store.recordModuleQuiz(mod.id, correct, quizQs.length);
      var sumEl = el.querySelector('#mquiz-summary');
      sumEl.innerHTML = '<div class="callout ' + (res.lastScore >= 70 ? 'callout-success' : 'callout-danger') + '">' +
        '<strong>Kết quả: ' + correct + '/' + quizQs.length + ' câu đúng (' + res.lastScore + '%)</strong> — ' +
        (res.lastScore >= 80 ? 'Xuất sắc! Bạn đã nắm rất chắc bài này.' : (res.lastScore >= 70 ? 'Đạt yêu cầu cơ bản! Luyện thêm vài câu ở trang Practice để đạt Đã nắm vững.' : 'Bạn nên xem lại phần lý thuyết và câu làm sai (đã tự động thêm vào Flashcards!).')) +
        ' <button type="button" class="btn btn-sm btn-secondary" id="btn-retry-mquiz" style="margin-left:8px">Làm lại quiz</button></div>';
      el.querySelector('#btn-retry-mquiz').addEventListener('click', function () {
        renderLessonDetail(el, mod.id);
        setTimeout(function () {
          var s9 = el.querySelector('#step-9');
          if (s9) s9.scrollIntoView({ behavior: 'smooth' });
        }, 50);
      });
      window.Etrics.app.refreshChrome();
    });
  }

  window.Etrics.viewsCore = {
    renderDashboard: renderDashboard,
    renderLearningPath: renderLearningPath,
    renderLessonDetail: renderLessonDetail,
    svgDonut: svgDonut,
    statusBadge: statusBadge
  };
})();
