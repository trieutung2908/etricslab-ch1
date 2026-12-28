/* =========================================================
   EtricsLab Persistence Layer (localStorage)
   Strict mastery rule: opening a lesson NEVER grants mastery.
   ========================================================= */
(function () {
  window.Etrics = window.Etrics || {};

  var STORAGE_KEY = 'etricslab_ch1_state_v1';

  function defaultState() {
    return {
      version: 1,
      theme: 'light',
      // Lesson reading progress (separate from mastery!)
      lessonsRead: {},         // { m1: true, ... }
      lessonStepChecks: {},    // { m1: [idx, ...] }
      // Module quiz results (checkpoint quiz at end of each lesson)
      moduleQuizzes: {},       // { m1: { bestScore, lastScore, attempts, passed, lastAt } }
      // Practice question tracking
      practiceStats: {
        totalAnswered: 0,
        totalCorrect: 0,
        byType: { mcq: { a: 0, c: 0 }, calc: { a: 0, c: 0 }, essay: { a: 0, c: 0 } },
        byLevel: { 1: { a: 0, c: 0 }, 2: { a: 0, c: 0 }, 3: { a: 0, c: 0 } },
        byModule: {}           // { m1: { a: 0, c: 0, recent: [true/false...] } }
      },
      // Wrong answers auto-queued for Spaced Repetition review
      wrongQueue: [],          // [{ id, qId, moduleId, type, prompt, correctAnswer, userAnswer, explanation, addedAt, resolved }]
      // SM-2 Flashcard state
      flashcards: {},          // { fcId: { reps, interval, ease, dueAt, lastRating } }
      // Exam simulation history
      examHistory: [],         // [{ id, date, mode, durationSec, totalQ, correct, score10, byModule }]
      // Essay evaluations history
      essayHistory: [],        // [{ id, qId, moduleId, date, score10, text, feedback }]
      // Activity log (most recent first, capped at 80)
      activityLog: [],         // [{ date, kind, title, detail, moduleId }]
      // AI Tutor chat log (capped at 60)
      tutorHistory: [],        // [{ role, text, mode, moduleId, time }]
      // Optional server-side AI proxy endpoint (NO API key ever stored in frontend!)
      aiConfig: {
        proxyUrl: ''
      }
    };
  }

  function load() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      var parsed = JSON.parse(raw);
      var base = defaultState();
      return deepMerge(base, parsed);
    } catch (err) {
      return defaultState();
    }
  }

  function deepMerge(base, src) {
    if (!src || typeof src !== 'object') return base;
    Object.keys(src).forEach(function (k) {
      if (base[k] && typeof base[k] === 'object' && !Array.isArray(base[k]) && typeof src[k] === 'object' && !Array.isArray(src[k])) {
        base[k] = deepMerge(base[k], src[k]);
      } else {
        base[k] = src[k];
      }
    });
    return base;
  }

  var state = load();

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (err) {
      console.warn('Could not save state to localStorage:', err);
    }
  }

  function logActivity(kind, title, detail, moduleId) {
    state.activityLog.unshift({
      date: new Date().toISOString(),
      kind: kind,
      title: title,
      detail: detail || '',
      moduleId: moduleId || null
    });
    if (state.activityLog.length > 80) {
      state.activityLog = state.activityLog.slice(0, 80);
    }
  }

  function markLessonRead(moduleId, isRead) {
    if (isRead) {
      state.lessonsRead[moduleId] = true;
      logActivity('lesson', 'Đánh dấu đã đọc bài giảng', moduleId.toUpperCase(), moduleId);
    } else {
      delete state.lessonsRead[moduleId];
    }
    save();
  }

  function recordModuleQuiz(moduleId, correctCount, totalCount) {
    var scorePct = totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 0;
    var prev = state.moduleQuizzes[moduleId] || { bestScore: 0, lastScore: 0, attempts: 0, passed: false };
    var next = {
      bestScore: Math.max(prev.bestScore, scorePct),
      lastScore: scorePct,
      attempts: prev.attempts + 1,
      passed: prev.passed || scorePct >= 70,
      lastAt: new Date().toISOString()
    };
    state.moduleQuizzes[moduleId] = next;
    logActivity('quiz', 'Kiểm tra cuối ' + moduleId.toUpperCase() + ': ' + scorePct + '%', correctCount + '/' + totalCount + ' câu đúng', moduleId);
    save();
    return next;
  }

  function recordPracticeAttempt(opts) {
    // opts: { qId, moduleId, type, level, isCorrect, prompt, correctAnswer, userAnswer, explanation }
    var ps = state.practiceStats;
    ps.totalAnswered += 1;
    if (opts.isCorrect) ps.totalCorrect += 1;

    var t = opts.type || 'mcq';
    if (!ps.byType[t]) ps.byType[t] = { a: 0, c: 0 };
    ps.byType[t].a += 1;
    if (opts.isCorrect) ps.byType[t].c += 1;

    var lv = opts.level || 1;
    if (!ps.byLevel[lv]) ps.byLevel[lv] = { a: 0, c: 0 };
    ps.byLevel[lv].a += 1;
    if (opts.isCorrect) ps.byLevel[lv].c += 1;

    var mid = opts.moduleId || 'm1';
    if (!ps.byModule[mid]) ps.byModule[mid] = { a: 0, c: 0, recent: [] };
    ps.byModule[mid].a += 1;
    if (opts.isCorrect) ps.byModule[mid].c += 1;
    ps.byModule[mid].recent.push(!!opts.isCorrect);
    if (ps.byModule[mid].recent.length > 10) ps.byModule[mid].recent.shift();

    if (!opts.isCorrect) {
      addWrongQuestion({
        qId: opts.qId,
        moduleId: mid,
        type: t,
        prompt: opts.prompt || '',
        correctAnswer: opts.correctAnswer || '',
        userAnswer: opts.userAnswer || '',
        explanation: opts.explanation || ''
      });
    } else {
      resolveWrongQuestion(opts.qId);
    }

    logActivity(
      opts.isCorrect ? 'practice_ok' : 'practice_err',
      (opts.isCorrect ? 'Làm đúng' : 'Cần ôn lại') + ' (' + t.toUpperCase() + ' · Lv' + lv + ')',
      mid.toUpperCase(),
      mid
    );
    save();
  }

  function addWrongQuestion(item) {
    var exists = state.wrongQueue.find(function (w) { return w.qId === item.qId && !w.resolved; });
    if (exists) {
      exists.userAnswer = item.userAnswer;
      exists.addedAt = new Date().toISOString();
      return;
    }
    state.wrongQueue.unshift({
      id: 'wq_' + Date.now() + '_' + Math.floor(Math.random() * 1000),
      qId: item.qId,
      moduleId: item.moduleId,
      type: item.type,
      prompt: item.prompt,
      correctAnswer: item.correctAnswer,
      userAnswer: item.userAnswer,
      explanation: item.explanation,
      addedAt: new Date().toISOString(),
      resolved: false
    });
    if (state.wrongQueue.length > 80) state.wrongQueue.length = 80;
  }

  function resolveWrongQuestion(qId) {
    state.wrongQueue.forEach(function (w) {
      if (w.qId === qId && !w.resolved) w.resolved = true;
    });
  }

  function recordEssayResult(entry) {
    state.essayHistory.unshift(entry);
    if (state.essayHistory.length > 30) state.essayHistory.length = 30;
    recordPracticeAttempt({
      qId: entry.qId,
      moduleId: entry.moduleId,
      type: 'essay',
      level: entry.level || 2,
      isCorrect: entry.score10 >= 7,
      prompt: entry.prompt,
      correctAnswer: 'Xem khung đáp án mẫu (≥ 7/10)',
      userAnswer: 'Đạt ' + entry.score10 + '/10 điểm',
      explanation: (entry.missing && entry.missing.length) ? 'Còn thiếu: ' + entry.missing.join('; ') : 'Lập luận đầy đủ!'
    });
  }

  function recordExamResult(exam) {
    state.examHistory.unshift(exam);
    if (state.examHistory.length > 20) state.examHistory.length = 20;
    logActivity('exam', 'Thi thử: ' + exam.score10 + '/10 điểm', exam.correct + '/' + exam.totalQ + ' câu đúng', 'm12');
    save();
  }

  // SM-2 Spaced Repetition rating: 1=Again, 2=Hard, 3=Good, 4=Easy
  function reviewFlashcard(fcId, quality) {
    var rec = state.flashcards[fcId] || { reps: 0, interval: 0, ease: 2.5, dueAt: 0, lastRating: 0 };
    var now = Date.now();
    var DAY = 24 * 60 * 60 * 1000;
    var q = quality; // 1..4
    if (q === 1) {
      rec.reps = 0;
      rec.interval = 0.01; // ~14 min review
      rec.ease = Math.max(1.3, rec.ease - 0.2);
    } else if (q === 2) {
      rec.reps = Math.max(1, rec.reps);
      rec.interval = rec.reps <= 1 ? 1 : Math.max(1, Math.round(rec.interval * 1.2));
      rec.ease = Math.max(1.3, rec.ease - 0.15);
    } else if (q === 3) {
      rec.reps += 1;
      if (rec.reps === 1) rec.interval = 1;
      else if (rec.reps === 2) rec.interval = 4;
      else rec.interval = Math.round(rec.interval * rec.ease);
    } else {
      rec.reps += 1;
      if (rec.reps === 1) rec.interval = 3;
      else if (rec.reps === 2) rec.interval = 7;
      else rec.interval = Math.round(rec.interval * rec.ease * 1.3);
      rec.ease = Math.min(3.0, rec.ease + 0.15);
    }
    rec.dueAt = now + rec.interval * DAY;
    rec.lastRating = q;
    state.flashcards[fcId] = rec;
    logActivity('flashcard', 'Ôn tập Flashcard (SRS)', 'Lặp lại sau ' + (rec.interval < 1 ? '15 phút' : rec.interval + ' ngày'), null);
    save();
    return rec;
  }

  function getDueFlashcardIds(allCards) {
    var now = Date.now();
    return allCards.filter(function (c) {
      var rec = state.flashcards[c.id];
      return !rec || rec.dueAt <= now;
    }).map(function (c) { return c.id; });
  }

  // Strict mastery evaluation — NEVER grants mastery just from reading!
  function getModuleStatus(moduleId) {
    var read = !!state.lessonsRead[moduleId];
    var quiz = state.moduleQuizzes[moduleId] || null;
    var p = state.practiceStats.byModule[moduleId] || { a: 0, c: 0, recent: [] };
    var pracAcc = p.a > 0 ? Math.round((p.c / p.a) * 100) : null;

    var combinedScore = null;
    if (quiz && pracAcc !== null) {
      combinedScore = Math.round(quiz.bestScore * 0.6 + pracAcc * 0.4);
    } else if (quiz) {
      combinedScore = quiz.bestScore;
    } else if (pracAcc !== null) {
      combinedScore = pracAcc;
    }

    var status = 'not_started';
    var label = 'Chưa bắt đầu';
    if (quiz && quiz.bestScore >= 80 && (p.a === 0 || pracAcc >= 70)) {
      status = 'mastered';
      label = 'Đã nắm vững';
    } else if (quiz && quiz.bestScore >= 70) {
      status = 'passed';
      label = 'Đạt cơ bản';
    } else if ((quiz && quiz.bestScore < 60) || (p.a >= 2 && pracAcc < 60)) {
      status = 'weak';
      label = 'Cần củng cố';
    } else if (read || quiz || p.a > 0) {
      status = 'in_progress';
      label = read && !quiz ? 'Đã đọc (chưa kiểm tra)' : 'Đang học';
    }

    return {
      moduleId: moduleId,
      read: read,
      quiz: quiz,
      practiceAttempts: p.a,
      practiceCorrect: p.c,
      practiceAccuracy: pracAcc,
      combinedScore: combinedScore,
      status: status,
      label: label
    };
  }

  function getOverallSummary() {
    var modules = (window.Etrics.curriculum && window.Etrics.curriculum.modules) || [];
    var statuses = modules.map(function (m) { return getModuleStatus(m.id); });
    var readCount = statuses.filter(function (s) { return s.read; }).length;
    var masteredCount = statuses.filter(function (s) { return s.status === 'mastered'; }).length;
    var passedCount = statuses.filter(function (s) { return s.status === 'mastered' || s.status === 'passed'; }).length;
    var weakModules = statuses.filter(function (s) { return s.status === 'weak'; });
    var masteredModules = statuses.filter(function (s) { return s.status === 'mastered'; });

    var quizScores = statuses.filter(function (s) { return s.quiz; }).map(function (s) { return s.quiz.bestScore; });
    var avgQuizPct = quizScores.length ? Math.round(quizScores.reduce(function (a, b) { return a + b; }, 0) / quizScores.length) : null;
    var completionPct = modules.length ? Math.round(((readCount * 0.35 + passedCount * 0.65) / modules.length) * 100) : 0;

    return {
      totalModules: modules.length,
      readCount: readCount,
      passedCount: passedCount,
      masteredCount: masteredCount,
      weakModules: weakModules,
      masteredModules: masteredModules,
      avgQuizPct: avgQuizPct,
      avgScore10: avgQuizPct !== null ? Math.round(avgQuizPct) / 10 : null,
      completionPct: completionPct,
      totalPracticed: state.practiceStats.totalAnswered,
      totalCorrect: state.practiceStats.totalCorrect,
      practiceAccuracy: state.practiceStats.totalAnswered
        ? Math.round((state.practiceStats.totalCorrect / state.practiceStats.totalAnswered) * 100)
        : null,
      openWrongCount: state.wrongQueue.filter(function (w) { return !w.resolved; }).length,
      statuses: statuses
    };
  }

  function exportJSON() {
    return JSON.stringify(state, null, 2);
  }

  function importJSON(jsonText) {
    var parsed = JSON.parse(jsonText);
    state = deepMerge(defaultState(), parsed);
    save();
    return true;
  }

  function resetAll() {
    state = defaultState();
    save();
  }

  window.Etrics.store = {
    getState: function () { return state; },
    save: save,
    logActivity: logActivity,
    markLessonRead: markLessonRead,
    recordModuleQuiz: recordModuleQuiz,
    recordPracticeAttempt: recordPracticeAttempt,
    recordEssayResult: recordEssayResult,
    recordExamResult: recordExamResult,
    resolveWrongQuestion: resolveWrongQuestion,
    reviewFlashcard: reviewFlashcard,
    getDueFlashcardIds: getDueFlashcardIds,
    getModuleStatus: getModuleStatus,
    getOverallSummary: getOverallSummary,
    exportJSON: exportJSON,
    importJSON: importJSON,
    resetAll: resetAll
  };
})();
