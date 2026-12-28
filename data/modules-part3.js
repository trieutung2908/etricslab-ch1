/* =========================================================
   Chapter 1 Lessons — Part 3: Modules 9 to 12
   Strictly distinguishes Official Slide Content vs Supplement
   ========================================================= */
(function () {
  var L = window.Etrics.curriculum.lessons;
  var u = window.Etrics.util;

  /* ---------- MODULE 9: Estimator, Estimate, Unbiasedness & Efficiency ---------- */
  L.m9 = {
    id: 'm9',
    officialNote: 'Dựa trên Slide 20 (Etrics_Chap1.pptx) gồm định nghĩa θ, θ̂, E(θ̂) = θ, tiêu chí hiệu quả (minimum variance) và hình 3 bia bắn. Ví dụ phân biệt Estimator vs Estimate và bảng so sánh cụ thể là Phần bổ trợ.',
    terms: [
      { en: 'Unknown parameter (θ)', vi: 'Tham số tổng thể chưa biết', note: 'Con số thật cần tìm của tổng thể, VD: μ, σ², β₁ (Slide 20).' },
      { en: 'Estimator', vi: 'Hàm ước lượng / Quy tắc ước lượng', note: 'Công thức dùng để tính từ mẫu (là biến ngẫu nhiên trước khi lấy mẫu).' },
      { en: 'Estimate (θ̂)', vi: 'Giá trị ước lượng', note: 'Con số cụ thể tính ra được từ 1 mẫu dữ liệu thực tế (Slide 20).' },
      { en: 'Unbiased estimator', vi: 'Ước lượng không chệch', note: 'Kỳ vọng đúng bằng tham số thật: E(θ̂) = θ (Slide 20).' },
      { en: 'Efficient estimator', vi: 'Ước lượng hiệu quả', note: 'Trong các ước lượng không chệch, cái có phương sai nhỏ nhất là hiệu quả → Best estimator (Slide 20).' }
    ],
    steps: [
      {
        num: 1, tag: 'slide', source: 'Slide 20',
        title: 'Giới thiệu: Làm sao biết công thức ước lượng nào là "tốt"?',
        html: '<p>Bạn muốn đoán thu nhập trung bình ' + u.mi('μ') + ' của cả nước từ một mẫu 100 người. Bạn có thể nghĩ ra 10 cách tính khác nhau (trung bình cộng, trung vị, lấy trung bình của người giàu nhất và nghèo nhất...). Làm sao biết <strong>cách nào xịn nhất</strong>?</p>' +
              '<p>Module 9 trang bị cho bạn 2 “thước chấm điểm” chính của Kinh tế lượng từ Slide 20: <strong>Unbiased (Không chệch)</strong> và <strong>Efficient (Hiệu quả)</strong> — cũng là lý do sau này ở Chương 2 bạn sẽ gặp định lý nổi tiếng OLS là BLUE!</p>'
      },
      {
        num: 2, tag: 'slide', source: 'Slide 20',
        title: 'Giải thích hình ảnh 3 bia bắn trên Slide 20',
        html: '<p>Hãy nhìn <strong>Tâm bia đen</strong> là tham số thật ' + u.mi('θ') + ' mà ta muốn bắn trúng; mỗi chấm đỏ là 1 lần ước lượng ' + u.mi(u.hat('θ')) + ' từ một mẫu khác nhau:</p>' +
              '<ul><li><strong>Bia 1 — Biased (Bị chệch):</strong> Các phát bắn dồn lệch sang một góc, xa tâm bia! Có thể bắn chụm rất sát nhau (phương sai nhỏ) nhưng vẫn bị lệch hệ thống → không đáng tin.</li>' +
              '<li><strong>Bia 2 — Unbiased (Không chệch nhưng kém hiệu quả):</strong> Các phát bắn phân bố xung quanh tâm — trung bình của chúng <em>trúng đúng hồng tâm</em> (' + u.mi('E(' + u.hat('θ') + ') = θ') + '), nhưng tản mác quá rộng (phương sai lớn).</li>' +
              '<li><strong>Bia 3 — Unbiased &amp; Efficient (Best estimator):</strong> Vừa trúng đúng tâm trung bình, <strong>lại vừa chụm sát nhất quanh tâm</strong> (phương sai nhỏ nhất)! Đây chính là ước lượng tốt nhất.</li></ul>'
      },
      {
        num: 3, tag: 'supp', source: 'Bổ trợ nền tảng',
        title: 'Bản chất: Vì sao phải xét "Unbiased" TRƯỚC rồi mới xét "Efficient"?',
        html: '<p>Trong tiêu chí trên Slide 20 (<em>“Among unbiased: ' + u.mi(u.hat('θ') + '*') + ' has minimum variance is efficient → Best estimator”</em>), bạn <strong>chỉ so sánh phương sai giữa các ước lượng đã KHÔNG CHỆCH</strong>.</p>' +
              '<p>Thử nghĩ mà xem: Nếu ai đó dùng công thức ngớ ngẩn “luôn đoán ' + u.mi('μ = 10') + ' triệu bất kể dữ liệu là gì” thì phương sai = 0 (nhỏ nhất thế giới!), nhưng nó chệch be bét và vô dụng. Do đó, điều kiện <strong>không chệch</strong> luôn là vòng loại bắt buộc!</p>'
      },
      {
        num: 4, tag: 'supp', source: 'Ví dụ thực tế',
        title: 'Ví dụ thực tế: So sánh 2 công thức đo trung bình lớp học',
        html: '<p>Giả sử lớp có 50 bạn, ta bốc mẫu 5 bạn ' + u.mi('(x<sub>1</sub>, x<sub>2</sub>, x<sub>3</sub>, x<sub>4</sub>, x<sub>5</sub>)') + ' để đoán điểm trung bình cả lớp ' + u.mi('μ') + ':</p>' +
              '<ul><li><strong>Cách 1:</strong> Lấy đúng điểm của bạn đầu tiên ' + u.mi(u.hat('θ') + '<sub>1</sub> = x<sub>1</sub>') + '. Trung bình qua nhiều lần bốc cũng bằng ' + u.mi('μ') + ' (<strong>không chệch!</strong>), nhưng rất hên xui nếu bốc trúng bạn thủ khoa hay đội sổ → <strong>phương sai lớn = ' + u.mi('σ<sup>2</sup>') + '</strong>.</li>' +
              '<li><strong>Cách 2:</strong> Lấy trung bình cả 5 bạn ' + u.mi(u.hat('θ') + '<sub>2</sub> = ' + u.bar('x')) + '. Vẫn <strong>không chệch</strong> (' + u.mi('E(' + u.bar('x') + ') = μ') + '), nhưng phương sai chỉ còn <strong>' + u.mi('σ<sup>2</sup> / 5') + '</strong> (nhỏ hơn 5 lần!) → <strong>Hiệu quả hơn hẳn!</strong></li></ul>'
      },
      {
        num: 5, tag: 'slide', source: 'Slide 20',
        title: 'Công thức chuẩn Slide 20',
        html: '<div class="formula-box"><div class="formula-label"><span>Hai tiêu chí của ước lượng tốt nhất</span><span class="badge badge-slide">Slide 20</span></div>' +
              u.md('<strong>Unbiased (Không chệch):</strong> &nbsp; E(' + u.hat('&theta;') + ') = &theta;') +
              u.md('<strong>Efficient (Hiệu quả):</strong> &nbsp; Với mọi ' + u.hat('&theta;') + ' không chệch khác, &nbsp; Var(' + u.hat('&theta;') + '*) &le; Var(' + u.hat('&theta;') + ')') +
              '</div>' +
              '<p class="small muted">Lưu ý: Độ chệch (Bias) được định nghĩa là ' + u.mi('Bias(' + u.hat('θ') + ') = E(' + u.hat('θ') + ') − θ') + '. Nếu ' + u.mi('Bias = 0') + ' ⇒ không chệch! <span class="mini-supp-tag">Bổ trợ</span></p>'
      },
      {
        num: 6, tag: 'supp', source: 'So sánh định lượng',
        title: 'Ví dụ tính toán: Chọn ước lượng tốt nhất giữa A, B, C',
        html: '<p><strong>Đề bài:</strong> Để ước lượng tham số thật ' + u.mi('θ = 10') + ', có 3 ước lượng: ' + u.mi('A') + ' có ' + u.mi('E=10, Var=8') + '; ' + u.mi('B') + ' có ' + u.mi('E=12, Var=1') + '; ' + u.mi('C') + ' có ' + u.mi('E=10, Var=3') + '. Chọn ước lượng tốt nhất (Best estimator)?</p>' +
              '<button class="btn btn-soft btn-sm js-toggle-hint" data-target="m9-hint" type="button">Hiện gợi ý</button>' +
              '<div id="m9-hint" class="hint-panel hidden">Đừng bị phương sai nhỏ của B (Var=1) đánh lừa! Bước 1 luôn phải loại những ước lượng có E ≠ θ.</div>' +
              '<div class="worked-step"><div class="worked-step-num">1</div><div><strong>Lọc Unbiased (E = 10):</strong> A đạt (10=10). B <strong>loại</strong> (12 ≠ 10 → bị chệch +2). C đạt (10=10).</div></div>' +
              '<div class="worked-step"><div class="worked-step-num">2</div><div><strong>So Variance trong nhóm đạt:</strong> ' + u.mi('Var(C) = 3 &lt; Var(A) = 8') + '.</div></div>' +
              '<div class="worked-step"><div class="worked-step-num">3</div><div><strong>Kết luận:</strong> <strong>C</strong> là ước lượng hiệu quả và tốt nhất (<em>Best estimator</em>)!</div></div>'
      },
      {
        num: 7, tag: 'supp', source: 'Phân biệt dễ nhầm',
        title: 'Phân biệt: Estimator (Hàm ước lượng) vs Estimate (Giá trị ước lượng)',
        html: '<div class="table-scroll"><table class="data-table"><thead><tr><th>Tiêu chí</th><th>Estimator (Công thức / Quy tắc)</th><th>Estimate (Con số cụ thể)</th></tr></thead><tbody>' +
              '<tr><td>Bản chất</td><td><strong>Biến ngẫu nhiên</strong> (trước khi có mẫu cụ thể).</td><td><strong>Một con số cố định</strong> (sau khi thay dữ liệu mẫu vào).</td></tr>' +
              '<tr><td>Ví dụ</td><td>Công thức ' + u.mi(u.bar('x') + ' = (Σx<sub>i</sub>) / n') + '</td><td>Kết quả tính ra ' + u.mi(u.bar('x') + ' = 7.45') + ' điểm.</td></tr>' +
              '<tr><td>Có xét Unbiased/Efficient không?</td><td><strong>CÓ</strong> — ta chỉ nói “estimator này không chệch”.</td><td><strong>KHÔNG</strong> — một con số cụ thể không có “kỳ vọng” hay “phương sai”.</td></tr>' +
              '</tbody></table></div>'
      },
      {
        num: 8, tag: 'supp', source: 'Ứng dụng thi cử',
        title: 'Cách nhận diện & trả lời câu hỏi Module 9',
        html: '<ul><li>“Unbiased” KHÔNG có nghĩa là lần nào ước lượng cũng trúng khít tham số thật! Nó chỉ có nghĩa là <strong>tính trung bình trên rất nhiều mẫu lặp lại thì đúng bằng tham số thật</strong>.</li>' +
              '<li>Đề cho bảng gồm ' + u.mi('E') + ' và ' + u.mi('Var') + ' → luôn làm đúng 2 bước: (1) Lọc ' + u.mi('E = θ') + ', (2) Chọn ' + u.mi('Var') + ' nhỏ nhất.</li></ul>'
      }
    ],
    quizIds: ['q_m9_1', 'q_m9_2', 'q_m9_3']
  };

  /* ---------- MODULE 10: Confidence Interval ---------- */
  L.m10 = {
    id: 'm10',
    officialNote: 'Dựa trên Slide 21 (công thức CI: x̄ ± t_{(n-1), α/2}·se(x̄) = x̄ ± t_{(n-1), α/2}·s/√n, mức tin cậy (1−α) phổ biến 95%) và phần CI một phía trên Slide 24. Bảng tra t ngắn và cảnh báo hiểu sai câu diễn giải 95% là Phần bổ trợ.',
    terms: [
      { en: 'Confidence Interval (CI)', vi: 'Khoảng tin cậy', note: 'Khoảng giá trị ước lượng nhằm bao phủ tham số tổng thể μ (Slide 21).' },
      { en: 'Confidence level (1 − α)', vi: 'Độ tin cậy', note: 'Thường chọn 95% (tức α = 5% = 0.05) (Slide 21).' },
      { en: 'Critical value t_{(n−1), α/2}', vi: 'Giá trị tới hạn Student t', note: 'Tra bảng phân phối t với bậc tự do df = n − 1 và hai đuôi α/2 (Slide 21).' },
      { en: 'Margin of error', vi: 'Biên sai số (Phần bổ trợ)', note: 'Phần cộng/trừ: t_{(n−1), α/2} · (s / √n).' }
    ],
    steps: [
      {
        num: 1, tag: 'slide', source: 'Slide 21',
        title: 'Giới thiệu: Tại sao chỉ báo một con số x̄ thôi là chưa đủ?',
        html: '<p>Giả sử bạn nói với sếp: <em>“Doanh thu trung bình khách hàng là 500.000đ”</em> (ước lượng điểm). Sếp sẽ hỏi ngay: <em>“Đáng tin đến đâu? Nhỡ thực tế chỉ 350.000đ hay lên tới 650.000đ thì sao?”</em></p>' +
              '<p><strong>Khoảng tin cậy (Confidence Interval)</strong> giống như việc tung <strong>chiếc lưới</strong> thay vì ném 1 mũi lao: ta nói <em>“Với độ tin cậy 95%, doanh thu trung bình thật của tổng thể nằm trong khoảng [460k, 540k]”</em> — hữu ích và trung thực hơn nhiều!</p>'
      },
      {
        num: 2, tag: 'supp', source: 'Bổ trợ nền tảng',
        title: 'Giải thích công thức bằng trực giác: Tâm ± Biên sai số',
        html: '<p>Mọi khoảng tin cậy đối xứng đều có cấu trúc cực kỳ thân thiện:</p>' +
              '<p style="text-align:center;font-weight:700">Cận dưới &amp; Cận trên = Ước lượng tâm (' + u.mi(u.bar('x')) + ') ± Độ tự tin (' + u.mi('t') + ') × Sai số chuẩn (' + u.mi('s / √n') + ')</p>' +
              '<ul><li>Muốn chắc chắn hơn (tăng độ tin cậy từ 95% lên 99%) → phải <strong>quăng lưới rộng hơn</strong> (' + u.mi('t') + ' lớn hơn).</li>' +
              '<li>Có thêm nhiều dữ liệu (tăng ' + u.mi('n') + ') → <strong>lưới gọn và sắc hơn</strong> (' + u.mi('s/√n') + ' nhỏ đi).</li></ul>'
      },
      {
        num: 3, tag: 'supp', source: 'Bổ trợ nền tảng',
        title: 'Bản chất: Ý nghĩa thật của “độ tin cậy 95%” (Rất dễ hiểu sai!)',
        html: '<div class="callout callout-info"><div class="callout-title">Diễn giải đúng vs Diễn giải sai</div>' +
              '<ul style="margin-bottom:0"><li><strong>✅ Hiểu đúng:</strong> Nếu ta lặp lại việc lấy mẫu và tính khoảng tin cậy 100 lần theo đúng công thức này, khoảng <strong>95 khoảng trong số đó sẽ chứa được giá trị ' + u.mi('μ') + ' thật</strong>.</li>' +
              '<li><strong>❌ Hiểu sai:</strong> “95% người dân có thu nhập nằm trong khoảng [a, b]” (sai! Khoảng này ước lượng <em>trung bình μ</em>, không phải từng cá nhân).</li></ul></div>'
      },
      {
        num: 4, tag: 'supp', source: 'Ví dụ thực tế',
        title: 'Ví dụ thực tế: Khảo sát lương sinh viên mới ra trường',
        html: '<p>Khảo sát ' + u.mi('n = 25') + ' sinh viên vừa tốt nghiệp, lương trung bình ' + u.mi(u.bar('x') + ' = 11.5') + ' triệu/tháng, độ lệch chuẩn mẫu ' + u.mi('s = 2.5') + ' triệu. Với ' + u.mi('df = 24') + ', tra bảng ' + u.mi('t<sub>24, 0.025</sub> = 2.064') + ' → khoảng tin cậy 95% là <strong>[10.47 ; 12.53] triệu/tháng</strong> (bạn xem bước tính ở mục 6 và tự thử đổi số ở máy tính CI bên dưới!).</p>'
      },
      {
        num: 5, tag: 'slide', source: 'Slide 21 + Bảng t bổ trợ',
        title: 'Công thức chuẩn Slide 21 & Giải thích ký hiệu',
        html: '<div class="formula-box"><div class="formula-label"><span>Khoảng tin cậy cho trung bình tổng thể μ (tổng thể chuẩn hoặc mẫu lớn)</span><span class="badge badge-slide">Slide 21</span></div>' +
              u.md(u.bar('x') + ' &plusmn; t<sub>(n&minus;1), &alpha;/2</sub> &middot; Se(' + u.bar('x') + ') &nbsp; = &nbsp; ' + u.bar('x') + ' &plusmn; t<sub>(n&minus;1), &alpha;/2</sub> &middot; ' + u.frac('s', u.sqrt('n'))) +
              '</div>' +
              '<div class="table-scroll"><table class="symbol-table"><thead><tr><th>Ký hiệu</th><th>Ý nghĩa</th><th>Ví dụ (95%, n = 25)</th></tr></thead><tbody>' +
              '<tr><td>' + u.mi('1 − α') + '</td><td>Độ tin cậy ⇒ ' + u.mi('α') + ' chia đều 2 đuôi thành ' + u.mi('α/2') + '.</td><td>' + u.mi('1−α = 0.95 ⇒ α = 0.05 ⇒ α/2 = 0.025') + '</td></tr>' +
              '<tr><td>' + u.mi('n − 1') + '</td><td>Bậc tự do (df).</td><td>' + u.mi('25 − 1 = 24') + '</td></tr>' +
              '<tr><td>' + u.mi('t<sub>(n−1), α/2</sub>') + '</td><td>Giá trị tới hạn từ bảng phân phối Student t.</td><td>' + u.mi('2.064') + ' (mẫu lớn n→∞: <strong>1.96</strong>)</td></tr>' +
              '<tr><td>' + u.mi('s / √n') + '</td><td>Sai số chuẩn của trung bình mẫu.</td><td>' + u.mi('2.5 / √25 = 0.5') + '</td></tr>' +
              '</tbody></table></div>' +
              '<div class="callout callout-supp"><div class="callout-title">📘 Bảng giá trị t tới hạn hay gặp khi thi (95%, α/2 = 0.025)</div>' +
              '<div class="small mono">df=4: 2.776 | df=9: 2.262 | df=15: 2.131 | df=20: 2.086 | df=24: 2.064 | df=29: 2.045 | df=30: 2.042 | df=∞ (z): <strong>1.960</strong></div></div>'
      },
      {
        num: 6, tag: 'supp', source: 'Tính toán từng bước',
        title: 'Ví dụ tính toán từng bước (Slide 21 áp dụng vào số liệu)',
        html: '<p><strong>Đề bài:</strong> ' + u.mi('n = 25, ' + u.bar('x') + ' = 11.5, s = 2.5') + ', mức tin cậy 95% (' + u.mi('t<sub>24, 0.025</sub> = 2.064') + '). Tìm khoảng tin cậy 95% cho ' + u.mi('μ') + '.</p>' +
              '<button class="btn btn-soft btn-sm js-toggle-hint" data-target="m10-hint" type="button">Hiện gợi ý</button>' +
              '<div id="m10-hint" class="hint-panel hidden">Tính SE = s/√n trước → nhân với t để ra biên sai số (Margin of Error) → lấy x̄ trừ biên và cộng biên.</div>' +
              '<div class="worked-step"><div class="worked-step-num">1</div><div><strong>Tính SE:</strong> ' + u.mi('Se(' + u.bar('x') + ') = 2.5 / √25 = 2.5 / 5 = <strong>0.5</strong>') + '.</div></div>' +
              '<div class="worked-step"><div class="worked-step-num">2</div><div><strong>Tính biên sai số:</strong> ' + u.mi('2.064 × 0.5 = <strong>1.032</strong>') + '.</div></div>' +
              '<div class="worked-step"><div class="worked-step-num">3</div><div><strong>Cận dưới &amp; Cận trên:</strong> ' + u.mi('11.5 − 1.032 = <strong>10.468</strong>') + ' và ' + u.mi('11.5 + 1.032 = <strong>12.532</strong>') + '.</div></div>' +
              '<div class="worked-step"><div class="worked-step-num">4</div><div><strong>Kết luận:</strong> Với độ tin cậy 95%, lương trung bình tổng thể ' + u.mi('μ ∈ [10.468 ; 12.532]') + ' triệu đồng/tháng.</div></div>'
      },
      {
        num: 7, tag: 'supp', source: 'Phân biệt dễ nhầm',
        title: 'Phân biệt: Khoảng tin cậy 2 phía vs 1 phía (như trên Slide 24!)',
        html: '<ul><li><strong>2 phía (Slide 21):</strong> Có cả cận dưới và cận trên ' + u.mi('[L, U]') + ', dùng ' + u.mi('α/2') + '.</li>' +
              '<li><strong>1 phía (Output R ở Slide 24):</strong> Trong lệnh <code>t.test(x, mu = 12, alternative = "less")</code>, R in ra: <code>95 percent confidence interval: -Inf  16.13417</code> — tức là ta chỉ quan tâm cận trên (95% tin rằng ' + u.mi('μ ≤ 16.13417') + ').</li></ul>'
      },
      {
        num: 8, tag: 'supp', source: 'Ứng dụng thi cử',
        title: 'Cách làm nhanh câu hỏi trắc nghiệm độ rộng khoảng tin cậy',
        html: '<ul><li>Tăng độ tin cậy (90% → 95% → 99%) ⇒ khoảng tin cậy <strong>RỘNG ra</strong> (kém sắc nét hơn).</li>' +
              '<li>Tăng cỡ mẫu ' + u.mi('n') + ' ⇒ khoảng tin cậy <strong>HẸP lại</strong> (chính xác hơn).</li>' +
              '<li>Nếu ' + u.mi('μ<sub>0</sub> = 12') + ' nằm <strong>NGOÀI</strong> khoảng tin cậy 95% ⇒ bác bỏ ' + u.mi('H<sub>0</sub>: μ = 12') + ' ở mức ý nghĩa 5% (kiểm định 2 phía)!</li></ul>'
      }
    ],
    quizIds: ['q_m10_1', 'q_m10_2', 'q_m10_3']
  };

  /* ---------- MODULE 11: Hypothesis Testing, Critical Value & P-value ---------- */
  L.m11 = {
    id: 'm11',
    officialNote: 'Dựa trực tiếp trên Slide 22 (khung kiểm định H₀/H₁, mức ý nghĩa α = 5%, Reject region), Slide 23 (quy tắc P-value và trọn bộ Example 1.1 a/b/c) và Slide 24 (output R One Sample t-test). Công thức thống kê t và bảng Sai lầm loại I/II là Phần bổ trợ.',
    terms: [
      { en: 'Significance level (α)', vi: 'Mức ý nghĩa', note: 'Xác suất chấp nhận bác bỏ nhầm H₀ đúng; phổ biến nhất α = 5% (Slide 22).' },
      { en: 'Null hypothesis (H₀)', vi: 'Giả thuyết không', note: 'Giả thuyết mặc định mang dấu bằng: H₀: μ = μ₀ (Slide 22).' },
      { en: 'Alternative hypothesis (H₁)', vi: 'Đối thuyết', note: 'Điều muốn kiểm chứng: μ ≠ μ₀, μ > μ₀ hoặc μ < μ₀ (Slide 22).' },
      { en: 'Critical value / Reject region', vi: 'Giá trị tới hạn / Miền bác bỏ', note: 'Vùng giá trị khiến thống kê kiểm định bác bỏ H₀ (Slide 22).' },
      { en: 'P-value', vi: 'Giá trị p', note: 'Quy tắc vàng Slide 23: P-value < α ⇒ Reject H₀; P-value ≥ α ⇒ Not reject H₀.' }
    ],
    steps: [
      {
        num: 1, tag: 'slide', source: 'Slide 22–24',
        title: 'Giới thiệu: Trọng tâm SỐ 1 của cả môn Kinh tế lượng!',
        html: '<p>Từ Chương 1 đến tận Chương 7, bạn sẽ làm việc này <strong>hàng trăm lần</strong>: <em>Kiểm định giả thuyết!</em> Hiểu thật sâu Module 11 hôm nay giúp bạn lấy chắc <strong>1,5 – 2,5 điểm</strong> trong bài kiểm tra và thi cuối kỳ, đồng thời đọc vanh vách mọi bảng kết quả R / Eviews / Stata.</p>'
      },
      {
        num: 2, tag: 'supp', source: 'Bổ trợ nền tảng',
        title: 'Giải thích trực giác: Tòa án xét xử “Vô tội cho đến khi bị chứng minh có tội”',
        html: '<p>Hãy coi kiểm định giả thuyết giống hệt một <strong>phiên tòa</strong>:</p>' +
              '<ul><li><strong>' + u.mi('H<sub>0</sub>') + ' (Giả thuyết không):</strong> Bị cáo <em>vô tội</em> (mọi thứ giữ nguyên như tuyên bố ban đầu).</li>' +
              '<li><strong>' + u.mi('H<sub>1</sub>') + ' (Đối thuyết):</strong> Bị cáo <em>có tội</em> (điều nhà nghiên cứu muốn tìm bằng chứng ủng hộ).</li>' +
              '<li><strong>Dữ liệu mẫu:</strong> Bằng chứng thu thập được.</li>' +
              '<li><strong>P-value:</strong> Mức độ “bất ngờ” nếu bị cáo thật sự vô tội. <strong>P-value càng NHỎ</strong> → bằng chứng càng khó giải thích nếu ' + u.mi('H<sub>0</sub>') + ' đúng → <strong>bác bỏ ' + u.mi('H<sub>0</sub>') + '!</strong></li></ul>'
      },
      {
        num: 3, tag: 'slide', source: 'Slide 22–23',
        title: 'Bản chất: Hai cách ra quyết định (Miền bác bỏ vs P-value) luôn trùng nhau!',
        html: '<div class="grid grid-2">' +
              '<div class="card card-compact"><h3>Cách 1: Miền bác bỏ (Slide 22)</h3><ul class="small"><li>Tính <strong>Statistical value</strong> (giá trị thống kê ' + u.mi('t') + ').</li><li>So với <strong>Critical value</strong> để xác định <strong>Reject region</strong>.</li><li>Nếu <strong>∈ Reject region</strong> ⇒ <strong>Reject ' + u.mi('H<sub>0</sub>') + '</strong>.</li><li>Nếu <strong>∉ Reject region</strong> ⇒ <strong>Not reject ' + u.mi('H<sub>0</sub>') + '</strong>.</li></ul></div>' +
              '<div class="card card-compact"><h3>Cách 2: P-value (Slide 23 — cực nhanh!)</h3><ul class="small"><li>Nhìn con số <strong>P-value</strong> do phần mềm in ra.</li><li>Nếu <strong>P-value &lt; α</strong> ⇒ <strong>Reject ' + u.mi('H<sub>0</sub>') + '</strong>.</li><li>Nếu <strong>P-value ≥ α</strong> ⇒ <strong>Not reject ' + u.mi('H<sub>0</sub>') + '</strong>.</li><li><em>Mẹo nhớ: “P bé thì Bác (bỏ H₀), P lớn thì tha!”</em></li></ul></div>' +
              '</div>'
      },
      {
        num: 4, tag: 'slide', source: 'Slide 23',
        title: 'Giải trọn bộ Example 1.1 trên Slide 23 (mức ý nghĩa α = 5% = 0.05)',
        html: '<div class="worked-step"><div class="worked-step-num">a</div><div><strong>Đề (Slide 23):</strong> Kiểm định thu nhập trung bình <strong>lớn hơn $450</strong>, P-value = <strong>0.02</strong>.<br/>• Cặp giả thuyết: ' + u.mi('H<sub>0</sub>: μ = 450') + ' vs ' + u.mi('H<sub>1</sub>: μ &gt; 450') + '.<br/>• Vì ' + u.mi('P = 0.02 &lt; α = 0.05') + ' ⇒ <strong>Bác bỏ ' + u.mi('H<sub>0</sub>') + '</strong>.<br/>• Kết luận kinh tế: <em>Ở mức ý nghĩa 5%, có đủ bằng chứng cho thấy thu nhập trung bình lớn hơn $450.</em></div></div>' +
              '<div class="worked-step"><div class="worked-step-num">b</div><div><strong>Đề (Slide 23):</strong> Kiểm định giá trung bình <strong>bằng 120</strong>, P-value = <strong>0.03</strong>.<br/>• Cặp giả thuyết: ' + u.mi('H<sub>0</sub>: μ = 120') + ' vs ' + u.mi('H<sub>1</sub>: μ ≠ 120') + '.<br/>• Vì ' + u.mi('P = 0.03 &lt; α = 0.05') + ' ⇒ <strong>Bác bỏ ' + u.mi('H<sub>0</sub>') + '</strong>.<br/>• Kết luận kinh tế: <em>Ở mức ý nghĩa 5%, có đủ bằng chứng cho thấy giá trung bình khác 120.</em></div></div>' +
              '<div class="worked-step"><div class="worked-step-num">c</div><div><strong>Đề (Slide 23):</strong> Kiểm định chi tiêu trung bình của nam <strong>thấp hơn</strong> nữ, P-value = <strong>0.13</strong>.<br/>• Cặp giả thuyết: ' + u.mi('H<sub>0</sub>: μ<sub>nam</sub> = μ<sub>nữ</sub>') + ' vs ' + u.mi('H<sub>1</sub>: μ<sub>nam</sub> &lt; μ<sub>nữ</sub>') + '.<br/>• Vì ' + u.mi('P = 0.13 ≥ α = 0.05') + ' ⇒ <strong>Chưa bác bỏ ' + u.mi('H<sub>0</sub>') + '</strong>.<br/>• Kết luận kinh tế: <em>Ở mức ý nghĩa 5%, CHƯA có đủ bằng chứng cho thấy chi tiêu trung bình của nam thấp hơn nữ.</em></div></div>'
      },
      {
        num: 5, tag: 'slide', source: 'Slide 22–23 + Bổ trợ',
        title: 'Công thức kiểm định & Quy tắc ra quyết định',
        html: '<div class="formula-box"><div class="formula-label"><span>Khung chuẩn trên Slide 22–23</span><span class="badge badge-slide">Slide 22–23</span></div>' +
              u.md('H<sub>0</sub>: &mu; = &mu;<sub>0</sub> &nbsp;&nbsp; vs &nbsp;&nbsp; H<sub>1</sub>: &mu; &ne; &mu;<sub>0</sub> &nbsp; (hoặc &gt; &mu;<sub>0</sub>, &lt; &mu;<sub>0</sub>)') +
              u.md('P-value &lt; &alpha; &rArr; Reject H<sub>0</sub> &nbsp;&nbsp;|&nbsp;&nbsp; P-value &ge; &alpha; &rArr; Not reject H<sub>0</sub>') +
              '</div>' +
              '<div class="formula-box supp"><div class="formula-label"><span>Thống kê kiểm định t (Bổ trợ nền tảng)</span><span class="badge badge-supp">Bổ trợ nền tảng</span></div>' +
              u.md('t<sub>qs</sub> = ' + u.frac(u.bar('x') + ' &minus; &mu;<sub>0</sub>', 's / ' + u.sqrt('n')) + ' &nbsp;&nbsp; (bậc tự do df = n &minus; 1)') +
              '<p class="small" style="margin:6px 0 0"><strong>Miền bác bỏ (t-test):</strong> Kiểm định 2 phía (' + u.mi('≠') + '): ' + u.mi('|t<sub>qs</sub>| &gt; t<sub>n−1, α/2</sub>') + ' · Đuôi phải (' + u.mi('&gt;') + '): ' + u.mi('t<sub>qs</sub> &gt; t<sub>n−1, α</sub>') + ' · Đuôi trái (' + u.mi('&lt;') + '): ' + u.mi('t<sub>qs</sub> &lt; −t<sub>n−1, α</sub>') + '.</p></div>'
      },
      {
        num: 6, tag: 'slide', source: 'Slide 24',
        title: 'Ví dụ đọc kết quả R trên Slide 24 (từng dòng một!)',
        html: '<div class="r-block">&gt; t.test(x, mu = 12, alternative = "less")\n        One Sample t-test\ndata:  x\nt = -0.41523, df = 4, p-value = 0.3496\nalternative hypothesis: true mean is less than 12\n95 percent confidence interval:\n -Inf 16.13417</div>' +
              '<button class="btn btn-soft btn-sm js-toggle-hint" data-target="m11-hint" type="button">Hiện gợi ý đọc kết quả</button>' +
              '<div id="m11-hint" class="hint-panel hidden">Đọc 3 thông tin then chốt: (1) alternative hypothesis là dấu &lt;, &gt; hay ≠? (2) df = n − 1 bằng bao nhiêu? (3) p-value lớn hơn hay nhỏ hơn α = 0.05?</div>' +
              '<div class="worked-step"><div class="worked-step-num">1</div><div><strong>Cặp giả thuyết:</strong> ' + u.mi('H<sub>0</sub>: μ = 12') + ' vs ' + u.mi('H<sub>1</sub>: μ &lt; 12') + ' (vì <code>alternative = "less"</code>).</div></div>' +
              '<div class="worked-step"><div class="worked-step-num">2</div><div><strong>Cỡ mẫu:</strong> ' + u.mi('df = n − 1 = 4 ⇒ n = 5') + ' quan sát!</div></div>' +
              '<div class="worked-step"><div class="worked-step-num">3</div><div><strong>Quyết định tại α = 5%:</strong> ' + u.mi('p-value = 0.3496 ≥ 0.05') + ' (và ' + u.mi('t = −0.41523') + ' rất gần 0) ⇒ <strong>Không bác bỏ ' + u.mi('H<sub>0</sub>') + '</strong>.</div></div>' +
              '<div class="worked-step"><div class="worked-step-num">4</div><div><strong>Kết luận:</strong> Ở mức ý nghĩa 5%, chưa đủ bằng chứng để nói trung bình thật nhỏ hơn 12. (Khớp với khoảng tin cậy 95% một phía <code>(-Inf, 16.13417]</code> vẫn chứa số 12!)</div></div>'
      },
      {
        num: 7, tag: 'supp', source: 'Phân biệt dễ nhầm',
        title: 'Phân biệt: “Chưa bác bỏ H₀” vs “Chấp nhận H₀ đúng” & Sai lầm loại I/II',
        html: '<ul><li><strong>Không bao giờ viết “Chấp nhận H₀ đúng 100%”</strong> — như tòa án tuyên “không đủ bằng chứng kết tội” khác với khẳng định tuyệt đối vô tội. Hãy viết chuẩn theo Slide 22–23: <strong>“Không/Chưa bác bỏ H₀”</strong>.</li>' +
              '<li><strong>Sai lầm loại I (Type I error):</strong> Bác bỏ ' + u.mi('H<sub>0</sub>') + ' khi ' + u.mi('H<sub>0</sub>') + ' thực ra <strong>đúng</strong> (xác suất tối đa chính là <strong>α</strong>!).</li>' +
              '<li><strong>Sai lầm loại II (Type II error):</strong> Không bác bỏ ' + u.mi('H<sub>0</sub>') + ' khi ' + u.mi('H<sub>0</sub>') + ' thực ra <strong>sai</strong> (xác suất ký hiệu ' + u.mi('β') + ').</li></ul>'
      },
      {
        num: 8, tag: 'supp', source: 'Ứng dụng thi cử',
        title: 'Checklist 5 bước làm bài tự luận kiểm định (ăn trọn điểm!)',
        html: '<ol><li>Nêu rõ giả thuyết ' + u.mi('H<sub>0</sub>') + ' và đối thuyết ' + u.mi('H<sub>1</sub>') + ' (dùng đúng ký hiệu tham số ' + u.mi('μ') + ', không dùng ' + u.mi(u.bar('x')) + '!).</li>' +
              '<li>Ghi rõ mức ý nghĩa ' + u.mi('α') + ' (thường 5%).</li>' +
              '<li>Tính giá trị thống kê ' + u.mi('t<sub>qs</sub>') + ' (hoặc trích dẫn ' + u.mi('p-value') + ' từ output phần mềm).</li>' +
              '<li>So sánh với giá trị tới hạn / ' + u.mi('α') + ' và kết luận thống kê (<em>Reject</em> hay <em>Not reject ' + u.mi('H<sub>0</sub>') + '</em>).</li>' +
              '<li><strong>Viết câu kết luận kinh tế bằng lời</strong> gắn đúng ngữ cảnh đề bài (thu nhập, giá cả, chi tiêu...).</li></ol>'
      }
    ],
    quizIds: ['q_m11_1', 'q_m11_2', 'q_m11_3']
  };

  /* ---------- MODULE 12: Review & Exam Prep Chapter 1 ---------- */
  L.m12 = {
    id: 'm12',
    officialNote: 'Tổng hợp toàn bộ 29 slide Etrics_Chap1.pptx, bao gồm bài tập VHLSS (Slide 25), bài tập sách Wooldridge và yêu cầu Assignment (Slide 26), dữ liệu Firm.2019.HN (Slide 27), Nguồn dữ liệu (Slide 28) và Ví dụ bài báo (Slide 29).',
    terms: [
      { en: 'VHLSS', vi: 'Điều tra mức sống hộ gia đình VN', note: 'Bộ dữ liệu thực hành ở Slide 25 gồm income, rice, nonrice, food, consum, consph, incph.' },
      { en: 'Firm.2019.HN', vi: 'Khảo sát 100 DN sản xuất Hà Nội 2019', note: 'Bộ dữ liệu ví dụ ở Slide 27: Type, Labor, Asset, Revenue, Profit.' },
      { en: 'Normality test', vi: 'Kiểm định phân phối chuẩn', note: 'Slide 25: kiểm định ở mức 5% cho income, consum, rice, food.' }
    ],
    steps: [
      {
        num: 1, tag: 'slide', source: 'Slide 6–29',
        title: 'Giới thiệu: Mục tiêu tổng ôn Chương 1 (Hướng tới 7–8+ điểm)',
        html: '<p>Chúc mừng bạn đã đi tới Module cuối cùng của Chương 1! Ở đây không thêm lý thuyết rối rắm, mà tập trung vào <strong>3 mục tiêu</strong>:</p>' +
              '<ul><li>Nhìn trọn bản đồ liên kết giữa 11 module đã học.</li><li>Hiểu rõ yêu cầu bài tập thực hành <code>VHLSS</code>, sách Wooldridge và Assignment (Slide 25–26).</li><li>Tổng hợp <strong>bảng tóm tắt công thức + lỗi sai kinh điển</strong> để sẵn sàng bước vào phòng <strong>Thi thử</strong>!</li></ul>'
      },
      {
        num: 2, tag: 'supp', source: 'Sơ đồ liên kết',
        title: 'Bản đồ kiến thức Chương 1 (1 câu chuyện xuyên suốt)',
        html: '<div class="callout callout-info"><div class="callout-title">Mạch logic từ Module 1 → Module 11</div>' +
              '<strong>Kinh tế lượng là gì?</strong> (M1) → <strong>Làm nghiên cứu theo 6 bước nào?</strong> (M2) → <strong>Dùng loại dữ liệu nào?</strong> (M3) → <strong>Phân biệt Tổng thể &amp; Mẫu</strong> (M4) → <strong>Mô tả 1 biến &amp; 2 biến</strong> (M5–M6) → <strong>Mô hình hóa bất định bằng xác suất &amp; Phân phối chuẩn</strong> (M7–M8) → <strong>Ước lượng điểm tốt nhất</strong> (M9) → <strong>Ước lượng khoảng tin cậy</strong> (M10) → <strong>Kiểm định giả thuyết bằng Critical value &amp; P-value</strong> (M11)!</div>'
      },
      {
        num: 3, tag: 'slide', source: 'Slide 25',
        title: 'Giải mã bài tập dữ liệu VHLSS (Slide 25)',
        html: '<p>Trên <strong>Slide 25</strong>, giảng viên đặt 4 câu hỏi thực hành với bộ dữ liệu VHLSS (bạn phải biết mỗi câu tương ứng với công cụ gì ở Module 5, 6, 8, 11!):</p>' +
              '<div class="table-scroll"><table class="data-table"><thead><tr><th>Câu hỏi trên Slide 25</th><th>Khái niệm tương ứng</th><th>Module ôn lại</th></tr></thead><tbody>' +
              '<tr><td>Average of <em>income, rice, nonrice</em>?</td><td>Trung bình mẫu ' + u.mi(u.bar('x')) + ' (Mean)</td><td>Module 5</td></tr>' +
              '<tr><td>Variance of <em>food, consum</em>?</td><td>Phương sai mẫu ' + u.mi('s<sup>2</sup>') + ' (Variance)</td><td>Module 5</td></tr>' +
              '<tr><td>At 5%, test hypothesis of normality of <em>income, consum, rice, food</em></td><td>Kiểm định giả thuyết với ' + u.mi('α = 5%') + ' (nếu P-value &lt; 0.05 → bác bỏ H₀ “có phân phối chuẩn”)</td><td>Module 8 &amp; 11</td></tr>' +
              '<tr><td>Correlation of <em>consum &amp; income</em>; <em>consph &amp; incph</em></td><td>Hệ số tương quan mẫu ' + u.mi('r') + ' (đo mối liên hệ tuyến tính giữa 2 biến định lượng)</td><td>Module 6</td></tr>' +
              '</tbody></table></div>'
      },
      {
        num: 4, tag: 'slide', source: 'Slide 26',
        title: 'Danh mục bài tập sách & Yêu cầu Assignment (Slide 26)',
        html: '<div class="grid grid-2">' +
              '<div class="card card-compact"><h3>Bài tập giáo trình Wooldridge [1]</h3><ul class="small"><li><strong>Trang 15:</strong> Bài 1, 2, 3, 4 (lý thuyết, dữ liệu, nhân quả).</li><li><strong>Trang 16 (Computer practice):</strong> C1, C2, C4, C5 (thực hành đọc dữ liệu trên máy tính bằng Excel/Eviews/R).</li></ul></div>' +
              '<div class="card card-compact"><h3>Checklist Bài tập lớn (Assignment)</h3><ul class="small"><li><strong>Question of interest:</strong> Câu hỏi nghiên cứu rõ ràng, có ý nghĩa kinh tế.</li><li><strong>Model — variables:</strong> Xác định biến phụ thuộc, biến giải thích và cơ sở lý thuyết.</li><li><strong>Data:</strong> Nêu rõ Cross-sectional / Time series / Pooled cross-sectional và nguồn dữ liệu (xem lại Slide 28 ở Module 3).</li></ul></div>' +
              '</div>'
      },
      {
        num: 5, tag: 'slide', source: 'Slide 11, 17, 19–23',
        title: 'Cheat Sheet Công thức Chương 1 (In ra để ôn!)',
        html: '<div class="formula-box"><div class="formula-label"><span>Tất cả công thức cốt lõi Chương 1</span><span class="badge badge-slide">Tổng hợp Slide 11–23</span></div>' +
              u.md('C = &beta;<sub>0</sub> + &beta;<sub>1</sub>Y<sup>d</sup> + u &nbsp;&nbsp;|&nbsp;&nbsp; ' + u.bar('x') + ' &plusmn; t<sub>(n&minus;1), &alpha;/2</sub> ' + u.frac('s', u.sqrt('n')) + ' &nbsp;&nbsp;|&nbsp;&nbsp; E(' + u.hat('&theta;') + ') = &theta;') +
              u.md('s<sup>2</sup> = ' + u.frac('&Sigma;(x<sub>i</sub> &minus; ' + u.bar('x') + ')<sup>2</sup>', 'n &minus; 1') + ' &nbsp;&nbsp;|&nbsp;&nbsp; r = ' + u.frac('Cov(X,Y)', 's<sub>x</sub> s<sub>y</sub>') + ' &nbsp;&nbsp;|&nbsp;&nbsp; t<sub>qs</sub> = ' + u.frac(u.bar('x') + ' &minus; &mu;<sub>0</sub>', 's / ' + u.sqrt('n'))) +
              '<p class="small" style="text-align:center;margin:8px 0 0"><strong>P-value &lt; α ⇒ Reject H₀ &nbsp;&nbsp;·&nbsp;&nbsp; P-value ≥ α ⇒ Not reject H₀</strong> &nbsp;(H₀ luôn mang dấu = cho tham số tổng thể μ!)</p></div>'
      },
      {
        num: 6, tag: 'supp', source: 'Top lỗi sai',
        title: '7 lỗi sai “mất điểm oan” nhiều nhất ở Chương 1',
        html: '<ol><li>Nhầm <strong>Pooled cross-sectional</strong> với <strong>Panel data</strong> (quên kiểm tra xem có <em>cùng đối tượng</em> hay không).</li>' +
              '<li>Đánh đồng <strong>Correlation</strong> với <strong>Causation</strong> (nhân quả).</li>' +
              '<li>Quên chia <strong>' + u.mi('n − 1') + '</strong> ở phương sai mẫu hoặc quên lấy căn ở <strong>' + u.mi('s / √n') + '</strong>.</li>' +
              '<li>Đọc sai <strong>' + u.mi('X ~ N(10, 16)') + '</strong> thành độ lệch chuẩn = 16 (đúng phải là ' + u.mi('σ = √16 = 4') + ').</li>' +
              '<li>Chọn ước lượng có Var nhỏ nhất nhưng lại <strong>bị chệch</strong> (quên lọc ' + u.mi('E = θ') + ' trước!).</li>' +
              '<li>Viết giả thuyết ' + u.mi('H<sub>0</sub>: ' + u.bar('x') + ' = 100') + ' thay vì ' + u.mi('H<sub>0</sub>: μ = 100') + '.</li>' +
              '<li>Nhầm <strong>P-value = 0.13</strong> là “bác bỏ” (so sai 0.13 với 0.05!) hoặc viết “chấp nhận H₀ đúng”.</li></ol>'
      },
      {
        num: 7, tag: 'supp', source: 'Tự đánh giá',
        title: 'Phân biệt nhanh: Các cặp thuật ngữ dễ nhầm xuyên suốt Chương 1',
        html: '<div class="table-scroll"><table class="data-table"><thead><tr><th>Cặp khái niệm</th><th>Gợi ý phân biệt 5 giây</th></tr></thead><tbody>' +
              '<tr><td>Economic vs Econometric model</td><td>Kinh tế lượng luôn có thêm <strong>sai số u</strong>.</td></tr>' +
              '<tr><td>Population vs Sample</td><td>Tổng thể = Hy Lạp (μ, σ, ρ); Mẫu = Latin (x̄, s, r).</td></tr>' +
              '<tr><td>SD (s) vs SE (se(x̄))</td><td>SD đo độ tản cá nhân; SE = s/√n đo độ dao động của x̄.</td></tr>' +
              '<tr><td>Estimator vs Estimate</td><td>Estimator = công thức; Estimate = con số cụ thể.</td></tr>' +
              '<tr><td>P-value vs α</td><td>α là ngưỡng bạn chọn trước (5%); P-value là con số tính từ dữ liệu.</td></tr>' +
              '</tbody></table></div>'
      },
      {
        num: 8, tag: 'supp', source: 'Bước tiếp theo',
        title: 'Hành động ngay sau khi hoàn thành Module 12',
        html: '<div class="row">' +
              '<a href="#exam" class="btn btn-primary" data-nav="exam">Vào phòng Thi thử Chương 1 →</a>' +
              '<a href="#practice" class="btn btn-secondary" data-nav="practice">Luyện tập theo dạng yếu</a>' +
              '<a href="#flashcards" class="btn btn-soft" data-nav="flashcards">Ôn Flashcards Spaced Repetition</a>' +
              '</div>'
      }
    ],
    quizIds: ['q_m12_1', 'q_m12_2', 'q_m12_3']
  };
})();
