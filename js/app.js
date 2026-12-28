/* =========================================================
   EtricsLab Main App Router, Theme, Global Search & Chrome
   ========================================================= */
(function () {
  window.Etrics = window.Etrics || {};

  function applyTheme(theme) {
    var root = document.documentElement;
    root.classList.add('theme-switching');
    root.setAttribute('data-theme', theme);
    var icon = document.getElementById('theme-icon');
    var label = document.getElementById('theme-label');
    if (icon) icon.textContent = theme === 'dark' ? '☀️' : '🌙';
    if (label) label.textContent = theme === 'dark' ? 'Chế độ sáng' : 'Chế độ tối';
    requestAnimationFrame(function () {
      requestAnimationFrame(function () { root.classList.remove('theme-switching'); });
    });
  }

  function toast(msg) {
    var box = document.getElementById('toast-container');
    if (!box) return;
    var el = document.createElement('div');
    el.className = 'toast';
    el.textContent = msg;
    box.appendChild(el);
    setTimeout(function () {
      el.style.opacity = '0';
      el.style.transition = 'opacity 0.25s';
      setTimeout(function () { el.remove(); }, 280);
    }, 3000);
  }

  function refreshChrome() {
    var sum = window.Etrics.store.getOverallSummary();
    var pText = document.getElementById('sidebar-progress-text');
    if (pText) pText.textContent = sum.passedCount + '/' + sum.totalModules + ' đạt · ' + sum.completionPct + '% chương';
    var due = window.Etrics.store.getDueFlashcardIds(window.Etrics.flashcards.all).length;
    var dueBadge = document.getElementById('nav-badge-due');
    if (dueBadge) dueBadge.textContent = due + sum.openWrongCount;
  }

  function parseHash() {
    var raw = (window.location.hash || '#dashboard').replace(/^#/, '');
    var parts = raw.split('?');
    var path = parts[0] || 'dashboard';
    var params = {};
    if (parts[1]) {
      parts[1].split('&').forEach(function (kv) {
        var pair = kv.split('=');
        if (pair[0]) params[decodeURIComponent(pair[0])] = decodeURIComponent(pair[1] || '');
      });
    }
    return { path: path, params: params };
  }

  function closeSidebar() {
    var sb = document.getElementById('sidebar');
    var bd = document.getElementById('sidebar-backdrop');
    if (sb) sb.classList.remove('open');
    if (bd) bd.classList.remove('open');
  }

  function route() {
    if (window.Etrics.viewsPractice) window.Etrics.viewsPractice.stopExamTimer();
    var parsed = parseHash();
    var path = parsed.path;
    var params = parsed.params;
    var main = document.getElementById('main-content');
    var crumb = document.getElementById('topbar-breadcrumb');
    closeSidebar();

    var navKey = path.indexOf('lesson/') === 0 ? 'path' : path;
    document.querySelectorAll('.nav-item').forEach(function (a) {
      a.classList.toggle('active', a.dataset.nav === navKey);
    });

    try {
      if (path === 'dashboard') {
        crumb.innerHTML = 'Dashboard <span>/ Tổng quan Chapter 1</span>';
        window.Etrics.viewsCore.renderDashboard(main);
      } else if (path === 'path') {
        crumb.innerHTML = 'Lộ trình học <span>/ 12 Module Chapter 1</span>';
        window.Etrics.viewsCore.renderLearningPath(main);
      } else if (path.indexOf('lesson/') === 0) {
        var modId = path.split('/')[1] || 'm1';
        var mod = window.Etrics.curriculum.modules.find(function (m) { return m.id === modId; }) || window.Etrics.curriculum.modules[0];
        crumb.innerHTML = '<a href="#path" style="color:var(--text-muted);font-weight:500">Lộ trình</a> <span>/</span> M' + mod.num + ': ' + window.Etrics.util.esc(mod.titleVi);
        window.Etrics.viewsCore.renderLessonDetail(main, mod.id);
      } else if (path === 'tutor') {
        crumb.innerHTML = 'AI Gia sư <span>/ 5 chế độ giảng dạy</span>';
        window.Etrics.viewsTools.renderTutor(main, params);
      } else if (path === 'practice') {
        crumb.innerHTML = 'Luyện tập <span>/ Trắc nghiệm · Tính toán · Tự luận</span>';
        window.Etrics.viewsPractice.renderPractice(main, params);
      } else if (path === 'flashcards') {
        crumb.innerHTML = 'Flashcards <span>/ Spaced Repetition (SM-2)</span>';
        window.Etrics.viewsTools.renderFlashcards(main);
      } else if (path === 'exam') {
        crumb.innerHTML = 'Thi thử <span>/ Exam Simulation</span>';
        window.Etrics.viewsPractice.renderExam(main);
      } else if (path === 'progress') {
        crumb.innerHTML = 'Tiến độ &amp; Lỗ hổng <span>/ Phân tích chi tiết</span>';
        window.Etrics.viewsTools.renderProgress(main);
      } else {
        window.location.hash = '#dashboard';
        return;
      }
      window.scrollTo(0, 0);
      refreshChrome();
    } catch (err) {
      console.error('Render error:', err);
      main.innerHTML = '<div class="callout callout-danger"><strong>Đã xảy ra lỗi hiển thị:</strong> ' + window.Etrics.util.esc(err.message) + '<br/><a href="#dashboard" class="btn btn-sm btn-secondary" style="margin-top:8px">Về Dashboard</a></div>';
    }
  }

  function setupGlobalSearch() {
    var input = document.getElementById('global-search');
    var box = document.getElementById('search-results');
    if (!input || !box) return;

    function doSearch(q) {
      var term = q.trim().toLowerCase();
      if (term.length < 2) {
        box.classList.add('hidden');
        return;
      }
      var hits = [];
      window.Etrics.curriculum.modules.forEach(function (m) {
        if (m.title.toLowerCase().indexOf(term) !== -1 || m.titleVi.toLowerCase().indexOf(term) !== -1 || m.summary.toLowerCase().indexOf(term) !== -1) {
          hits.push({ title: 'M' + m.num + ': ' + m.titleVi, sub: 'Bài giảng · ' + m.slides, href: '#lesson/' + m.id });
        }
      });
      window.Etrics.flashcards.all.forEach(function (c) {
        if (c.front.toLowerCase().indexOf(term) !== -1 || c.back.toLowerCase().indexOf(term) !== -1) {
          hits.push({ title: c.front, sub: 'Flashcard (' + c.moduleId.toUpperCase() + ') · ' + c.sub, href: '#flashcards' });
        }
      });
      if (!hits.length) {
        box.innerHTML = '<div class="search-item muted">Không tìm thấy kết quả phù hợp.</div>';
      } else {
        box.innerHTML = hits.slice(0, 8).map(function (h) {
          return '<a class="search-item" href="' + h.href + '"><strong>' + window.Etrics.util.esc(h.title) + '</strong><small>' + window.Etrics.util.esc(h.sub) + '</small></a>';
        }).join('');
      }
      box.classList.remove('hidden');
    }

    input.addEventListener('input', function () { doSearch(input.value); });
    input.addEventListener('focus', function () { if (input.value.trim().length >= 2) doSearch(input.value); });
    document.addEventListener('click', function (e) {
      if (!e.target.closest('.search-wrap')) box.classList.add('hidden');
    });
    box.addEventListener('click', function () { box.classList.add('hidden'); input.value = ''; });
  }

  function init() {
    var st = window.Etrics.store.getState();
    applyTheme(st.theme || 'light');

    document.getElementById('theme-toggle').addEventListener('click', function () {
      var next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      st.theme = next;
      window.Etrics.store.save();
      applyTheme(next);
    });

    document.getElementById('sidebar-open').addEventListener('click', function () {
      document.getElementById('sidebar').classList.add('open');
      document.getElementById('sidebar-backdrop').classList.add('open');
    });
    document.getElementById('sidebar-close').addEventListener('click', closeSidebar);
    document.getElementById('sidebar-backdrop').addEventListener('click', closeSidebar);

    setupGlobalSearch();
    window.addEventListener('hashchange', route);
    route();
  }

  window.Etrics.app = {
    refreshChrome: refreshChrome,
    toast: toast,
    route: route
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
