/* =========================================================
   EtricsLab Interactive SVG Visualizers
   Directly mirrors diagrams & formulas from Etrics_Chap1.pptx
   ========================================================= */
(function () {
  window.Etrics = window.Etrics || {};

  // Approximate Student-t two-tailed critical value (accurate for typical df & alpha, including one-tail alpha=0.10/0.05/0.01)
  function tCritApprox(df, alphaTwoTail) {
    // Supported two-tail alphas: 0.20 (1-tail 0.10), 0.10 (90% CI / 1-tail 0.05), 0.05 (95% CI), 0.02 (1-tail 0.01), 0.01 (99% CI)
    var table80 = { 1:3.078,2:1.886,3:1.638,4:1.533,5:1.476,6:1.440,7:1.415,8:1.397,9:1.383,10:1.372,12:1.356,15:1.341,16:1.337,20:1.325,24:1.318,25:1.316,29:1.311,30:1.310,40:1.303,60:1.296,120:1.289 };
    var table90 = { 1:6.314,2:2.920,3:2.353,4:2.132,5:2.015,6:1.943,7:1.895,8:1.860,9:1.833,10:1.812,12:1.782,15:1.753,16:1.746,20:1.725,24:1.711,25:1.708,29:1.699,30:1.697,40:1.684,60:1.671,120:1.658 };
    var table95 = { 1:12.706,2:4.303,3:3.182,4:2.776,5:2.571,6:2.447,7:2.365,8:2.306,9:2.262,10:2.228,12:2.179,15:2.131,16:2.120,20:2.086,24:2.064,25:2.060,29:2.045,30:2.042,40:2.021,60:2.000,120:1.980 };
    var table98 = { 1:31.821,2:6.965,3:4.541,4:3.747,5:3.365,6:3.143,7:2.998,8:2.896,9:2.821,10:2.764,12:2.681,15:2.602,16:2.583,20:2.528,24:2.492,25:2.485,29:2.462,30:2.457,40:2.423,60:2.390,120:2.358 };
    var table99 = { 1:63.657,2:9.925,3:5.841,4:4.604,5:4.032,6:3.707,7:3.499,8:3.355,9:3.250,10:3.169,12:3.055,15:2.947,16:2.921,20:2.845,24:2.797,25:2.787,29:2.756,30:2.750,40:2.704,60:2.660,120:2.617 };
    var tbl = table95, z = 1.960;
    if (Math.abs(alphaTwoTail - 0.20) < 0.015) { tbl = table80; z = 1.282; }
    else if (Math.abs(alphaTwoTail - 0.10) < 0.015) { tbl = table90; z = 1.645; }
    else if (Math.abs(alphaTwoTail - 0.02) < 0.005) { tbl = table98; z = 2.326; }
    else if (Math.abs(alphaTwoTail - 0.01) < 0.005) { tbl = table99; z = 2.576; }
    if (tbl[df]) return tbl[df];
    if (df > 120) return z;
    // Linear interpolation between nearest keys
    var keys = Object.keys(tbl).map(Number).sort(function (a, b) { return a - b; });
    for (var i = 0; i < keys.length - 1; i++) {
      if (df > keys[i] && df < keys[i + 1]) {
        var frac = (df - keys[i]) / (keys[i + 1] - keys[i]);
        return +(tbl[keys[i]] + frac * (tbl[keys[i + 1]] - tbl[keys[i]])).toFixed(3);
      }
    }
    return z;
  }

  // Standard normal PDF & CDF approximation (Abramowitz & Stegun)
  function normPdf(z) {
    return (1 / Math.sqrt(2 * Math.PI)) * Math.exp(-0.5 * z * z);
  }
  function normCdf(z) {
    var t = 1 / (1 + 0.2316419 * Math.abs(z));
    var d = 0.3989423 * Math.exp(-z * z / 2);
    var p = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274))));
    return z > 0 ? 1 - p : p;
  }

  /* ---------- 1. Empirical Steps Flowchart (Module 2, Slide 9) ---------- */
  function renderEmpiricalSteps(container) {
    var details = [
      { id: 'q', label: 'Question of Interest', desc: 'Bắt đầu từ một câu hỏi thực tế: "Yếu tố nào quyết định chi tiêu hộ gia đình?", "Làm sao tăng GDP / giảm lạm phát?" (Slide 10).' },
      { id: 's1', label: '1. Economic Theory', desc: 'Tra cứu lý thuyết kinh tế (VD: hàm tiêu dùng Keynes C = f(Yᵈ) với f(0) > 0 và 0 < f′ < 1) để biết biến nào tác động lên biến nào.' },
      { id: 's23', label: '2,3. Model', desc: 'Chuyển lý thuyết thành mô hình kinh tế lượng có sai số ngẫu nhiên: C = β₀ + β₁Yᵈ + u (Slide 11).' },
      { id: 's34', label: '4. Valid Data', desc: 'Thu thập dữ liệu hợp lệ (sơ cấp/thứ cấp; chéo/chuỗi/bảng) từ nguồn uy tín như GSO, World Bank, IMF, FRED (Slide 14–15, 28).' },
      { id: 's4', label: '4. Estimate', desc: 'Dùng phần mềm (Eviews, Excel, R, Python) để ước lượng các hệ số β̂ từ bộ dữ liệu (Slide 12).' },
      { id: 's5', label: '5. Diagnostic Test', desc: 'Kiểm định xem mô hình và kết quả ước lượng có tốt, có hợp lý thuyết kinh tế không? Nếu KHÔNG → quay lại sửa Theory, Model, Data hoặc Estimate!' },
      { id: 's6', label: '6. Analyze & Predict', desc: 'Giải thích ý nghĩa kinh tế, dự báo tương lai và ra quyết định chính sách — "The art of econometrics" (Slide 13).' }
    ];

    container.innerHTML =
      '<div class="widget-box">' +
      '<div class="widget-title"><span>Sơ đồ tương tác 6 bước nghiên cứu thực nghiệm (Slide 9)</span><span class="badge badge-slide">Nhấn vào từng ô</span></div>' +
      '<svg viewBox="0 0 700 265" width="100%" style="max-height:265px;display:block;margin:auto" aria-label="Sơ đồ 6 bước nghiên cứu thực nghiệm">' +
      '<defs><marker id="arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#2563eb"/></marker></defs>' +
      // Arrows
      '<line x1="350" y1="44" x2="205" y2="66" stroke="#2563eb" stroke-width="2" marker-end="url(#arr)"/>' +
      '<line x1="350" y1="44" x2="505" y2="66" stroke="#2563eb" stroke-width="2" marker-end="url(#arr)"/>' +
      '<line x1="205" y1="104" x2="255" y2="124" stroke="#2563eb" stroke-width="2" marker-end="url(#arr)"/>' +
      '<line x1="505" y1="104" x2="455" y2="124" stroke="#2563eb" stroke-width="2" marker-end="url(#arr)"/>' +
      '<line x1="325" y1="143" x2="380" y2="143" stroke="#2563eb" stroke-width="2" marker-end="url(#arr)"/>' +
      '<line x1="350" y1="162" x2="350" y2="174" stroke="#2563eb" stroke-width="2" marker-end="url(#arr)"/>' +
      '<line x1="350" y1="212" x2="350" y2="225" stroke="#2563eb" stroke-width="2" marker-end="url(#arr)"/>' +
      // Feedback loop left
      '<path d="M 245 193 L 70 193 L 70 85 L 118 85" fill="none" stroke="#d97706" stroke-width="2" stroke-dasharray="5 3" marker-end="url(#arr)"/>' +
      '<path d="M 70 143 L 180 143" fill="none" stroke="#d97706" stroke-width="2" stroke-dasharray="5 3" marker-end="url(#arr)"/>' +
      // Feedback loop right
      '<path d="M 455 193 L 630 193 L 630 85 L 585 85" fill="none" stroke="#d97706" stroke-width="2" stroke-dasharray="5 3" marker-end="url(#arr)"/>' +
      '<path d="M 630 143 L 520 143" fill="none" stroke="#d97706" stroke-width="2" stroke-dasharray="5 3" marker-end="url(#arr)"/>' +
      '<text x="24" y="140" font-size="11" fill="#b45309" font-weight="700">Chưa tốt</text>' +
      '<text x="636" y="140" font-size="11" fill="#b45309" font-weight="700">Sửa dữ liệu</text>' +
      // Nodes
      '<g class="js-step-node" data-id="q" style="cursor:pointer"><rect x="245" y="8" width="210" height="36" rx="8" fill="#10b981" fill-opacity="0.2" stroke="#059669" stroke-width="1.8"/><text x="350" y="30" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">Question of Interest</text></g>' +
      '<g class="js-step-node" data-id="s1" style="cursor:pointer"><rect x="122" y="68" width="166" height="36" rx="8" fill="#f59e0b" fill-opacity="0.2" stroke="#d97706" stroke-width="1.8"/><text x="205" y="90" text-anchor="middle" font-size="12.5" font-weight="700" fill="currentColor">1. Economic Theory</text></g>' +
      '<g class="js-step-node" data-id="s34" style="cursor:pointer"><rect x="422" y="68" width="160" height="36" rx="8" fill="#f59e0b" fill-opacity="0.2" stroke="#d97706" stroke-width="1.8"/><text x="502" y="90" text-anchor="middle" font-size="12.5" font-weight="700" fill="currentColor">4. Valid Data</text></g>' +
      '<g class="js-step-node" data-id="s23" style="cursor:pointer"><rect x="184" y="125" width="140" height="36" rx="8" fill="#3b82f6" fill-opacity="0.18" stroke="#2563eb" stroke-width="1.8"/><text x="254" y="147" text-anchor="middle" font-size="12.5" font-weight="700" fill="currentColor">2,3. Model</text></g>' +
      '<g class="js-step-node" data-id="s4" style="cursor:pointer"><rect x="382" y="125" width="136" height="36" rx="8" fill="#3b82f6" fill-opacity="0.18" stroke="#2563eb" stroke-width="1.8"/><text x="450" y="147" text-anchor="middle" font-size="12.5" font-weight="700" fill="currentColor">4. Estimate</text></g>' +
      '<g class="js-step-node" data-id="s5" style="cursor:pointer"><polygon points="350,173 458,193 350,213 242,193" fill="#10b981" fill-opacity="0.22" stroke="#059669" stroke-width="1.8"/><text x="350" y="197" text-anchor="middle" font-size="11.5" font-weight="700" fill="currentColor">5. Good model?</text></g>' +
      '<g class="js-step-node" data-id="s6" style="cursor:pointer"><rect x="180" y="227" width="340" height="34" rx="8" fill="#2563eb" stroke="#1d4ed8" stroke-width="1.8"/><text x="350" y="248" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">6. Analyze, Predict, Make Decision</text></g>' +
      '</svg>' +
      '<div id="emp-step-detail" class="callout callout-info" style="margin-top:10px;margin-bottom:0"><strong>Nhấn vào bất kỳ ô nào trên sơ đồ</strong> để xem giải thích ngắn gọn từng bước nghiên cứu thực nghiệm.</div>' +
      '</div>';

    var detailEl = container.querySelector('#emp-step-detail');
    container.querySelectorAll('.js-step-node').forEach(function (el) {
      el.addEventListener('click', function () {
        var found = details.find(function (d) { return d.id === el.dataset.id; });
        if (found) {
          detailEl.innerHTML = '<strong>' + found.label + ':</strong> ' + found.desc;
        }
      });
    });
  }

  /* ---------- 2. Correlation Scatter Explorer (Module 6, Slide 18) ---------- */
  function renderCorrelationExplorer(container) {
    // Fixed deterministic base points (Box-Muller-like pairs) so dragging slider feels smooth!
    var base = [
      [-1.7,0.4],[-1.5,-0.5],[-1.3,0.9],[-1.2,-0.1],[-1.0,-0.8],[-0.9,0.5],[-0.8,0.1],[-0.7,-0.6],
      [-0.6,1.1],[-0.5,-0.2],[-0.4,0.7],[-0.3,-1.0],[-0.2,0.2],[-0.1,0.9],[0.0,-0.5],[0.1,0.1],
      [0.2,1.0],[0.3,-0.7],[0.4,0.4],[0.5,-0.1],[0.6,0.8],[0.7,-0.9],[0.8,0.3],[0.9,1.2],
      [1.0,-0.4],[1.1,0.6],[1.2,-0.2],[1.4,0.5],[1.5,-0.8],[1.7,0.1],[-1.4,0.2],[-0.2,-0.6],
      [0.3,0.9],[1.3,0.2],[0.0,0.4],[-0.9,-0.3],[0.8,-0.5],[1.1,-0.6],[-1.1,0.8],[0.5,0.6]
    ];

    container.innerHTML =
      '<div class="widget-box">' +
      '<div class="widget-title"><span>Mô phỏng Biểu đồ phân tán &amp; Hệ số tương quan r (Slide 18)</span><span id="cor-badge" class="badge badge-slide">r = 0.80</span></div>' +
      '<div class="row" style="margin-bottom:8px">' +
      '<button type="button" class="btn btn-sm btn-secondary js-cor-pre" data-r="0.8">Slide 18: r = 0.8</button>' +
      '<button type="button" class="btn btn-sm btn-secondary js-cor-pre" data-r="0.5">Slide 18: r = 0.5</button>' +
      '<button type="button" class="btn btn-sm btn-secondary js-cor-pre" data-r="0">Slide 18: r = 0</button>' +
      '<button type="button" class="btn btn-sm btn-secondary js-cor-pre" data-r="-0.5">Slide 18: r = −0.5</button>' +
      '<button type="button" class="btn btn-sm btn-secondary js-cor-pre" data-r="-0.9">Mạnh âm: r = −0.9</button>' +
      '</div>' +
      '<div class="slider-row"><label for="cor-slider">Điều chỉnh r: <strong id="cor-val">0.80</strong></label><input id="cor-slider" type="range" min="-0.99" max="0.99" step="0.01" value="0.80" /></div>' +
      '<svg id="cor-svg" viewBox="0 0 460 220" width="100%" style="max-width:520px;display:block;margin:8px auto;background:var(--surface);border:1px solid var(--border);border-radius:10px"></svg>' +
      '<div id="cor-desc" class="small" style="text-align:center"></div>' +
      '</div>';

    var slider = container.querySelector('#cor-slider');
    var svg = container.querySelector('#cor-svg');
    var badge = container.querySelector('#cor-badge');
    var valEl = container.querySelector('#cor-val');
    var descEl = container.querySelector('#cor-desc');

    function draw(r) {
      valEl.textContent = r.toFixed(2);
      badge.textContent = 'r = ' + r.toFixed(2);
      var sqrt1mr2 = Math.sqrt(Math.max(0, 1 - r * r));
      var pts = base.map(function (p) {
        var x = p[0];
        var y = r * p[0] + sqrt1mr2 * p[1];
        var sx = 230 + x * 100;
        var sy = 110 - y * 48;
        return { sx: sx, sy: sy };
      });
      var color = r > 0.1 ? '#dc2626' : (r < -0.1 ? '#2563eb' : '#059669');
      var line = '';
      if (Math.abs(r) > 0.05) {
        line = '<line x1="40" y1="' + (110 + r * 1.9 * 48) + '" x2="420" y2="' + (110 - r * 1.9 * 48) + '" stroke="' + color + '" stroke-opacity="0.35" stroke-width="2" stroke-dasharray="6 4"/>';
      }
      var dots = pts.map(function (pt) {
        return '<circle cx="' + pt.sx.toFixed(1) + '" cy="' + pt.sy.toFixed(1) + '" r="4.2" fill="' + color + '" fill-opacity="0.82"/>';
      }).join('');
      svg.innerHTML =
        '<line x1="35" y1="110" x2="430" y2="110" stroke="var(--border-strong)" stroke-width="1"/>' +
        '<line x1="230" y1="15" x2="230" y2="205" stroke="var(--border-strong)" stroke-width="1"/>' +
        '<text x="425" y="104" font-size="11" fill="var(--text-muted)">X</text>' +
        '<text x="236" y="22" font-size="11" fill="var(--text-muted)">Y</text>' +
        line + dots;

      var absR = Math.abs(r);
      var dir = r > 0.08 ? 'Dương (cùng chiều)' : (r < -0.08 ? 'Âm (ngược chiều)' : 'Không tương quan tuyến tính');
      var str = absR >= 0.7 ? 'Mạnh (Strong)' : (absR >= 0.3 ? 'Yếu – Trung bình (Weak/Moderate)' : 'Rất yếu / Không đáng kể');
      descEl.innerHTML = '<strong>Nhận xét:</strong> ' + dir + ' · Mức độ: <strong>' + str + '</strong>.';
    }

    slider.addEventListener('input', function () { draw(parseFloat(slider.value)); });
    container.querySelectorAll('.js-cor-pre').forEach(function (btn) {
      btn.addEventListener('click', function () {
        slider.value = btn.dataset.r;
        draw(parseFloat(btn.dataset.r));
      });
    });
    draw(0.8);
  }

  /* ---------- 3. Normal Distribution Explorer (Module 8, Slide 19) ---------- */
  function renderNormalExplorer(container) {
    container.innerHTML =
      '<div class="widget-box">' +
      '<div class="widget-title"><span>Mô phỏng Phân phối chuẩn X ~ N(μ, σ²)</span><span id="norm-badge" class="badge badge-slide">N(0, 1)</span></div>' +
      '<div class="slider-row"><label for="norm-mu">Trung bình μ: <strong id="norm-mu-val">0</strong></label><input id="norm-mu" type="range" min="-4" max="4" step="0.5" value="0" /></div>' +
      '<div class="slider-row"><label for="norm-sd">Độ lệch chuẩn σ: <strong id="norm-sd-val">1.0</strong></label><input id="norm-sd" type="range" min="0.5" max="2.5" step="0.1" value="1" /></div>' +
      '<svg id="norm-svg" viewBox="0 0 520 205" width="100%" style="max-width:560px;display:block;margin:8px auto;background:var(--surface);border:1px solid var(--border);border-radius:10px"></svg>' +
      '<div id="norm-stats" class="small" style="text-align:center"></div>' +
      '</div>';

    var muIn = container.querySelector('#norm-mu');
    var sdIn = container.querySelector('#norm-sd');
    var svg = container.querySelector('#norm-svg');
    var badge = container.querySelector('#norm-badge');
    var stats = container.querySelector('#norm-stats');

    function draw() {
      var mu = parseFloat(muIn.value);
      var sd = parseFloat(sdIn.value);
      container.querySelector('#norm-mu-val').textContent = mu.toFixed(1);
      container.querySelector('#norm-sd-val').textContent = sd.toFixed(1);
      badge.textContent = 'X ~ N(' + mu.toFixed(1) + ', ' + (sd * sd).toFixed(2) + ')';

      var xMin = -8, xMax = 8, w = 480, h = 145, ox = 20, oy = 170;
      var yScale = 190; // fixed scale so changing sigma visibly flattens/sharpens!
      function px(x) { return ox + ((x - xMin) / (xMax - xMin)) * w; }
      function py(y) { return oy - y * yScale; }

      var pathD = '', shade95 = 'M ' + px(mu - 1.96 * sd) + ' ' + oy + ' ';
      for (var i = 0; i <= 160; i++) {
        var x = xMin + (i / 160) * (xMax - xMin);
        var z = (x - mu) / sd;
        var y = (1 / (sd * Math.sqrt(2 * Math.PI))) * Math.exp(-0.5 * z * z);
        var cmd = i === 0 ? 'M ' : 'L ';
        pathD += cmd + px(x).toFixed(1) + ' ' + Math.max(12, py(y)).toFixed(1) + ' ';
        if (x >= mu - 1.96 * sd && x <= mu + 1.96 * sd) {
          shade95 += 'L ' + px(x).toFixed(1) + ' ' + Math.max(12, py(y)).toFixed(1) + ' ';
        }
      }
      shade95 += 'L ' + px(mu + 1.96 * sd) + ' ' + oy + ' Z';

      var ticks = [-6, -4, -2, 0, 2, 4, 6].map(function (t) {
        return '<line x1="' + px(t) + '" y1="' + oy + '" x2="' + px(t) + '" y2="' + (oy + 5) + '" stroke="var(--text-muted)"/>' +
               '<text x="' + px(t) + '" y="' + (oy + 18) + '" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">' + t + '</text>';
      }).join('');

      svg.innerHTML =
        '<path d="' + shade95 + '" fill="#3b82f6" fill-opacity="0.22"/>' +
        '<path d="' + pathD + '" fill="none" stroke="#1d4ed8" stroke-width="2.5"/>' +
        '<line x1="' + ox + '" y1="' + oy + '" x2="' + (ox + w) + '" y2="' + oy + '" stroke="var(--border-strong)" stroke-width="1.5"/>' +
        '<line x1="' + px(mu) + '" y1="22" x2="' + px(mu) + '" y2="' + oy + '" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="4 3"/>' +
        '<text x="' + px(mu) + '" y="18" text-anchor="middle" font-size="10.5" fill="#dc2626" font-weight="700">μ=' + mu + '</text>' +
        ticks;

      stats.innerHTML =
        '<strong>68%:</strong> [' + (mu - sd).toFixed(2) + ' ; ' + (mu + sd).toFixed(2) + '] &nbsp;·&nbsp; ' +
        '<strong>95% (vùng xanh):</strong> [' + (mu - 1.96 * sd).toFixed(2) + ' ; ' + (mu + 1.96 * sd).toFixed(2) + '] &nbsp;·&nbsp; ' +
        '<strong>99.7%:</strong> [' + (mu - 3 * sd).toFixed(2) + ' ; ' + (mu + 3 * sd).toFixed(2) + ']';
    }

    muIn.addEventListener('input', draw);
    sdIn.addEventListener('input', draw);
    draw();
  }

  /* ---------- 4. Target Bullseye: Unbiased & Efficient (Module 9, Slide 20) ---------- */
  function renderTargetExplorer(container) {
    container.innerHTML =
      '<div class="widget-box">' +
      '<div class="widget-title"><span>Mô phỏng 3 bia bắn: Biased vs Unbiased vs Efficient (Slide 20)</span><button id="btn-shoot" type="button" class="btn btn-sm btn-primary">Bắn lại 14 mẫu mới</button></div>' +
      '<div id="targets-wrap" class="grid grid-3"></div>' +
      '<p class="small muted" style="text-align:center;margin:8px 0 0">Tâm đen = tham số thật <strong>θ</strong> · Mỗi chấm đỏ = một ước lượng <strong>θ̂</strong> từ 1 mẫu khác nhau.</p>' +
      '</div>';

    function gauss() {
      var u = 0, v = 0;
      while (u === 0) u = Math.random();
      while (v === 0) v = Math.random();
      return Math.sqrt(-2.0 * Math.log(u)) * Math.cos(2.0 * Math.PI * v);
    }

    function shoot() {
      var configs = [
        { title: '1. Biased (Bị chệch)', sub: 'E(θ̂) ≠ θ · Lệch tâm', color: '#f59e0b', bx: 24, by: -22, sd: 8 },
        { title: '2. Unbiased (Không chệch)', sub: 'E(θ̂) = θ · Var lớn (tản mác)', color: '#64748b', bx: 0, by: 0, sd: 24 },
        { title: '3. Unbiased & Efficient', sub: 'Best estimator · Var nhỏ nhất', color: '#059669', bx: 0, by: 0, sd: 8.5 }
      ];
      container.querySelector('#targets-wrap').innerHTML = configs.map(function (c) {
        var dots = '';
        for (var i = 0; i < 14; i++) {
          var cx = Math.max(10, Math.min(130, 70 + c.bx + gauss() * c.sd));
          var cy = Math.max(10, Math.min(130, 70 + c.by + gauss() * c.sd));
          dots += '<circle cx="' + cx.toFixed(1) + '" cy="' + cy.toFixed(1) + '" r="3.8" fill="#ef4444" stroke="#ffffff" stroke-width="0.7"/>';
        }
        return '<div class="card card-compact" style="text-align:center">' +
          '<div style="font-weight:700;font-size:0.9rem;color:' + c.color + '">' + c.title + '</div>' +
          '<div class="small muted" style="margin-bottom:6px">' + c.sub + '</div>' +
          '<svg viewBox="0 0 140 140" width="136" height="136" style="display:block;margin:auto">' +
          '<circle cx="70" cy="70" r="56" fill="none" stroke="var(--border-strong)" stroke-width="2"/>' +
          '<circle cx="70" cy="70" r="37" fill="none" stroke="var(--border-strong)" stroke-width="2"/>' +
          '<circle cx="70" cy="70" r="18" fill="none" stroke="var(--border-strong)" stroke-width="2"/>' +
          '<circle cx="70" cy="70" r="5.5" fill="var(--text)"/>' +
          dots + '</svg></div>';
      }).join('');
    }

    container.querySelector('#btn-shoot').addEventListener('click', shoot);
    shoot();
  }

  /* ---------- 5. Confidence Interval Calculator (Module 10, Slide 21) ---------- */
  function renderCiCalculator(container) {
    container.innerHTML =
      '<div class="widget-box">' +
      '<div class="widget-title"><span>Máy tính Khoảng tin cậy cho μ (Slide 21)</span><span class="badge badge-slide">x̄ ± t_{(n−1), α/2} · s/√n</span></div>' +
      '<div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(160px,1fr));margin-bottom:12px">' +
      '<div><label class="small muted">Trung bình mẫu x̄</label><input id="ci-xbar" class="input" type="number" step="0.1" value="11.5"/></div>' +
      '<div><label class="small muted">Độ lệch chuẩn s</label><input id="ci-s" class="input" type="number" step="0.1" min="0.01" value="2.5"/></div>' +
      '<div><label class="small muted">Cỡ mẫu n</label><input id="ci-n" class="input" type="number" step="1" min="2" value="25"/></div>' +
      '<div><label class="small muted">Độ tin cậy (1 − α)</label><select id="ci-conf" class="select" style="white-space:nowrap"><option value="0.90">90% (α = 0.10)</option><option value="0.95" selected>95% (α = 0.05)</option><option value="0.99">99% (α = 0.01)</option></select></div>' +
      '</div>' +
      '<div id="ci-output" class="callout callout-info" style="margin-bottom:0"></div>' +
      '</div>';

    var inputs = ['#ci-xbar', '#ci-s', '#ci-n', '#ci-conf'].map(function (sel) { return container.querySelector(sel); });
    var out = container.querySelector('#ci-output');

    function calc() {
      var xbar = parseFloat(inputs[0].value) || 0;
      var s = Math.max(0.001, parseFloat(inputs[1].value) || 1);
      var n = Math.max(2, Math.floor(parseFloat(inputs[2].value) || 2));
      var conf = parseFloat(inputs[3].value);
      var alpha = +(1 - conf).toFixed(4);
      var df = n - 1;
      var t = tCritApprox(df, alpha);
      var se = s / Math.sqrt(n);
      var me = t * se;
      var lo = xbar - me, hi = xbar + me;

      out.innerHTML =
        '<div><strong>Kết quả CI ' + Math.round(conf * 100) + '%:</strong> &nbsp; <span style="font-size:1.12rem;font-weight:750;color:var(--primary)">[' + lo.toFixed(3) + ' ; ' + hi.toFixed(3) + ']</span></div>' +
        '<div class="small" style="margin-top:6px">df = ' + df + ' · t<sub>(' + df + ', ' + (alpha / 2).toFixed(3) + ')</sub> ≈ <strong>' + t.toFixed(3) + '</strong> · SE = ' + s + '/√' + n + ' = <strong>' + se.toFixed(3) + '</strong> · Biên sai số = <strong>±' + me.toFixed(3) + '</strong></div>' +
        '<div style="margin-top:10px;position:relative;height:28px;background:var(--surface);border:1px solid var(--border);border-radius:8px;overflow:hidden">' +
        '<div style="position:absolute;top:5px;bottom:5px;left:18%;right:18%;background:var(--primary-soft);border:2px solid var(--primary);border-radius:6px;display:flex;align-items:center;justify-content:center;font-size:0.75rem;font-weight:700;color:var(--primary)">x̄ = ' + xbar + '</div>' +
        '<span style="position:absolute;left:6px;top:6px;font-size:0.74rem;font-weight:700">' + lo.toFixed(2) + '</span>' +
        '<span style="position:absolute;right:6px;top:6px;font-size:0.74rem;font-weight:700">' + hi.toFixed(2) + '</span>' +
        '</div>';
    }

    inputs.forEach(function (el) { el.addEventListener('input', calc); el.addEventListener('change', calc); });
    calc();
  }

  /* ---------- 6. Hypothesis Test Rejection Region & P-value (Module 11, Slide 22–23) ---------- */
  function renderHypothesisExplorer(container) {
    container.innerHTML =
      '<div class="widget-box">' +
      '<div class="widget-title"><span>Mô phỏng Miền bác bỏ &amp; P-value (Slide 22–23)</span><span id="hyp-badge" class="badge badge-success">Not reject H₀</span></div>' +
      '<div class="grid grid-3" style="margin-bottom:8px">' +
      '<div><label class="small muted">Loại đối thuyết H₁</label><select id="hyp-tail" class="select"><option value="two">Hai phía: μ ≠ μ₀</option><option value="right">Đuôi phải: μ &gt; μ₀</option><option value="left">Đuôi trái: μ &lt; μ₀</option></select></div>' +
      '<div><label class="small muted">Mức ý nghĩa α</label><select id="hyp-alpha" class="select"><option value="0.10">10% (0.10)</option><option value="0.05" selected>5% (0.05)</option><option value="0.01">1% (0.01)</option></select></div>' +
      '<div><label class="small muted">Giá trị thống kê z/t quan sát</label><input id="hyp-t" type="range" min="-4" max="4" step="0.05" value="-0.42" style="width:100%;margin-top:8px;accent-color:var(--primary)"/></div>' +
      '</div>' +
      '<svg id="hyp-svg" viewBox="0 0 540 190" width="100%" style="max-width:580px;display:block;margin:8px auto;background:var(--surface);border:1px solid var(--border);border-radius:10px"></svg>' +
      '<div id="hyp-result" class="small" style="text-align:center"></div>' +
      '</div>';

    var tailEl = container.querySelector('#hyp-tail');
    var alphaEl = container.querySelector('#hyp-alpha');
    var tEl = container.querySelector('#hyp-t');
    var svg = container.querySelector('#hyp-svg');
    var badge = container.querySelector('#hyp-badge');
    var resEl = container.querySelector('#hyp-result');

    function draw() {
      var tail = tailEl.value;
      var alpha = parseFloat(alphaEl.value);
      var tVal = parseFloat(tEl.value);
      var zCrit = tail === 'two' ? tCritApprox(500, alpha) : tCritApprox(500, alpha * 2);

      var pVal;
      var reject = false;
      if (tail === 'two') {
        pVal = 2 * (1 - normCdf(Math.abs(tVal)));
        reject = Math.abs(tVal) > zCrit;
      } else if (tail === 'right') {
        pVal = 1 - normCdf(tVal);
        reject = tVal > zCrit;
      } else {
        pVal = normCdf(tVal);
        reject = tVal < -zCrit;
      }

      var w = 490, ox = 25, oy = 158, xMin = -4, xMax = 4;
      function px(x) { return ox + ((x - xMin) / (xMax - xMin)) * w; }
      function py(y) { return oy - y * 310; }

      function makeArea(a, b) {
        var d = 'M ' + px(a).toFixed(1) + ' ' + oy + ' ';
        var steps = 60;
        for (var i = 0; i <= steps; i++) {
          var x = a + (i / steps) * (b - a);
          d += 'L ' + px(x).toFixed(1) + ' ' + py(normPdf(x)).toFixed(1) + ' ';
        }
        return d + 'L ' + px(b).toFixed(1) + ' ' + oy + ' Z';
      }

      var curve = '';
      for (var i = 0; i <= 140; i++) {
        var x = xMin + (i / 140) * (xMax - xMin);
        curve += (i === 0 ? 'M ' : 'L ') + px(x).toFixed(1) + ' ' + py(normPdf(x)).toFixed(1) + ' ';
      }

      var rejHtml = '';
      if (tail === 'two' || tail === 'left') rejHtml += '<path d="' + makeArea(-4, -zCrit) + '" fill="#ef4444" fill-opacity="0.34"/>';
      if (tail === 'two' || tail === 'right') rejHtml += '<path d="' + makeArea(zCrit, 4) + '" fill="#ef4444" fill-opacity="0.34"/>';

      var tColor = reject ? '#dc2626' : '#059669';
      svg.innerHTML =
        rejHtml +
        '<path d="' + curve + '" fill="none" stroke="var(--primary)" stroke-width="2.3"/>' +
        '<line x1="' + ox + '" y1="' + oy + '" x2="' + (ox + w) + '" y2="' + oy + '" stroke="var(--border-strong)" stroke-width="1.4"/>' +
        '<line x1="' + px(tVal) + '" y1="16" x2="' + px(tVal) + '" y2="' + oy + '" stroke="' + tColor + '" stroke-width="2.4"/>' +
        '<circle cx="' + px(tVal) + '" cy="' + oy + '" r="4.5" fill="' + tColor + '"/>' +
        '<text x="' + px(tVal) + '" y="13" text-anchor="middle" font-size="11" font-weight="700" fill="' + tColor + '">t = ' + tVal.toFixed(2) + '</text>' +
        '<text x="' + px(0) + '" y="' + (oy + 17) + '" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">0</text>' +
        (tail !== 'right' ? '<text x="' + px(-zCrit) + '" y="' + (oy + 17) + '" text-anchor="middle" font-size="10.5" fill="#dc2626">−' + zCrit.toFixed(2) + '</text>' : '') +
        (tail !== 'left' ? '<text x="' + px(zCrit) + '" y="' + (oy + 17) + '" text-anchor="middle" font-size="10.5" fill="#dc2626">+' + zCrit.toFixed(2) + '</text>' : '') +
        '<text x="34" y="34" font-size="10.5" fill="#dc2626" font-weight="700">Vùng đỏ = Miền bác bỏ (tổng α = ' + (alpha * 100) + '%)</text>';

      badge.className = 'badge ' + (reject ? 'badge-danger' : 'badge-success');
      badge.textContent = reject ? 'Reject H₀' : 'Not reject H₀';
      resEl.innerHTML =
        '<strong>t quan sát = ' + tVal.toFixed(2) + '</strong> · <strong>P-value ≈ ' + pVal.toFixed(4) + '</strong> · α = ' + alpha.toFixed(2) +
        ' ⇒ <strong style="color:' + tColor + '">' + (reject ? 'P-value < α ⇒ BÁC BỎ H₀!' : 'P-value ≥ α ⇒ CHƯA BÁC BỎ H₀.') + '</strong>';
    }

    tailEl.addEventListener('change', draw);
    alphaEl.addEventListener('change', draw);
    tEl.addEventListener('input', draw);
    draw();
  }

  window.Etrics.widgets = {
    tCritApprox: tCritApprox,
    render: function (name, container) {
      if (!container) return;
      if (name === 'empiricalSteps') renderEmpiricalSteps(container);
      else if (name === 'correlationExplorer') renderCorrelationExplorer(container);
      else if (name === 'normalExplorer') renderNormalExplorer(container);
      else if (name === 'targetExplorer') renderTargetExplorer(container);
      else if (name === 'ciCalculator') renderCiCalculator(container);
      else if (name === 'hypothesisExplorer') renderHypothesisExplorer(container);
    }
  };
})();
