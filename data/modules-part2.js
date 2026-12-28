/* =========================================================
   Chapter 1 Lessons — Part 2: Modules 5 to 8
   Strictly distinguishes Official Slide Content vs Supplement
   ========================================================= */
(function () {
  var L = window.Etrics.curriculum.lessons;
  var u = window.Etrics.util;

  /* ---------- MODULE 5: Mean, Variance, SD, Standard Error ---------- */
  L.m5 = {
    id: 'm5',
    officialNote: 'Slide 17 chỉ liệt kê tên 4 thước đo và bảng ký hiệu (μ/x̄, σ²/s², σ/s, se(x̄)); công thức se(x̄) = s/√n xuất hiện ở Slide 21. Toàn bộ công thức tính chi tiết và giải thích bậc tự do (n−1) dưới đây là Phần bổ trợ nền tảng giúp người mất gốc hiểu bản chất.',
    terms: [
      { en: 'Mean', vi: 'Trung bình cộng', note: 'Giá trị đại diện ở giữa của tập dữ liệu: μ (tổng thể), x̄ (mẫu).' },
      { en: 'Variance', vi: 'Phương sai', note: 'Đo độ phân tán bình phương quanh trung bình: σ², s².' },
      { en: 'Standard Deviation (SD)', vi: 'Độ lệch chuẩn', note: 'Căn bậc hai của phương sai — cùng đơn vị với dữ liệu gốc: σ, s.' },
      { en: 'Standard Error (SE)', vi: 'Sai số chuẩn của trung bình mẫu', note: 'Đo độ dao động của x̄ giữa các mẫu khác nhau: se(x̄) = s / √n.' },
      { en: 'Degrees of freedom (df)', vi: 'Bậc tự do', note: 'Số giá trị được tự do biến thiên (với mẫu 1 biến: df = n − 1).' }
    ],
    steps: [
      {
        num: 1, tag: 'slide', source: 'Slide 17, 21, 25',
        title: 'Giới thiệu: Học 4 thước đo này để làm gì?',
        html: '<p>Giả sử bạn hỏi thu nhập trung bình của 2 nhóm sinh viên mới ra trường đều là <strong>10 triệu/tháng</strong>. Nhưng nhóm A ai cũng nhận 9–11 triệu, còn nhóm B có người 2 triệu và có người 18 triệu! Nếu chỉ nhìn <strong>Mean</strong> thì tưởng 2 nhóm giống hệt nhau.</p>' +
              '<p>Module 5 dạy bạn 4 con số thống kê mô tả sống còn (cũng xuất hiện ngay trong bài tập dữ liệu <code>VHLSS</code> ở Slide 25): <strong>Mean, Variance, Standard Deviation</strong> và <strong>Standard Error</strong> — nền móng để tính Khoảng tin cậy (Module 10) và Kiểm định t (Module 11).</p>'
      },
      {
        num: 2, tag: 'supp', source: 'Bổ trợ nền tảng',
        title: 'Giải thích từng khái niệm bằng ngôn ngữ đơn giản',
        html: '<ul><li><strong>Mean (' + u.mi(u.bar('x')) + '):</strong> Chia đều tổng giá trị cho số người. Ví dụ: điểm trung bình học kỳ.</li>' +
              '<li><strong>Variance (' + u.mi('s<sup>2</sup>') + '):</strong> Mỗi người cách trung bình bao xa? Bình phương lên (để âm và dương không tự triệt tiêu nhau) rồi lấy trung bình. Nhược điểm: đơn vị bị bình phương (VD: "triệu đồng²" — khó hình dung!).</li>' +
              '<li><strong>Standard Deviation (' + u.mi('s') + '):</strong> Lấy căn bậc hai của phương sai để trả về <strong>đơn vị gốc</strong> (triệu đồng, điểm thi). Cho biết dữ liệu nằm <em>chụm lại</em> hay <em>tản mác</em> quanh trung bình.</li>' +
              '<li><strong>Standard Error (' + u.mi('se(' + u.bar('x') + ')') + '):</strong> KHÁC với ' + u.mi('s') + '! Nó không đo độ phân tán giữa từng cá nhân, mà đo <strong>độ chính xác của con số trung bình mẫu ' + u.mi(u.bar('x')) + '</strong> khi ta lấy mẫu cỡ ' + u.mi('n') + '.</li></ul>'
      },
      {
        num: 3, tag: 'supp', source: 'Bổ trợ nền tảng',
        title: 'Bản chất: Tại sao chia cho (n − 1) ở phương sai mẫu & chia √n ở SE?',
        html: '<ul><li><strong>Tại sao chia ' + u.mi('n − 1') + ' thay vì ' + u.mi('n') + '?</strong> Vì ta không biết ' + u.mi('μ') + ' thật mà phải dùng ' + u.mi(u.bar('x')) + ' thay thế. Dữ liệu bao giờ cũng nằm gần ' + u.mi(u.bar('x')) + ' hơn là ' + u.mi('μ') + ', nên nếu chia cho ' + u.mi('n') + ' phương sai sẽ bị ước lượng <em>hơi nhỏ quá</em>. Chia cho ' + u.mi('n − 1') + ' giúp ' + u.mi('s<sup>2</sup>') + ' trở thành ước lượng <strong>không chệch</strong> cho ' + u.mi('σ<sup>2</sup>') + '!</li>' +
              '<li><strong>Tại sao ' + u.mi('se(' + u.bar('x') + ') = s / √n') + '?</strong> Khi cỡ mẫu ' + u.mi('n') + ' tăng lên (VD: từ 25 lên 100, gấp 4 lần), độ bất định khi đoán ' + u.mi('μ') + ' giảm đi một nửa (' + u.mi('√4 = 2') + ')! Càng nhiều dữ liệu → trung bình mẫu càng đáng tin.</li></ul>'
      },
      {
        num: 4, tag: 'supp', source: 'Ví dụ thực tế',
        title: 'Ví dụ thực tế: So sánh độ ổn định điểm thi 2 lớp',
        html: '<div class="grid grid-2">' +
              '<div class="card card-compact"><h3>Lớp A (Ổn định)</h3><p class="small">Điểm: 7, 7, 8, 8, 7.5 → Mean = <strong>7.5</strong>. Khoảng cách tới 7.5 rất nhỏ → ' + u.mi('s ≈ 0.5') + '.</p></div>' +
              '<div class="card card-compact"><h3>Lớp B (Phân hóa mạnh)</h3><p class="small">Điểm: 4, 6, 7.5, 9, 11? (thay 10): 4, 6, 7.5, 10, 10 → Mean = <strong>7.5</strong>. Người cao kẻ thấp → ' + u.mi('s ≈ 2.6') + '.</p></div>' +
              '</div><p class="small muted">→ Trong tài chính, <strong>độ lệch chuẩn</strong> còn được dùng để đo <strong>rủi ro</strong>: lợi nhuận trung bình giống nhau nhưng cổ phiếu nào có ' + u.mi('s') + ' lớn hơn thì rủi ro hơn!</p>'
      },
      {
        num: 5, tag: 'supp', source: 'Công thức (Bổ trợ + Slide 17, 21)',
        title: 'Công thức và giải thích từng ký hiệu',
        html: '<div class="formula-box supp"><div class="formula-label"><span>Bộ công thức mẫu (tính tay)</span><span class="badge badge-supp">Bổ trợ nền tảng (SE theo Slide 21)</span></div>' +
              u.md(u.bar('x') + ' = ' + u.frac('1', 'n') + ' &Sigma;<sub>i=1</sub><sup>n</sup> x<sub>i</sub> &nbsp;&nbsp;|&nbsp;&nbsp; s<sup>2</sup> = ' + u.frac('1', 'n &minus; 1') + ' &Sigma;<sub>i=1</sub><sup>n</sup> (x<sub>i</sub> &minus; ' + u.bar('x') + ')<sup>2</sup>') +
              u.md('s = ' + u.sqrt('s<sup>2</sup>') + ' &nbsp;&nbsp;|&nbsp;&nbsp; se(' + u.bar('x') + ') = ' + u.frac('s', u.sqrt('n'))) +
              '</div>' +
              '<div class="table-scroll"><table class="symbol-table"><thead><tr><th>Ký hiệu</th><th>Ý nghĩa</th><th>Đơn vị</th></tr></thead><tbody>' +
              '<tr><td>' + u.mi('x<sub>i</sub>') + '</td><td>Giá trị của quan sát thứ ' + u.mi('i') + '</td><td>Đơn vị biến X</td></tr>' +
              '<tr><td>' + u.mi('n') + '</td><td>Số lượng quan sát trong mẫu (cỡ mẫu)</td><td>Không đơn vị</td></tr>' +
              '<tr><td>' + u.mi('s<sup>2</sup>') + '</td><td>Phương sai mẫu (chia ' + u.mi('n−1') + ')</td><td>(Đơn vị X)²</td></tr>' +
              '<tr><td>' + u.mi('s') + '</td><td>Độ lệch chuẩn mẫu</td><td>Đơn vị biến X</td></tr>' +
              '<tr><td>' + u.mi('se(' + u.bar('x') + ')') + '</td><td>Sai số chuẩn của trung bình mẫu (Slide 21)</td><td>Đơn vị biến X</td></tr>' +
              '</tbody></table></div>'
      },
      {
        num: 6, tag: 'supp', source: 'Bổ trợ — Tính tay từng bước',
        title: 'Ví dụ tính toán từng bước: Chi tiêu cà phê/tuần (nghìn đồng)',
        html: '<p><strong>Đề bài:</strong> Khảo sát 5 sinh viên, số tiền uống cà phê/tuần (nghìn đồng) là: <strong>' + u.mi('x = {40, 60, 80, 100, 120}') + '</strong>. Tính ' + u.mi(u.bar('x') + ', s<sup>2</sup>, s, se(' + u.bar('x') + ')') + '.</p>' +
              '<button class="btn btn-soft btn-sm js-toggle-hint" data-target="m5-hint" type="button">Hiện gợi ý bước đầu</button>' +
              '<div id="m5-hint" class="hint-panel hidden">Cỡ mẫu n = 5, nên mẫu số phương sai là n − 1 = 4 (KHÔNG phải 5!). Luôn tính trung bình cộng trước rồi lấy từng số trừ đi trung bình.</div>' +
              '<div class="worked-step"><div class="worked-step-num">1</div><div><strong>Mean:</strong> ' + u.mi(u.bar('x') + ' = (40 + 60 + 80 + 100 + 120) / 5 = 400 / 5 = <strong>80</strong>') + ' (nghìn đồng).</div></div>' +
              '<div class="worked-step"><div class="worked-step-num">2</div><div><strong>Độ lệch bình phương:</strong> (40−80)² = 1600; (60−80)² = 400; (80−80)² = 0; (100−80)² = 400; (120−80)² = 1600. Tổng = <strong>4000</strong>.</div></div>' +
              '<div class="worked-step"><div class="worked-step-num">3</div><div><strong>Variance:</strong> ' + u.mi('s<sup>2</sup> = 4000 / (5 − 1) = 4000 / 4 = <strong>1000</strong>') + ' (nghìn đồng²).</div></div>' +
              '<div class="worked-step"><div class="worked-step-num">4</div><div><strong>SD:</strong> ' + u.mi('s = √1000 ≈ <strong>31.62</strong>') + ' (nghìn đồng).</div></div>' +
              '<div class="worked-step"><div class="worked-step-num">5</div><div><strong>SE:</strong> ' + u.mi('se(' + u.bar('x') + ') = 31.62 / √5 ≈ 31.62 / 2.236 ≈ <strong>14.14</strong>') + ' (nghìn đồng).</div></div>'
      },
      {
        num: 7, tag: 'supp', source: 'Phân biệt dễ nhầm',
        title: 'Phân biệt: Standard Deviation (s) vs Standard Error (se)',
        html: '<div class="table-scroll"><table class="data-table"><thead><tr><th>Đặc điểm</th><th>Standard Deviation (' + u.mi('s') + ')</th><th>Standard Error (' + u.mi('se(' + u.bar('x') + ')') + ')</th></tr></thead><tbody>' +
              '<tr><td>Đo cái gì?</td><td>Mức độ phân tán của <strong>từng cá nhân</strong> quanh ' + u.mi(u.bar('x')) + '.</td><td>Mức độ dao động của <strong>chính ' + u.mi(u.bar('x')) + '</strong> khi đổi mẫu khác.</td></tr>' +
              '<tr><td>Khi ' + u.mi('n') + ' tăng lên rất lớn</td><td>Tiến về hằng số ' + u.mi('σ') + ' (KHÔNG về 0!).</td><td><strong>Tiến về 0</strong> (ước lượng càng chính xác!).</td></tr>' +
              '<tr><td>Quan hệ</td><td colspan="2">' + u.mi('se(' + u.bar('x') + ') = s / √n') + ' ⇒ luôn nhỏ hơn hoặc bằng ' + u.mi('s') + ' (khi ' + u.mi('n ≥ 1') + ').</td></tr>' +
              '</tbody></table></div>'
      },
      {
        num: 8, tag: 'supp', source: 'Ứng dụng thi cử',
        title: 'Cách nhận diện & lỗi tính toán hay mất điểm',
        html: '<ul><li><strong>Bẫy 1:</strong> Đề cho <em>variance</em> ' + u.mi('s<sup>2</sup> = 25') + ' nhưng bạn thay luôn 25 vào công thức SE mà quên lấy căn thành ' + u.mi('s = 5') + '!</li>' +
              '<li><strong>Bẫy 2:</strong> Quên căn bậc hai ở mẫu số của SE (lấy ' + u.mi('s / n') + ' thay vì ' + u.mi('s / √n') + ').</li>' +
              '<li><strong>Bẫy 3:</strong> Nếu câu hỏi muốn gấp đôi độ chính xác (giảm SE đi 2 lần), bạn phải tăng cỡ mẫu <strong>gấp 4 lần</strong> (không phải 2 lần!).</li></ul>'
      }
    ],
    quizIds: ['q_m5_1', 'q_m5_2', 'q_m5_3']
  };

  /* ---------- MODULE 6: Covariance and Correlation ---------- */
  L.m6 = {
    id: 'm6',
    officialNote: 'Dựa trên Slide 17 (Cov, ρ, R), Slide 18 (biểu đồ phân tán r = 0.5, 0.8, −0.5, 0; lưu ý slide viết nhầm "Week" → Weak) và Slide 24 (output R cov(x,y), cor(x,y)). Công thức tính và lưu ý "correlation ≠ causation" là Phần bổ trợ.',
    terms: [
      { en: 'Covariance (Cov)', vi: 'Hiệp phương sai', note: 'Đo chiều hướng cùng biến thiên giữa 2 biến (có đơn vị đo).' },
      { en: 'Correlation (ρ / R / r)', vi: 'Hệ số tương quan', note: 'Đo cả chiều hướng VÀ mức độ mạnh/yếu của quan hệ tuyến tính giữa 2 biến định lượng, nằm trong [−1, 1].' },
      { en: 'Positively / Negatively correlated', vi: 'Tương quan dương / âm', note: 'Dương: cùng tăng cùng giảm. Âm: một biến tăng, biến kia giảm (Slide 18).' },
      { en: 'No correlation', vi: 'Không tương quan tuyến tính', note: 'r = 0: các điểm phân tán ngẫu nhiên, không tạo xu hướng đường thẳng (Slide 18).' }
    ],
    steps: [
      {
        num: 1, tag: 'slide', source: 'Slide 17–18',
        title: 'Giới thiệu: Tại sao cần đo mối liên hệ giữa 2 biến?',
        html: '<p>Ở Module 5, ta chỉ nhìn <strong>1 biến</strong> một mình. Nhưng Kinh tế lượng nghiên cứu <strong>mối quan hệ giữa các biến</strong> (thu nhập ↔ chi tiêu, số giờ học ↔ điểm thi, giá cả ↔ lượng cầu).</p>' +
              '<p>Module 6 dạy bạn 2 công cụ đầu tiên để kiểm tra nhanh xem hai biến định lượng (<em>two scale variables</em> — Slide 18) có đi cùng nhau hay không, và đọc đúng kết quả R (Slide 24).</p>'
      },
      {
        num: 2, tag: 'supp', source: 'Giải thích trực quan',
        title: 'Giải thích đơn giản: "Đi cùng nhau" nghĩa là sao?',
        html: '<ul><li><strong>Tương quan dương (' + u.mi('r &gt; 0') + '):</strong> Học nhiều → điểm cao; thu nhập tăng → chi tiêu tăng. Hai biến kéo nhau cùng đi lên.</li>' +
              '<li><strong>Tương quan âm (' + u.mi('r &lt; 0') + '):</strong> Giá vé tăng → số người mua giảm; nghỉ học nhiều → điểm thi giảm. Hai biến đi ngược chiều.</li>' +
              '<li><strong>Không tương quan (' + u.mi('r ≈ 0') + '):</strong> Cỡ giày của bạn và điểm thi Kinh tế lượng — chẳng liên quan tuyến tính gì nhau!</li></ul>'
      },
      {
        num: 3, tag: 'supp', source: 'Bổ trợ nền tảng',
        title: 'Bản chất: Tại sao có Cov rồi vẫn phải cần thêm Correlation (r)?',
        html: '<p>Nhược điểm lớn nhất của <strong>Covariance</strong> là <strong>phụ thuộc vào đơn vị đo</strong>! Ví dụ: nếu bạn đo thu nhập bằng VND thay vì triệu VND, Cov lập tức phình to gấp <strong>1.000.000 lần</strong> — dù mối quan hệ giữa thu nhập và chi tiêu chẳng hề thay đổi!</p>' +
              '<p><strong>Correlation (' + u.mi('r') + ')</strong> giải quyết bằng cách chia Cov cho ' + u.mi('s<sub>x</sub> · s<sub>y</sub>') + ' để <strong>khử sạch đơn vị đo</strong>. Kết quả luôn bị khóa gọn trong khoảng <strong>' + u.mi('[−1, +1]') + '</strong>, nhìn phát biết ngay mạnh hay yếu!</p>'
      },
      {
        num: 4, tag: 'slide', source: 'Slide 18, 25',
        title: 'Ví dụ thực tế & Biểu đồ phân tán chuẩn Slide 18',
        html: '<p>Trên <strong>Slide 18</strong>, giảng viên minh họa 4 trường hợp tương quan giữa 2 biến định lượng (<em>between two scale variables</em>):</p>' +
              '<ul><li>' + u.mi('r = 0.5') + ': <strong>Positively — Weak</strong> (Dương, tương đối yếu; slide gốc gõ nhầm "Week").</li>' +
              '<li>' + u.mi('r = 0.8') + ': <strong>Positively — Strong</strong> (Dương, mạnh — các điểm xếp sát đường đi lên).</li>' +
              '<li>' + u.mi('r = −0.5') + ': <strong>Negatively</strong> (Âm — các điểm đi xuống từ trái sang phải).</li>' +
              '<li>' + u.mi('r = 0') + ': <strong>No correlated</strong> (Không tương quan — các điểm rải đều như đám mây).</li></ul>' +
              '<p class="small muted">Bài tập <code>VHLSS</code> (Slide 25) yêu cầu tính tương quan giữa <em>consum và income</em>; <em>consph và incph</em> (chi tiêu và thu nhập hộ / bình quân đầu người).</p>'
      },
      {
        num: 5, tag: 'supp', source: 'Công thức (Bổ trợ cho Slide 17)',
        title: 'Công thức tính Covariance và Correlation',
        html: '<div class="formula-box supp"><div class="formula-label"><span>Hiệp phương sai &amp; Hệ số tương quan mẫu</span><span class="badge badge-supp">Bổ trợ nền tảng</span></div>' +
              u.md('Cov(X, Y) = ' + u.frac('1', 'n &minus; 1') + ' &Sigma;<sub>i=1</sub><sup>n</sup> (x<sub>i</sub> &minus; ' + u.bar('x') + ')(y<sub>i</sub> &minus; ' + u.bar('y') + ')') +
              u.md('r = ' + u.frac('Cov(X, Y)', 's<sub>x</sub> &middot; s<sub>y</sub>') + ' &nbsp;&nbsp;&nbsp; (luôn có &nbsp; &minus;1 &le; r &le; 1)') +
              '</div>' +
              '<p class="small"><strong>Cách đọc độ mạnh của ' + u.mi('|r|') + ' (gợi ý tham khảo Bổ trợ):</strong> ' + u.mi('|r| ≈ 0') + ' (không/rất yếu), ' + u.mi('0.3 ≤ |r| &lt; 0.7') + ' (yếu đến trung bình), ' + u.mi('|r| ≥ 0.7') + ' (mạnh), ' + u.mi('|r| = 1') + ' (tuyến tính hoàn hảo).</p>'
      },
      {
        num: 6, tag: 'slide', source: 'Slide 24 + Bổ trợ',
        title: 'Ví dụ tính toán & Đọc output phần mềm R (Slide 24)',
        html: '<p><strong>1) Output gốc trên Slide 24:</strong></p>' +
              '<div class="r-block">&gt; cov(x,y)   [1] 13.75\n&gt; cor(x,y)   [1] 02717   # Lưu ý: slide in thiếu dấu chấm -> hiểu là 0.2717</div>' +
              '<p class="small">Cách đọc: ' + u.mi('Cov = 13.75 &gt; 0') + ' cho biết hai biến cùng chiều; nhưng phải nhìn ' + u.mi('r = 0.2717') + ' mới biết đây là mối quan hệ tuyến tính <strong>dương nhưng khá yếu</strong>!</p>' +
              '<p><strong>2) Bài tập tính tay nhanh (Bổ trợ):</strong> Giả sử biết ' + u.mi('Cov(X,Y) = 13.75') + ', ' + u.mi('s<sub>x</sub> = 5') + ', ' + u.mi('s<sub>y</sub> = 10.12') + '. Hãy tính ' + u.mi('r') + ':</p>' +
              '<button class="btn btn-soft btn-sm js-toggle-hint" data-target="m6-hint" type="button">Hiện gợi ý</button>' +
              '<div id="m6-hint" class="hint-panel hidden">Chỉ cần chia Cov(X,Y) cho tích (s_x × s_y) rồi kiểm tra kết quả có nằm trong [−1, 1] không!</div>' +
              '<div class="worked-step"><div class="worked-step-num">1</div><div>' + u.mi('s<sub>x</sub> · s<sub>y</sub> = 5 × 10.12 = 50.6') + '.</div></div>' +
              '<div class="worked-step"><div class="worked-step-num">2</div><div>' + u.mi('r = 13.75 / 50.6 ≈ <strong>0.2717</strong>') + ' — khớp đúng với kết quả R trên Slide 24!</div></div>'
      },
      {
        num: 7, tag: 'supp', source: 'Phân biệt dễ nhầm',
        title: 'Phân biệt: Cov vs r, và Tương quan vs Nhân quả',
        html: '<div class="table-scroll"><table class="data-table"><thead><tr><th>Cặp dễ nhầm</th><th>Điểm khác biệt cốt lõi</th></tr></thead><tbody>' +
              '<tr><td><strong>Cov vs r</strong></td><td>Cov chỉ cho biết <em>chiều dấu (+/−)</em>, không giới hạn giá trị. <strong>r</strong> bị chuẩn hóa trong [−1, 1], biết cả <em>chiều lẫn độ mạnh</em>.</td></tr>' +
              '<tr><td><strong>Correlation vs Causation</strong></td><td>Tương quan <strong>KHÔNG suy ra nhân quả</strong>! VD: doanh số kem và số ca đuối nước cùng tăng mạnh vào mùa hè (' + u.mi('r &gt; 0') + '), nhưng ăn kem không gây đuối nước — thủ phạm chung là <em>thời tiết nóng</em>.</td></tr>' +
              '</tbody></table></div>'
      },
      {
        num: 8, tag: 'supp', source: 'Ứng dụng thi cử',
        title: 'Cách nhận diện & bẫy hay gặp trong đề thi Module 6',
        html: '<ul><li>Đề cho ' + u.mi('r = −0.85') + ' và ' + u.mi('r = 0.6') + ' rồi hỏi mối quan hệ nào <strong>chặt/mạnh hơn</strong>? → Đáp án là <strong>' + u.mi('−0.85') + '</strong>! Vì so độ lớn tuyệt đối ' + u.mi('|−0.85| = 0.85 &gt; |0.6|') + '.</li>' +
              '<li>Nếu tính ra ' + u.mi('r = 1.45') + ' hoặc ' + u.mi('r = −1.2') + ' → chắc chắn bạn đã tính sai (quên chia cho ' + u.mi('s<sub>x</sub>s<sub>y</sub>') + ' hoặc bấm máy nhầm!).</li></ul>'
      }
    ],
    quizIds: ['q_m6_1', 'q_m6_2', 'q_m6_3']
  };

  /* ---------- MODULE 7: Probability Distribution & Random Variable ---------- */
  L.m7 = {
    id: 'm7',
    officialNote: 'Dựa trên 2 gạch đầu dòng đầu tiên của Slide 19 (Etrics_Chap1.pptx): Random variable X; Discrete (xᵢ ↔ pᵢ: Σpᵢ = 1) và Continuous (x ↔ f(x)). Giải thích PDF/diện tích và ví dụ tung xúc xắc/chiều cao là Phần bổ trợ.',
    terms: [
      { en: 'Random variable (X)', vi: 'Biến ngẫu nhiên', note: 'Đại lượng nhận giá trị bằng số phụ thuộc vào kết quả ngẫu nhiên (Slide 19).' },
      { en: 'Probability distribution', vi: 'Phân phối xác suất', note: 'Quy tắc gán xác suất cho mọi giá trị có thể xảy ra của X (Slide 19).' },
      { en: 'Discrete distribution', vi: 'Phân phối rời rạc', note: 'Mỗi giá trị xᵢ đi kèm một xác suất pᵢ sao cho Σpᵢ = 1 (Slide 19).' },
      { en: 'Continuous distribution', vi: 'Phân phối liên tục', note: 'Được mô tả bằng hàm mật độ xác suất f(x) (Slide 19).' }
    ],
    steps: [
      {
        num: 1, tag: 'slide', source: 'Slide 19',
        title: 'Giới thiệu: Tại sao Kinh tế lượng phải học xác suất?',
        html: '<p>Trong Kinh tế lượng, mọi dữ liệu bạn lấy mẫu (lương của 100 người, GDP năm sau, sai số ' + u.mi('u') + ') đều chứa <strong>yếu tố bất định / ngẫu nhiên</strong>. Biến ngẫu nhiên và phân phối xác suất giúp ta chuyển sự “mơ hồ” thành <strong>con số có thể kiểm soát</strong> (như xác suất sai lầm 5% khi kiểm định!).</p>'
      },
      {
        num: 2, tag: 'supp', source: 'Bổ trợ nền tảng',
        title: 'Giải thích đơn giản: Biến ngẫu nhiên là gì?',
        html: '<p><strong>Biến ngẫu nhiên ' + u.mi('X') + '</strong> giống như một <em>cái hộp bí mật</em> mà trước khi mở bạn chưa biết chắc bên trong là số mấy, nhưng bạn biết danh sách các số có thể xuất hiện và khả năng (xác suất) của từng số.</p>' +
              '<p>Chú ý quy ước viết: Chữ <strong>in hoa</strong> ' + u.mi('X') + ' là biến ngẫu nhiên (chưa xảy ra); chữ <strong>thường</strong> ' + u.mi('x') + ' là một giá trị cụ thể quan sát được.</p>'
      },
      {
        num: 3, tag: 'slide', source: 'Slide 19',
        title: 'Bản chất: Rời rạc (pᵢ) khác Liên tục (f(x)) ở điểm nào?',
        html: '<div class="grid grid-2">' +
              '<div class="card card-compact"><h3>Rời rạc (Discrete)</h3><p class="small">Đếm được từng nấc: 0, 1, 2, 3... Mỗi giá trị ' + u.mi('x<sub>i</sub>') + ' có một xác suất riêng ' + u.mi('p<sub>i</sub>') + '. Cộng tất cả lại <strong>phải bằng đúng 1</strong> (100%) — không được thiếu cũng không được dư!</p></div>' +
              '<div class="card card-compact"><h3>Liên tục (Continuous)</h3><p class="small">Có vô số giá trị nằm liền kề nhau trên trục số thực (VD: thu nhập 12.345... triệu). Vì có vô số điểm, xác suất rơi <strong>đúng một điểm chính xác bằng 0</strong>! Thay vào đó ta đo <strong>diện tích dưới đường cong ' + u.mi('f(x)') + '</strong> trên một khoảng ' + u.mi('[a, b]') + '.</p></div>' +
              '</div>'
      },
      {
        num: 4, tag: 'supp', source: 'Ví dụ thực tế',
        title: 'Ví dụ thực tế: Số hợp đồng chốt được vs Mức lương thực tế',
        html: '<ul><li><strong>Biến rời rạc:</strong> Số khách hàng mua gói bảo hiểm của 1 nhân viên trong ngày: ' + u.mi('X ∈ {0, 1, 2, 3}') + ' với xác suất lần lượt 0.2, 0.4, 0.3, 0.1. Kiểm tra: ' + u.mi('0.2 + 0.4 + 0.3 + 0.1 = 1') + ' (hợp lệ!).</li>' +
              '<li><strong>Biến liên tục:</strong> Mức lương khởi điểm (triệu VND) của sinh viên mới tốt nghiệp, hay thời gian chờ giao hàng GrabFood (phút). Ta chỉ hỏi “xác suất lương từ 8 đến 12 triệu là bao nhiêu?”.</li></ul>'
      },
      {
        num: 5, tag: 'slide', source: 'Slide 19',
        title: 'Công thức chuẩn trên Slide 19 (kèm điều kiện bổ trợ)',
        html: '<div class="formula-box"><div class="formula-label"><span>Hai dạng phân phối xác suất</span><span class="badge badge-slide">Slide 19</span></div>' +
              u.md('<strong>Rời rạc:</strong> &nbsp; x<sub>i</sub> &harr; p<sub>i</sub> &nbsp; với &nbsp; <strong>&Sigma; p<sub>i</sub> = 1</strong> &nbsp; (và p<sub>i</sub> &ge; 0)') +
              u.md('<strong>Liên tục:</strong> &nbsp; x &harr; f(x) &nbsp; (hàm mật độ xác suất)') +
              '</div>' +
              '<div class="callout callout-supp"><div class="callout-title">📘 Tính chất của hàm mật độ f(x) (Bổ trợ)</div>(1) ' + u.mi('f(x) ≥ 0') + ' với mọi ' + u.mi('x') + '. (2) Tổng diện tích dưới toàn bộ đường cong bằng 1 (' + u.mi('100%') + '). (3) ' + u.mi('P(a ≤ X ≤ b)') + ' = diện tích hình nằm dưới ' + u.mi('f(x)') + ' từ ' + u.mi('a') + ' đến ' + u.mi('b') + '.</div>'
      },
      {
        num: 6, tag: 'supp', source: 'Tính toán từng bước',
        title: 'Ví dụ tính toán: Tìm xác suất còn thiếu trong bảng rời rạc',
        html: '<p><strong>Đề bài:</strong> Một cửa hàng bán được ' + u.mi('X') + ' chiếc laptop mỗi ngày theo bảng: ' + u.mi('x=0 (p=0.1), x=1 (p=0.35), x=2 (p=?), x=3 (p=0.25)') + '. Tìm ' + u.mi('p') + ' khi ' + u.mi('x=2') + ' và tính xác suất bán được <strong>ít nhất 2 chiếc</strong>.</p>' +
              '<button class="btn btn-soft btn-sm js-toggle-hint" data-target="m7-hint" type="button">Hiện gợi ý</button>' +
              '<div id="m7-hint" class="hint-panel hidden">Dùng điều kiện Σpᵢ = 1 trên Slide 19 để tìm xác suất còn thiếu, sau đó cộng các trường hợp x ≥ 2.</div>' +
              '<div class="worked-step"><div class="worked-step-num">1</div><div>' + u.mi('0.1 + 0.35 + p<sub>2</sub> + 0.25 = 1 ⇒ 0.70 + p<sub>2</sub> = 1 ⇒ <strong>p<sub>2</sub> = 0.30</strong>') + '.</div></div>' +
              '<div class="worked-step"><div class="worked-step-num">2</div><div>“Ít nhất 2 chiếc” nghĩa là ' + u.mi('X ≥ 2') + ', gồm ' + u.mi('x = 2') + ' và ' + u.mi('x = 3') + '.</div></div>' +
              '<div class="worked-step"><div class="worked-step-num">3</div><div>' + u.mi('P(X ≥ 2) = p<sub>2</sub> + p<sub>3</sub> = 0.30 + 0.25 = <strong>0.55</strong>') + ' (55%).</div></div>'
      },
      {
        num: 7, tag: 'supp', source: 'Phân biệt dễ nhầm',
        title: 'Phân biệt: Xác suất pᵢ vs Mật độ f(x)',
        html: '<div class="table-scroll"><table class="data-table"><thead><tr><th>Đặc điểm</th><th>Rời rạc (' + u.mi('p<sub>i</sub>') + ')</th><th>Liên tục (' + u.mi('f(x)') + ')</th></tr></thead><tbody>' +
              '<tr><td>Có thể lớn hơn 1 không?</td><td><strong>KHÔNG</strong> (luôn ∈ [0, 1]).</td><td><strong>CÓ</strong> (mật độ tại 1 điểm có thể &gt; 1 miễn tổng diện tích = 1).</td></tr>' +
              '<tr><td>' + u.mi('P(X = a)') + '</td><td>Có thể &gt; 0 (chính là ' + u.mi('p<sub>a</sub>') + ').</td><td>Luôn bằng <strong>0</strong>.</td></tr>' +
              '</tbody></table></div>'
      },
      {
        num: 8, tag: 'supp', source: 'Ứng dụng thi cử',
        title: 'Cách nhận diện & ứng dụng sang kiểm định ở Module 11',
        html: '<ul><li>Gặp bảng xác suất rời rạc có ẩn ' + u.mi('k') + ' → việc đầu tiên là cho <strong>tổng xác suất = 1</strong> để giải tìm ' + u.mi('k') + '.</li>' +
              '<li>Khi sang Module 10–11, đường cong phân phối chuẩn và phân phối Student ' + u.mi('t') + ' chính là các phân phối liên tục: <strong>P-value và mức ý nghĩa α đều là DIỆN TÍCH ở phần đuôi của đường cong!</strong></li></ul>'
      }
    ],
    quizIds: ['q_m7_1', 'q_m7_2', 'q_m7_3']
  };

  /* ---------- MODULE 8: Expected Value, Variance & Normal Distribution ---------- */
  L.m8 = {
    id: 'm8',
    officialNote: 'Dựa trên 4 gạch đầu dòng cuối của Slide 19: E(X) = μ_X; V(X) or Var(X) = σ²_X; Standard Deviation σ_X; Normality distribution X ~ N(μ, σ²). Công thức tính rời rạc, tính chất tuyến tính và quy tắc 68–95–99.7% là Phần bổ trợ nền tảng.',
    terms: [
      { en: 'Expected value / Expectation', vi: 'Kỳ vọng toán', note: 'Giá trị trung bình theo trọng số xác suất: E(X) = μ_X (Slide 19).' },
      { en: 'Variance of X', vi: 'Phương sai của biến ngẫu nhiên', note: 'Ký hiệu V(X) hoặc Var(X) = σ²_X (Slide 19).' },
      { en: 'Standard Deviation', vi: 'Độ lệch chuẩn', note: 'Ký hiệu σ_X = √Var(X) (Slide 19).' },
      { en: 'Normal distribution', vi: 'Phân phối chuẩn', note: 'Ký hiệu X ~ N(μ, σ²), hình chuông đối xứng quanh μ (Slide 19).' }
    ],
    steps: [
      {
        num: 1, tag: 'slide', source: 'Slide 19',
        title: 'Giới thiệu: Học Kỳ vọng và Phân phối chuẩn để làm gì?',
        html: '<p><strong>Kỳ vọng ' + u.mi('E(X)') + '</strong> là khái niệm quan trọng nhất để hiểu tính <em>không chệch</em> ở Module 9 (' + u.mi('E(' + u.hat('θ') + ') = θ') + '). Còn <strong>Phân phối chuẩn ' + u.mi('X ~ N(μ, σ<sup>2</sup>)') + '</strong> chính là “chiếc chìa khóa vàng” mở cửa Khoảng tin cậy (Module 10) và Kiểm định giả thuyết (Module 11)!</p>'
      },
      {
        num: 2, tag: 'supp', source: 'Bổ trợ nền tảng',
        title: 'Giải thích đơn giản: Kỳ vọng khác gì Trung bình cộng thông thường?',
        html: '<p>Ở trung bình cộng, mọi giá trị đều quan trọng như nhau. Nhưng với biến ngẫu nhiên, có kết quả xảy ra thường xuyên hơn (xác suất cao hơn). <strong>Kỳ vọng ' + u.mi('E(X)') + '</strong> chính là trung bình dài hạn <strong>có trọng số là xác suất</strong> — giống như nếu bạn chơi trò chơi 10.000 lần thì trung bình mỗi ván lời bao nhiêu!</p>' +
              '<p>Còn <strong>Phân phối chuẩn</strong> là đường cong hình chiếc chuông đối xứng tuyệt đẹp: đa số giá trị tụ lại quanh trung bình ' + u.mi('μ') + ', càng xa ' + u.mi('μ') + ' thì càng hiếm gặp (VD: chiều cao người trưởng thành, điểm thi đại học trên diện rộng, sai số ngẫu nhiên).</p>'
      },
      {
        num: 3, tag: 'supp', source: 'Bổ trợ nền tảng',
        title: 'Bản chất: Hai tham số μ và σ² điều khiển đường cong chuẩn như thế nào?',
        html: '<ul><li><strong>' + u.mi('μ') + ' (Trung bình / Kỳ vọng):</strong> Quyết định <strong>vị trí tâm chuông</strong>. Tăng ' + u.mi('μ') + ' → cả quả chuông trượt sang phải; giảm ' + u.mi('μ') + ' → trượt sang trái.</li>' +
              '<li><strong>' + u.mi('σ<sup>2</sup>') + ' (Phương sai) / ' + u.mi('σ') + ':</strong> Quyết định <strong>độ rộng / bè của chuông</strong>. ' + u.mi('σ') + ' nhỏ → chuông cao nhọn (tập trung sát ' + u.mi('μ') + '); ' + u.mi('σ') + ' lớn → chuông thấp bẹt (phân tán rộng).</li></ul>' +
              '<p class="small">Bạn có thể kéo thanh trượt ở <strong>Mô phỏng Phân phối chuẩn</strong> bên dưới để tận mắt thấy điều này!</p>'
      },
      {
        num: 4, tag: 'supp', source: 'Ví dụ thực tế',
        title: 'Ví dụ thực tế: Chọn kênh đầu tư & Đọc điểm thi chuẩn hóa',
        html: '<p><strong>Đầu tư tài chính:</strong> Cổ phiếu A và B cùng có lợi nhuận kỳ vọng ' + u.mi('E(X) = 12%') + '/năm, nhưng cổ phiếu A có ' + u.mi('σ = 5%') + ' còn B có ' + u.mi('σ = 20%') + '. Nhà đầu tư sợ rủi ro sẽ chọn A vì kết quả dao động quanh 12% hẹp hơn rất nhiều!</p>'
      },
      {
        num: 5, tag: 'slide', source: 'Slide 19 + Bổ trợ',
        title: 'Công thức Slide 19 & Công thức tính bổ trợ',
        html: '<div class="formula-box"><div class="formula-label"><span>Ký hiệu chính thức trên Slide 19</span><span class="badge badge-slide">Slide 19</span></div>' +
              u.md('E(X) = &mu;<sub>X</sub> &nbsp;&nbsp;|&nbsp;&nbsp; V(X) = Var(X) = &sigma;<sub>X</sub><sup>2</sup> &nbsp;&nbsp;|&nbsp;&nbsp; SD: &sigma;<sub>X</sub> &nbsp;&nbsp;|&nbsp;&nbsp; X ~ N(&mu;, &sigma;<sup>2</sup>)') +
              '</div>' +
              '<div class="formula-box supp"><div class="formula-label"><span>Công thức rời rạc, tính chất tuyến tính &amp; chuẩn hóa Z</span><span class="badge badge-supp">Bổ trợ nền tảng</span></div>' +
              u.md('E(X) = &Sigma; x<sub>i</sub> &middot; p<sub>i</sub> &nbsp;&nbsp;|&nbsp;&nbsp; Var(X) = &Sigma; (x<sub>i</sub> &minus; &mu;)<sup>2</sup> p<sub>i</sub> = E(X<sup>2</sup>) &minus; [E(X)]<sup>2</sup>') +
              u.md('E(aX + b) = aE(X) + b &nbsp;&nbsp;|&nbsp;&nbsp; Var(aX + b) = a<sup>2</sup>Var(X) &nbsp;&nbsp;|&nbsp;&nbsp; Z = ' + u.frac('X &minus; &mu;', '&sigma;') + ' ~ N(0, 1)') +
              '<p class="small" style="text-align:center;margin:6px 0 0"><strong>Quy tắc 68–95–99.7:</strong> Với ' + u.mi('X ~ N(μ, σ<sup>2</sup>)') + ', khoảng <strong>68%</strong> nằm trong ' + u.mi('μ ± 1σ') + ', <strong>95%</strong> trong ' + u.mi('μ ± 1.96σ') + ' (xấp xỉ ' + u.mi('±2σ') + '), <strong>99.7%</strong> trong ' + u.mi('μ ± 3σ') + '.</p></div>'
      },
      {
        num: 6, tag: 'supp', source: 'Tính toán từng bước',
        title: 'Ví dụ tính toán: Lợi nhuận kỳ vọng của một khoản đầu tư',
        html: '<p><strong>Đề bài:</strong> Một dự án có thể lãi <strong>20 triệu</strong> (xác suất 0.6) hoặc lỗ <strong>10 triệu</strong> (tức −10, xác suất 0.4). Tính ' + u.mi('E(X), Var(X), σ<sub>X</sub>') + '.</p>' +
              '<button class="btn btn-soft btn-sm js-toggle-hint" data-target="m8-hint" type="button">Hiện gợi ý</button>' +
              '<div id="m8-hint" class="hint-panel hidden">Đừng quên dấu âm cho khoản lỗ: x₂ = −10! Dùng công thức ngắn Var(X) = E(X²) − [E(X)]² để tính cực nhanh.</div>' +
              '<div class="worked-step"><div class="worked-step-num">1</div><div><strong>Kỳ vọng:</strong> ' + u.mi('E(X) = 20×0.6 + (−10)×0.4 = 12 − 4 = <strong>8</strong>') + ' triệu.</div></div>' +
              '<div class="worked-step"><div class="worked-step-num">2</div><div><strong>E(X²):</strong> ' + u.mi('20²×0.6 + (−10)²×0.4 = 400×0.6 + 100×0.4 = 240 + 40 = <strong>280</strong>') + '.</div></div>' +
              '<div class="worked-step"><div class="worked-step-num">3</div><div><strong>Var(X):</strong> ' + u.mi('280 − 8² = 280 − 64 = <strong>216</strong>') + ' (triệu²).</div></div>' +
              '<div class="worked-step"><div class="worked-step-num">4</div><div><strong>SD:</strong> ' + u.mi('σ<sub>X</sub> = √216 ≈ <strong>14.70</strong>') + ' triệu.</div></div>'
      },
      {
        num: 7, tag: 'supp', source: 'Phân biệt dễ nhầm',
        title: 'Phân biệt: Ký hiệu N(μ, σ²) vs N(μ, σ)',
        html: '<div class="callout callout-danger"><div class="callout-title">⚠️ Cạm bẫy kinh điển!</div>Trong Slide 19 và hầu hết giáo trình Kinh tế lượng (như Wooldridge), số thứ hai trong ' + u.mi('N(μ, σ<sup>2</sup>)') + ' là <strong>PHƯƠNG SAI (σ²)</strong>, KHÔNG phải độ lệch chuẩn ' + u.mi('σ') + '! Ví dụ: ' + u.mi('X ~ N(10, 25)') + ' có nghĩa là trung bình 10 và độ lệch chuẩn <strong>' + u.mi('σ = √25 = 5') + '</strong> (đừng nhầm σ = 25!).</div>'
      },
      {
        num: 8, tag: 'supp', source: 'Ứng dụng thi cử',
        title: 'Cách nhận diện & ứng dụng sang Slide 25 (VHLSS)',
        html: '<ul><li>Trên Slide 25, câu 3 hỏi: <em>“At 5%, test the hypothesis of normality of income, consum, rice, food”</em> — tại sao phải kiểm định xem biến có phân phối chuẩn không? Vì nhiều kiểm định thống kê (như t-test với mẫu nhỏ) giả định tổng thể có phân phối chuẩn!</li>' +
              '<li>Khi biến đổi tuyến tính ' + u.mi('Y = 2X + 5') + ': hằng số +5 chỉ dịch chuyển trung bình (' + u.mi('E') + '), <strong>không làm thay đổi phương sai</strong>; còn hệ số nhân 2 làm phương sai nhân lên <strong>' + u.mi('2<sup>2</sup> = 4') + ' lần</strong>!</li></ul>'
      }
    ],
    quizIds: ['q_m8_1', 'q_m8_2', 'q_m8_3']
  };
})();
