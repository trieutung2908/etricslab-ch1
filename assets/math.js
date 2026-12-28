/* =========================================================
   EtricsLab Math Typography Helpers
   Offline-safe crisp HTML/CSS formula builders (zero raw LaTeX)
   ========================================================= */
(function () {
  window.Etrics = window.Etrics || {};

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function frac(num, den) {
    return '<span class="math-frac"><span class="num">' + num + '</span><span class="den">' + den + '</span></span>';
  }

  function sqrt(inner) {
    return '<span class="math-sqrt"><span class="rad">&radic;</span><span class="body">' + inner + '</span></span>';
  }

  function bar(inner) {
    return '<span class="math-bar">' + inner + '</span>';
  }

  function hat(inner) {
    return '<span class="math-hat">' + inner + '</span>';
  }

  function mi(html) {
    return '<span class="math-inline">' + html + '</span>';
  }

  function md(html) {
    return '<div class="math-display">' + html + '</div>';
  }

  function fmtNum(val, decimals) {
    if (typeof decimals !== 'number') decimals = 4;
    if (!isFinite(val)) return String(val);
    var factor = Math.pow(10, decimals);
    var rounded = Math.round(val * factor) / factor;
    return rounded.toString().replace(/\.0+$/, '');
  }

  window.Etrics.util = {
    esc: escapeHtml,
    frac: frac,
    sqrt: sqrt,
    bar: bar,
    hat: hat,
    mi: mi,
    md: md,
    fmtNum: fmtNum
  };
})();
