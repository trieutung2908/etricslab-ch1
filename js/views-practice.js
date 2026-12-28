/* =========================================================
   Practice Hub (MCQ / Calculation Variants / Essay Rubric)
   + Exam Simulation (Timed Mixed Blueprint)
   ========================================================= */
(function () {
  window.Etrics = window.Etrics || {};
  var esc = window.Etrics.util.esc;

  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }

  /* ---------- 4. PRACTICE HUB ---------- */
  function renderPractice(el, params) {
    var tab = (params && params.tab) || 'mcq';
    var modFilter = (params && params.module) || 'all';
    var levelFilter = 'all';

    function drawShell() {
      var modOptions = '<option value="all">Tất cả 12 module</option>' +
        window.Etrics.curriculum.modules.map(function (m) {
          return '<option value="' + m.id + '"' + (modFilter === m.id ? ' selected' : '') + '>M' + m.num + ': ' + esc(m.titleVi) + '</option>';
        }).join('');

      el.innerHTML =
        '<div class="page-header"><div><h1>Hệ thống Luyện tập (Không giới hạn)</h1>' +
        '<p class="page-subtitle">Gồm đủ 3 dạng: Trắc nghiệm giải thích từng đáp án sai, Tính toán tự sinh số liệu mới mỗi lần làm, và Tự luận chấm theo thang điểm rubric.</p></div>' +
        '<div class="row">' +
        '<select id="prac-mod" class="select" style="width:auto;min-width:200px">' + modOptions + '</select>' +
        '<select id="prac-lvl" class="select" style="width:auto"><option value="all">Mọi độ khó</option><option value="1">Level 1: Cơ bản</option><option value="2">Level 2: Vận dụng</option><option value="3">Level 3: Vận dụng cao</option></select>' +
        '</div></div>' +
        '<div class="tabs">' +
        '<button type="button" class="tab-btn ' + (tab === 'mcq' ? 'active' : '') + '" data-tab="mcq">A. Trắc nghiệm (4 đáp án)</button>' +
        '<button type="button" class="tab-btn ' + (tab === 'calc' ? 'active' : '') + '" data-tab="calc">B. Bài tập tính toán (Đổi số mới)</button>' +
        '<button type="button" class="tab-btn ' + (tab === 'essay' ? 'active' : '') + '" data-tab="essay">C. Bài tập tự luận (AI chấm Rubric)</button>' +
        '</div>' +
        '<div id="prac-body"></div>';

      el.querySelectorAll('.tab-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
          tab = btn.dataset.tab;
          drawShell();
        });
      });
      el.querySelector('#prac-mod').addEventListener('change', function (e) { modFilter = e.target.value; mountTab(); });
      el.querySelector('#prac-lvl').addEventListener('change', function (e) { levelFilter = e.target.value; mountTab(); });
      mountTab();
    }

    function mountTab() {
      var body = el.querySelector('#prac-body');
      if (tab === 'mcq') mountMcq(body);
      else if (tab === 'calc') mountCalc(body);
      else mountEssay(body);
    }

    // A. MCQ with shuffled options + full explanation of right & ALL 3 wrong options
    function mountMcq(body) {
      var pool = window.Etrics.questions.mcq.filter(function (q) {
        return (modFilter === 'all' || q.moduleId === modFilter) &&
               (levelFilter === 'all' || String(q.level) === levelFilter);
      });
      if (!pool.length) {
        body.innerHTML = '<div class="card">Không có câu trắc nghiệm phù hợp bộ lọc này. Hãy chọn “Tất cả 12 module” hoặc “Mọi độ khó”.</div>';
        return;
      }
      var order = shuffle(pool);
      var ptr = 0;

      function showQ() {
        var q = order[ptr % order.length];
        var optItems = q.options.map(function (text, origIdx) {
          return { text: text, isRight: origIdx === q.answer, whyWrong: q.whyWrong[origIdx] };
        });
        optItems = shuffle(optItems);
        var answered = false;

        body.innerHTML =
          '<div class="card">' +
          '<div class="row-between" style="margin-bottom:10px">' +
          '<div class="row"><span class="badge badge-slide">' + q.moduleId.toUpperCase() + '</span><span class="badge badge-neutral">Level ' + q.level + '</span></div>' +
          '<span class="small muted">Câu ' + ((ptr % order.length) + 1) + '/' + order.length + ' (thứ tự &amp; đáp án tự trộn mỗi lần)</span>' +
          '</div>' +
          '<h3 style="font-size:1.12rem;margin-bottom:12px">' + esc(q.prompt) + '</h3>' +
          '<div class="option-list">' +
          optItems.map(function (o, i) {
            return '<button type="button" class="option-item js-p-opt" data-i="' + i + '"><span class="option-key">' + String.fromCharCode(65 + i) + '</span><div style="flex:1"><div>' + esc(o.text) + '</div><div class="option-explain hidden js-opt-exp"></div></div></button>';
          }).join('') +
          '</div>' +
          '<div id="p-mcq-fb"></div>' +
          '<div class="row-between" style="margin-top:14px">' +
          '<a href="#tutor?module=' + q.moduleId + '" class="btn btn-soft btn-sm">Chưa hiểu? Hỏi AI Gia sư</a>' +
          '<div class="row"><button id="p-mcq-next" type="button" class="btn btn-primary">Câu tiếp theo →</button></div>' +
          '</div></div>';

        body.querySelectorAll('.js-p-opt').forEach(function (btn) {
          btn.addEventListener('click', function () {
            if (answered) return;
            answered = true;
            var ci = parseInt(btn.dataset.i, 10);
            var picked = optItems[ci];
            var rightObj = optItems.find(function (x) { return x.isRight; });

            body.querySelectorAll('.js-p-opt').forEach(function (b, bi) {
              b.disabled = true;
              var item = optItems[bi];
              var expEl = b.querySelector('.js-opt-exp');
              expEl.classList.remove('hidden');
              if (item.isRight) {
                b.classList.add('correct');
                expEl.innerHTML = '<strong>✓ Đúng:</strong> ' + esc(q.whyCorrect);
              } else {
                if (bi === ci) b.classList.add('wrong');
                expEl.innerHTML = '<strong>✗ Sai:</strong> ' + esc(item.whyWrong);
              }
            });

            body.querySelector('#p-mcq-fb').innerHTML =
              '<div class="callout ' + (picked.isRight ? 'callout-success' : 'callout-danger') + '" style="margin-bottom:0">' +
              (picked.isRight ? '<strong>✓ Chính xác!</strong> Bạn đã hiểu đúng bản chất câu này.' : '<strong>✗ Chưa chính xác!</strong> Câu này đã được tự động thêm vào danh sách <em>Câu làm sai</em> trong Flashcards để nhắc bạn ôn lại.') +
              '</div>';

            window.Etrics.store.recordPracticeAttempt({
              qId: q.id, moduleId: q.moduleId, type: 'mcq', level: q.level, isCorrect: picked.isRight,
              prompt: q.prompt, correctAnswer: rightObj.text, userAnswer: picked.text, explanation: q.whyCorrect
            });
            window.Etrics.app.refreshChrome();
          });
        });

        body.querySelector('#p-mcq-next').addEventListener('click', function () {
          ptr += 1;
          showQ();
        });
      }
      showQ();
    }

    // B. Calculation with dynamic parameterized variants + hints + error diagnosis
    function mountCalc(body) {
      var pool = window.Etrics.questions.calcTemplates.filter(function (t) {
        return (modFilter === 'all' || t.moduleId === modFilter) &&
               (levelFilter === 'all' || String(t.level) === levelFilter);
      });
      if (!pool.length) {
        pool = window.Etrics.questions.calcTemplates;
        body.innerHTML = '<div class="callout callout-info" style="margin-bottom:12px">Bộ lọc hiện tại không có dạng tính toán riêng — hệ thống hiển thị toàn bộ ' + pool.length + ' dạng bài tập tính toán của Chương 1.</div><div id="calc-inner"></div>';
        body = body.querySelector('#calc-inner');
      }
      var ptr = 0;

      function showVariant() {
        var tpl = pool[ptr % pool.length];
        var v = tpl.generate();

        body.innerHTML =
          '<div class="card">' +
          '<div class="row-between" style="margin-bottom:10px">' +
          '<div class="row"><span class="badge badge-slide">' + tpl.moduleId.toUpperCase() + '</span><span class="badge badge-neutral">Level ' + tpl.level + '</span><span class="badge badge-purple">Biến thể số ngẫu nhiên</span></div>' +
          '<span class="small muted">' + esc(tpl.title) + '</span>' +
          '</div>' +
          '<p style="font-size:1.05rem;font-weight:600">' + esc(v.prompt) + '</p>' +
          '<div class="row" style="margin:12px 0">' +
          '<input id="calc-ans" class="input" type="number" step="any" placeholder="Nhập kết quả (VD: 2.5 hoặc -0.4)" style="max-width:260px" />' +
          (v.unit ? '<span class="muted small">' + esc(v.unit) + '</span>' : '') +
          '<button id="calc-check" type="button" class="btn btn-primary">Kiểm tra kết quả</button>' +
          '<button id="calc-hint-btn" type="button" class="btn btn-soft">Hiện gợi ý</button>' +
          '</div>' +
          '<div id="calc-hint" class="hint-panel hidden">' + esc(v.hint) + '</div>' +
          '<div id="calc-fb"></div>' +
          '<div class="row-between" style="margin-top:14px">' +
          '<button id="calc-regen" type="button" class="btn btn-secondary btn-sm">↻ Đổi số mới (cùng dạng)</button>' +
          '<button id="calc-next" type="button" class="btn btn-primary btn-sm">Dạng bài tiếp →</button>' +
          '</div></div>';

        body.querySelector('#calc-hint-btn').addEventListener('click', function () {
          body.querySelector('#calc-hint').classList.toggle('hidden');
        });
        body.querySelector('#calc-regen').addEventListener('click', showVariant);
        body.querySelector('#calc-next').addEventListener('click', function () { ptr += 1; showVariant(); });
        body.querySelector('#calc-check').addEventListener('click', function () {
          var raw = body.querySelector('#calc-ans').value.trim().replace(',', '.');
          if (raw === '' || isNaN(parseFloat(raw))) {
            window.Etrics.app.toast('Vui lòng nhập một con số hợp lệ!');
            return;
          }
          var val = parseFloat(raw);
          var ok = Math.abs(val - v.answer) <= v.tolerance;
          var stepsHtml = v.steps.map(function (st, i) {
            return '<div class="worked-step"><div class="worked-step-num">' + (i + 1) + '</div><div>' + esc(st) + '</div></div>';
          }).join('');
          body.querySelector('#calc-fb').innerHTML =
            '<div class="callout ' + (ok ? 'callout-success' : 'callout-danger') + '" style="margin-top:12px">' +
            '<strong>' + (ok ? '✓ Chính xác!' : '✗ Chưa đúng!') + '</strong> Kết quả của bạn: <strong>' + val + '</strong> · Đáp án đúng: <strong>' + v.answer + '</strong>' +
            (!ok ? '<div style="margin-top:6px">' + esc(v.diagnose(val)) + '</div>' : '') +
            '</div>' +
            '<div class="card card-compact" style="margin-top:10px"><strong>Hướng dẫn giải từng bước:</strong>' + stepsHtml + '</div>';

          window.Etrics.store.recordPracticeAttempt({
            qId: tpl.id, moduleId: tpl.moduleId, type: 'calc', level: tpl.level, isCorrect: ok,
            prompt: v.prompt, correctAnswer: String(v.answer), userAnswer: String(val), explanation: v.steps.join(' ')
          });
          window.Etrics.app.refreshChrome();
        });
      }
      showVariant();
    }

    // C. Essay with Rubric Evaluation & Feedback
    function mountEssay(body) {
      var list = window.Etrics.questions.essays.filter(function (e) {
        return (modFilter === 'all' || e.moduleId === modFilter) &&
               (levelFilter === 'all' || String(e.level) === levelFilter);
      });
      if (!list.length) list = window.Etrics.questions.essays;
      var ptr = 0;

      function showEssay() {
        var es = list[ptr % list.length];
        body.innerHTML =
          '<div class="card">' +
          '<div class="row-between" style="margin-bottom:8px">' +
          '<div class="row"><span class="badge badge-slide">' + es.moduleId.toUpperCase() + '</span><span class="badge badge-neutral">Level ' + es.level + '</span><span class="badge badge-purple">Chấm theo Rubric 10 điểm</span></div>' +
          '<span class="small muted">' + ((ptr % list.length) + 1) + '/' + list.length + ' · ' + esc(es.title) + '</span>' +
          '</div>' +
          '<p style="font-size:1.02rem;font-weight:600">' + esc(es.prompt) + '</p>' +
          '<textarea id="essay-input" class="textarea" rows="6" placeholder="Nhập lời giải/lập luận của bạn bằng tiếng Việt (hệ thống sẽ chấm điểm theo các ý chính và chỉ ra phần còn thiếu)..."></textarea>' +
          '<div class="small muted" style="margin:6px 0 12px"><em>Ghi chú minh bạch:</em> Chế độ offline sử dụng bộ đánh giá Rubric theo các luận điểm và ký hiệu chuẩn. Để chấm văn tự nhiên sâu hơn bằng LLM, xem hướng dẫn kết nối Backend Proxy an toàn trong README.</div>' +
          '<div class="row-between">' +
          '<div class="row"><button id="essay-grade" type="button" class="btn btn-primary">Chấm điểm bài tự luận</button><button id="essay-next" type="button" class="btn btn-secondary">Bài tự luận khác →</button></div>' +
          '</div>' +
          '<div id="essay-fb"></div></div>';

        body.querySelector('#essay-next').addEventListener('click', function () { ptr += 1; showEssay(); });
        body.querySelector('#essay-grade').addEventListener('click', function () {
          var text = body.querySelector('#essay-input').value.trim();
          if (text.length < 25) {
            window.Etrics.app.toast('Hãy viết ít nhất vài câu lập luận (≥ 25 ký tự) để hệ thống chấm công bằng nhé!');
            return;
          }
          var lower = text.toLowerCase();
          var totalScore = 0;
          var missing = [];
          var details = es.rubric.map(function (crit) {
            var hit = crit.keywords.some(function (kw) { return lower.indexOf(kw.toLowerCase()) !== -1; });
            if (hit) totalScore += crit.weight;
            else missing.push(crit.label);
            return '<div class="row-between" style="padding:7px 0;border-bottom:1px solid var(--border)">' +
              '<span>' + (hit ? '<strong style="color:var(--success)">✓</strong> ' : '<strong style="color:var(--danger)">✗</strong> ') + esc(crit.label) + '</span>' +
              '<span class="badge ' + (hit ? 'badge-success' : 'badge-danger') + '">' + (hit ? crit.weight : 0) + '/' + crit.weight + ' đ</span></div>';
          }).join('');
          totalScore = +totalScore.toFixed(1);

          body.querySelector('#essay-fb').innerHTML =
            '<div class="callout ' + (totalScore >= 7 ? 'callout-success' : 'callout-supp') + '" style="margin-top:14px">' +
            '<div class="row-between"><strong>Điểm lập luận ước lượng: ' + totalScore + ' / 10 điểm</strong><span class="badge ' + (totalScore >= 7 ? 'badge-success' : 'badge-supp') + '">' + (totalScore >= 8 ? 'Rất tốt' : (totalScore >= 7 ? 'Đạt mục tiêu 7+' : 'Cần bổ sung ý')) + '</span></div>' +
            '<div style="margin-top:8px">' + details + '</div>' +
            (missing.length ? '<div class="small" style="margin-top:8px"><strong>Phần còn thiếu:</strong> ' + esc(missing.join(' · ')) + '</div>' : '') +
            '</div>' +
            '<div class="callout callout-info" style="margin-top:10px"><strong>Đáp án mẫu tham khảo:</strong><br/>' + esc(es.modelAnswer) + '</div>';

          window.Etrics.store.recordEssayResult({
            id: 'es_' + Date.now(), qId: es.id, moduleId: es.moduleId, level: es.level,
            date: new Date().toISOString(), score10: totalScore, prompt: es.prompt, text: text, missing: missing
          });
          window.Etrics.app.refreshChrome();
        });
      }
      showEssay();
    }

    drawShell();
  }

  /* ---------- 5. EXAM SIMULATION ---------- */
  var activeTimer = null;

  function renderExam(el) {
    if (activeTimer) { clearInterval(activeTimer); activeTimer = null; }
    var hist = window.Etrics.store.getState().examHistory;

    function showLobby() {
      var histHtml = hist.length
        ? '<div class="table-scroll"><table class="data-table"><thead><tr><th>Ngày thi</th><th>Đề</th><th>Đúng</th><th>Điểm</th></tr></thead><tbody>' +
          hist.slice(0, 8).map(function (h) {
            return '<tr><td>' + new Date(h.date).toLocaleString('vi-VN') + '</td><td>' + esc(h.mode) + '</td><td>' + h.correct + '/' + h.totalQ + '</td><td><strong style="color:' + (h.score10 >= 7 ? 'var(--success)' : 'var(--danger)') + '">' + h.score10 + '/10</strong></td></tr>';
          }).join('') + '</tbody></table></div>'
        : '<p class="small muted" style="margin:0">Bạn chưa làm bài thi thử nào.</p>';

      el.innerHTML =
        '<div class="page-header"><div><h1>Phòng Thi thử Chapter 1 (Exam Simulation)</h1>' +
        '<p class="page-subtitle">Mô phỏng bài kiểm tra có bấm giờ, trộn câu hỏi trải đều cả 12 module, chấm điểm thang 10 và chỉ rõ mảng kiến thức yếu.</p></div></div>' +
        '<div class="grid grid-3" style="margin-bottom:20px">' +
        '<div class="card card-hover stack"><div><span class="badge badge-slide">Nhanh · 10 phút</span><h2 style="margin-top:8px">Kiểm tra ngắn (12 câu)</h2><p class="small muted">Mỗi module 1 câu cốt lõi — phù hợp ôn nhanh sau khi học xong Chương 1.</p></div><button class="btn btn-primary js-start-exam" data-n="12" data-min="10" data-label="Nhanh (12 câu)">Bắt đầu thi →</button></div>' +
        '<div class="card card-hover stack"><div><span class="badge badge-purple">Chuẩn · 20 phút</span><h2 style="margin-top:8px">Đề chuẩn giữa kỳ (20 câu)</h2><p class="small muted">Bao phủ lý thuyết, phân loại dữ liệu, N(μ,σ²), Unbiased/Efficient, CI và P-value.</p></div><button class="btn btn-primary js-start-exam" data-n="20" data-min="20" data-label="Chuẩn (20 câu)">Bắt đầu thi →</button></div>' +
        '<div class="card card-hover stack"><div><span class="badge badge-danger">Đầy đủ · 35 phút</span><h2 style="margin-top:8px">Tổng duyệt (36 câu)</h2><p class="small muted">Toàn bộ ngân hàng trắc nghiệm Chapter 1 — thử thách đạt mục tiêu 8.0+!</p></div><button class="btn btn-primary js-start-exam" data-n="36" data-min="35" data-label="Tổng duyệt (36 câu)">Bắt đầu thi →</button></div>' +
        '</div>' +
        '<div class="card"><h2 style="margin-bottom:10px">Lịch sử các lần thi thử</h2>' + histHtml + '</div>';

      el.querySelectorAll('.js-start-exam').forEach(function (btn) {
        btn.addEventListener('click', function () {
          startExam(parseInt(btn.dataset.n, 10), parseInt(btn.dataset.min, 10), btn.dataset.label);
        });
      });
    }

    function startExam(totalN, minutes, modeLabel) {
      var allQ = window.Etrics.questions.mcq;
      var chosen = [];
      if (totalN === 12) {
        // Stratified sampling: EXACTLY 1 question from each of the 12 modules!
        window.Etrics.curriculum.modules.forEach(function (m) {
          var pool = shuffle(allQ.filter(function (q) { return q.moduleId === m.id; }));
          if (pool.length) chosen.push(pool[0]);
        });
        chosen = shuffle(chosen);
      } else if (totalN < allQ.length) {
        // Balanced sampling: at least 1 per module first, then fill randomly
        var usedIds = {};
        window.Etrics.curriculum.modules.forEach(function (m) {
          var pool = shuffle(allQ.filter(function (q) { return q.moduleId === m.id; }));
          if (pool.length && chosen.length < totalN) {
            chosen.push(pool[0]);
            usedIds[pool[0].id] = true;
          }
        });
        var rest = shuffle(allQ.filter(function (q) { return !usedIds[q.id]; }));
        chosen = shuffle(chosen.concat(rest.slice(0, Math.max(0, totalN - chosen.length))));
      } else {
        chosen = shuffle(allQ).slice(0, allQ.length);
      }
      var paper = chosen.map(function (q) {
        var opts = shuffle(q.options.map(function (t, i) { return { text: t, isRight: i === q.answer, whyWrong: q.whyWrong[i] }; }));
        return { q: q, opts: opts, userPick: null };
      });
      var curIdx = 0;
      var secLeft = minutes * 60;
      var startSec = secLeft;

      function fmtTime(s) {
        var m = Math.floor(s / 60);
        var r = s % 60;
        return (m < 10 ? '0' : '') + m + ':' + (r < 10 ? '0' : '') + r;
      }

      function renderPaper() {
        var item = paper[curIdx];
        var navHtml = paper.map(function (p, i) {
          var cls = i === curIdx ? 'current' : (p.userPick !== null ? 'answered' : '');
          return '<button type="button" class="exam-q-pill ' + cls + ' js-eq-jump" data-i="' + i + '">' + (i + 1) + '</button>';
        }).join('');

        el.innerHTML =
          '<div class="page-header"><div><span class="badge badge-slide">' + esc(modeLabel) + '</span><h1 style="margin-top:4px">Câu ' + (curIdx + 1) + ' / ' + paper.length + '</h1></div>' +
          '<div class="row"><span id="exam-timer" class="exam-timer ' + (secLeft < 60 ? 'urgent' : '') + '">⏱ ' + fmtTime(secLeft) + '</span><button id="exam-submit" type="button" class="btn btn-success">Nộp bài</button></div></div>' +
          '<div class="lesson-layout" style="grid-template-columns:230px minmax(0,1fr)">' +
          '<aside class="card card-compact"><div class="small muted" style="margin-bottom:8px;font-weight:700">DANH SÁCH CÂU HỎI</div><div class="exam-nav-grid">' + navHtml + '</div><div class="small muted" style="margin-top:10px">Đã trả lời: <strong>' + paper.filter(function (p) { return p.userPick !== null; }).length + '/' + paper.length + '</strong></div></aside>' +
          '<div class="card">' +
          '<div class="row" style="margin-bottom:10px"><span class="badge badge-neutral">' + item.q.moduleId.toUpperCase() + '</span><span class="badge badge-neutral">Level ' + item.q.level + '</span></div>' +
          '<h3 style="font-size:1.12rem;margin-bottom:12px">' + esc(item.q.prompt) + '</h3>' +
          '<div class="option-list">' +
          item.opts.map(function (o, oi) {
            return '<button type="button" class="option-item js-eq-opt ' + (item.userPick === oi ? 'selected' : '') + '" data-oi="' + oi + '"><span class="option-key">' + String.fromCharCode(65 + oi) + '</span><span>' + esc(o.text) + '</span></button>';
          }).join('') +
          '</div>' +
          '<div class="row-between" style="margin-top:16px">' +
          '<button id="eq-prev" type="button" class="btn btn-secondary"' + (curIdx === 0 ? ' disabled' : '') + '>← Câu trước</button>' +
          (curIdx < paper.length - 1 ? '<button id="eq-next" type="button" class="btn btn-primary">Câu tiếp →</button>' : '<button id="eq-finish" type="button" class="btn btn-success">Hoàn tất &amp; Nộp bài</button>') +
          '</div></div></div>';

        el.querySelectorAll('.js-eq-jump').forEach(function (b) { b.addEventListener('click', function () { curIdx = parseInt(b.dataset.i, 10); renderPaper(); }); });
        el.querySelectorAll('.js-eq-opt').forEach(function (b) { b.addEventListener('click', function () { item.userPick = parseInt(b.dataset.oi, 10); renderPaper(); }); });
        el.querySelector('#eq-prev').addEventListener('click', function () { if (curIdx > 0) { curIdx--; renderPaper(); } });
        if (el.querySelector('#eq-next')) el.querySelector('#eq-next').addEventListener('click', function () { curIdx++; renderPaper(); });
        if (el.querySelector('#eq-finish')) el.querySelector('#eq-finish').addEventListener('click', finishExam);
        el.querySelector('#exam-submit').addEventListener('click', finishExam);
      }

      function finishExam() {
        if (activeTimer) { clearInterval(activeTimer); activeTimer = null; }
        var correct = 0;
        var byMod = {};
        paper.forEach(function (p) {
          var right = p.userPick !== null && p.opts[p.userPick].isRight;
          if (right) correct++;
          if (!byMod[p.q.moduleId]) byMod[p.q.moduleId] = { a: 0, c: 0 };
          byMod[p.q.moduleId].a++;
          if (right) byMod[p.q.moduleId].c++;
          window.Etrics.store.recordPracticeAttempt({
            qId: p.q.id, moduleId: p.q.moduleId, type: 'mcq', level: p.q.level, isCorrect: right,
            prompt: p.q.prompt,
            correctAnswer: p.opts.find(function (x) { return x.isRight; }).text,
            userAnswer: p.userPick !== null ? p.opts[p.userPick].text : '(Chưa trả lời)',
            explanation: p.q.whyCorrect
          });
        });
        var score10 = +((correct / paper.length) * 10).toFixed(1);
        window.Etrics.store.recordExamResult({
          id: 'ex_' + Date.now(), date: new Date().toISOString(), mode: modeLabel,
          durationSec: startSec - secLeft, totalQ: paper.length, correct: correct, score10: score10, byModule: byMod
        });
        window.Etrics.app.refreshChrome();

        var modBreakdown = Object.keys(byMod).sort().map(function (mid) {
          var d = byMod[mid];
          var pct = Math.round((d.c / d.a) * 100);
          return '<div class="bar-row"><div class="bar-label">' + mid.toUpperCase() + '</div><div class="progress-track"><div class="progress-fill ' + (pct >= 80 ? 'success' : (pct >= 60 ? 'warning' : 'danger')) + '" style="width:' + pct + '%"></div></div><div class="small" style="text-align:right"><strong>' + d.c + '/' + d.a + '</strong></div></div>';
        }).join('');

        var reviewHtml = paper.map(function (p, i) {
          var right = p.userPick !== null && p.opts[p.userPick].isRight;
          var rightOpt = p.opts.find(function (x) { return x.isRight; });
          return '<div class="card card-compact" style="margin-bottom:10px;border-left:4px solid ' + (right ? 'var(--success)' : 'var(--danger)') + '">' +
            '<div style="font-weight:650">Câu ' + (i + 1) + ' (' + p.q.moduleId.toUpperCase() + '): ' + esc(p.q.prompt) + '</div>' +
            '<div class="small" style="margin-top:4px">' + (right ? '<strong style="color:var(--success)">✓ Bạn chọn đúng:</strong> ' : '<strong style="color:var(--danger)">✗ Bạn chọn:</strong> ' + esc(p.userPick !== null ? p.opts[p.userPick].text : '(Bỏ trống)') + ' · <strong>Đáp án đúng:</strong> ') + esc(rightOpt.text) + '</div>' +
            '<div class="small muted" style="margin-top:3px">' + esc(p.q.whyCorrect) + '</div></div>';
        }).join('');

        el.innerHTML =
          '<div class="card" style="margin-bottom:18px;text-align:center">' +
          '<span class="badge ' + (score10 >= 7 ? 'badge-success' : 'badge-danger') + '">' + (score10 >= 8 ? 'Xuất sắc! Vượt mục tiêu 8+' : (score10 >= 7 ? 'Đạt mục tiêu 7–8!' : 'Cần ôn thêm các module màu đỏ')) + '</span>' +
          '<h1 style="font-size:2.4rem;margin:10px 0 4px">' + score10 + ' / 10</h1>' +
          '<p class="muted">Đúng ' + correct + '/' + paper.length + ' câu · Thời gian làm bài: ' + fmtTime(startSec - secLeft) + '</p>' +
          '<div class="row" style="justify-content:center"><button id="exam-again" class="btn btn-primary">Thi đề khác</button><a href="#flashcards" class="btn btn-secondary">Ôn câu làm sai (Flashcards)</a></div></div>' +
          '<div class="card" style="margin-bottom:18px"><h2 style="margin-bottom:12px">Phân tích điểm theo từng Module</h2>' + modBreakdown + '</div>' +
          '<div><h2 style="margin-bottom:10px">Xem lại đáp án &amp; giải thích chi tiết</h2>' + reviewHtml + '</div>';
        el.querySelector('#exam-again').addEventListener('click', showLobby);
      }

      activeTimer = setInterval(function () {
        secLeft -= 1;
        var tEl = el.querySelector('#exam-timer');
        if (tEl) {
          tEl.textContent = '⏱ ' + fmtTime(Math.max(0, secLeft));
          if (secLeft < 60) tEl.classList.add('urgent');
        }
        if (secLeft <= 0) {
          window.Etrics.app.toast('Hết giờ làm bài! Hệ thống tự động nộp bài.');
          finishExam();
        }
      }, 1000);

      renderPaper();
    }

    showLobby();
  }

  window.Etrics.viewsPractice = {
    renderPractice: renderPractice,
    renderExam: renderExam,
    stopExamTimer: function () { if (activeTimer) { clearInterval(activeTimer); activeTimer = null; } }
  };
})();
