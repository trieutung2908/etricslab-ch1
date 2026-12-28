/* =========================================================
   Chapter 1 Lessons — Part 1: Modules 1 to 4
   Strictly distinguishes Official Slide Content vs Supplement
   ========================================================= */
(function () {
  var L = window.Etrics.curriculum.lessons;
  var u = window.Etrics.util;

  /* ---------- MODULE 1: Concept of Econometrics ---------- */
  L.m1 = {
    id: 'm1',
    officialNote: 'Dựa trên Slide 1–8 của Etrics_Chap1.pptx (GV: Bùi Dương Hải, NEU). Một số giải thích chi tiết bằng ngôn ngữ đời thường và ví dụ minh họa được gắn nhãn Bổ trợ.',
    terms: [
      { en: 'Econometrics', vi: 'Kinh tế lượng', note: 'Ghép từ Econo(mic) + Metric (measurement) — đo lường kinh tế (Slide 7).' },
      { en: 'Causality relationship', vi: 'Quan hệ nhân quả', note: 'Mối quan hệ nguyên nhân → kết quả. Slide 8 viết nhầm chính tả "retionship".' },
      { en: 'Explained relationship', vi: 'Quan hệ được giải thích', note: 'Biến này được lý giải bởi một hoặc nhiều biến khác (Slide 8).' },
      { en: 'Numerical report', vi: 'Báo cáo bằng con số', note: 'Đầu ra định lượng cụ thể của phân tích kinh tế lượng (Slide 8).' },
      { en: 'Policy maker', vi: 'Nhà hoạch định chính sách', note: 'Người sử dụng kết quả kinh tế lượng để ban hành chính sách (Slide 7).' },
      { en: 'Economic Theory', vi: 'Lý thuyết kinh tế', note: 'Một trong 4 công cụ nền tảng trên Slide 8.' }
    ],
    steps: [
      {
        num: 1, tag: 'slide', source: 'Slide 6–8',
        title: 'Giới thiệu: Học kiến thức này để làm gì?',
        html: '<p>Trước khi lao vào công thức khó, hãy hiểu <strong>bức tranh lớn</strong>: Kinh tế học nói rằng <em>"Khi giá tăng thì lượng cầu giảm"</em> hoặc <em>"Thu nhập tăng thì chi tiêu tăng"</em>. Nhưng câu hỏi trong thực tế là: <strong>tăng BAO NHIÊU?</strong></p>' +
              '<p>Module 1 giúp bạn trả lời 3 câu hỏi nền tảng cho toàn bộ môn học (chiếm 10% chuyên cần, 40% kiểm tra, 50% thi cuối kỳ theo Slide 5):</p>' +
              '<ul><li>Kinh tế lượng thực chất là môn gì?</li><li>Nó dùng những công cụ nào?</li><li>Kết quả cuối cùng dùng để làm gì trong đời sống và kinh doanh?</li></ul>'
      },
      {
        num: 2, tag: 'slide', source: 'Slide 7',
        title: 'Giải thích bằng ngôn ngữ đơn giản',
        html: '<p>Theo đúng Slide 7: <strong>Econometrics = Econo(mic) + Metric (measurement)</strong> — nghĩa nôm na là <strong>“Đo lường kinh tế”</strong>.</p>' +
              '<p>Hãy tưởng tượng bạn là bác sĩ bắt mạch cho nền kinh tế hoặc doanh nghiệp. Bác sĩ không chỉ nói <em>“bạn bị sốt”</em> (đó là lý thuyết định tính), mà phải dùng nhiệt kế đo chính xác <em>“38,7°C”</em> (đó là đo lường định lượng). Kinh tế lượng chính là chiếc <strong>nhiệt kế + kính lúp thống kê</strong> giúp kiểm tra xem lý thuyết kinh tế có đúng trong đời thực không.</p>' +
              '<div class="callout callout-info"><div class="callout-title">Nguyên văn sơ đồ Slide 7</div>“Applying statistical and mathematical techniques to evaluate and test economic theories.” — Chuyển hóa <em>Economic Theories</em> thành <em>Tools</em> để <em>Policymakers</em> tạo ra <em>New Policies</em>.</div>'
      },
      {
        num: 3, tag: 'slide', source: 'Slide 8',
        title: 'Bản chất: Tại sao nó tồn tại và hoạt động như thế nào?',
        html: '<p>Mọi bài toán kinh tế lượng đều xoay quanh 4 thành tố chuẩn từ Slide 8:</p>' +
              '<div class="table-scroll"><table class="data-table"><thead><tr><th>Thành tố (Slide 8)</th><th>Nội dung gốc</th><th>Hiểu đúng bản chất</th></tr></thead><tbody>' +
              '<tr><td><strong>Object</strong> (Đối tượng)</td><td>Relationship in economics / business</td><td>Mối quan hệ giữa các biến trong kinh tế hoặc kinh doanh (VD: thu nhập ↔ chi tiêu, quảng cáo ↔ doanh số).</td></tr>' +
              '<tr><td><strong>Tool</strong> (Công cụ)</td><td>Economic Theory, Modelling, Statistics, Software</td><td>Phải có đủ cả 4: lý thuyết chỉ đường, mô hình dịch ra toán, thống kê tính toán, phần mềm chạy số (Eviews, Excel, R, Python — Slide 3).</td></tr>' +
              '<tr><td><strong>Input → Output</strong></td><td>Data ⇒ Numerical report</td><td>Nạp dữ liệu thực tế vào, đầu ra phải là con số cụ thể để báo cáo, dự báo.</td></tr>' +
              '<tr><td><strong>Relationship</strong></td><td>Causality / explained relationship</td><td>Tìm quan hệ <em>nhân quả / được giải thích</em> (cái nào tác động lên cái nào), chứ không chỉ nhìn 2 số chạy cùng nhau tình cờ.</td></tr>' +
              '</tbody></table></div>' +
              '<div class="callout callout-supp"><div class="callout-title">📘 Phần bổ trợ nền tảng</div>Bạn không cần giỏi giải tích hay lập trình mới học được Chương 1. Phần lớn môn học chỉ yêu cầu bạn hiểu <strong>ý nghĩa con số</strong>, cộng trừ nhân chia căn bản và đọc đúng kết quả máy tính/R xuất ra.</div>'
      },
      {
        num: 4, tag: 'supp', source: 'Ví dụ thực tế',
        title: 'Ví dụ thực tế: Thu nhập, chi tiêu, giá cả & điểm thi',
        html: '<div class="grid grid-2">' +
              '<div class="card card-compact"><h3>☕ Giá cả &amp; Quán cà phê</h3><p class="small">Lý thuyết vi mô nói: tăng giá thì khách giảm. Chủ quán cần Kinh tế lượng để biết: tăng giá 1 ly từ 30.000đ lên 35.000đ thì lượng khách giảm 5% (vẫn có lời) hay giảm 40% (lỗ nặng)?</p></div>' +
              '<div class="card card-compact"><h3>📚 Giờ học &amp; Điểm thi</h3><p class="small">Học thêm 1 giờ/ngày thì điểm thi tăng thêm trung bình bao nhiêu điểm? Có phải cứ học thêm là điểm luôn tăng đều như nhau không? Đó là bài toán đo lường định lượng.</p></div>' +
              '<div class="card card-compact"><h3>💵 Thu nhập &amp; Chi tiêu hộ gia đình</h3><p class="small">Nhà nước muốn kích cầu tiêu dùng nên giảm thuế để tăng thu nhập khả dụng thêm 1 triệu đồng/tháng. Vậy trung bình người dân sẽ chi thêm 600k hay 800k?</p></div>' +
              '<div class="card card-compact"><h3>📈 GDP &amp; Lãi suất</h3><p class="small">Ngân hàng Nhà nước muốn biết nếu giảm lãi suất 1% thì tăng trưởng GDP sẽ phản ứng như thế nào (câu hỏi chính sách trên Slide 7 &amp; 10).</p></div>' +
              '</div>'
      },
      {
        num: 5, tag: 'slide', source: 'Slide 7',
        title: 'Công thức tư duy (Cấu trúc môn học)',
        html: '<div class="formula-box"><div class="formula-label"><span>Định nghĩa cô đọng</span><span class="badge badge-slide">Slide 7</span></div>' +
              u.md('<strong>Econometrics</strong> = Econo(mic) + Metric (measurement)') +
              '<p class="small muted" style="text-align:center;margin:6px 0 0">Module 1 chưa có công thức tính toán nặng. Thay vào đó, hãy nhớ phương trình tư duy: <strong>Lý thuyết kinh tế + Mô hình toán + Thống kê + Dữ liệu + Phần mềm ⇒ Báo cáo định lượng</strong>.</p></div>' +
              '<div class="callout callout-info"><div class="callout-title">Thông tin học phần (Slide 2–5)</div>' +
              '<ul class="small" style="margin-bottom:0"><li><strong>Giáo trình chính:</strong> Wooldridge J.M. (2016), <em>Introductory Econometrics: A Modern Approach</em>, 6th Ed. (Ch.1: pp. 1–20).</li>' +
              '<li><strong>Phần mềm:</strong> Eviews 10.0 (khuyên dùng), Excel (Data Analysis Toolpak), Máy tính bỏ túi, R, Python.</li>' +
              '<li><strong>Đánh giá:</strong> Chuyên cần 10% · Kiểm tra 40% · Thi cuối kỳ 50%.</li></ul></div>'
      },
      {
        num: 6, tag: 'supp', source: 'Hướng dẫn tư duy',
        title: 'Ví dụ phân tích từng bước (Dạng câu hỏi nhận diện)',
        html: '<p><strong>Đề bài:</strong> Một ngân hàng thu thập dữ liệu 500 khách hàng để xem <em>"Thu nhập hàng tháng ảnh hưởng thế nào đến hạn mức chi tiêu thẻ tín dụng"</em>. Hãy xác định 4 yếu tố theo Slide 8.</p>' +
              '<button class="btn btn-soft btn-sm js-toggle-hint" data-target="m1-hint" type="button">Hiện gợi ý từng bước</button>' +
              '<div id="m1-hint" class="hint-panel hidden">Gợi ý: Hỏi lần lượt (1) Đang nghiên cứu mối quan hệ giữa biến nào? (2) Dùng công cụ nào? (3) Nạp dữ liệu gì vào? (4) Trả về kết quả gì?</div>' +
              '<div class="worked-step"><div class="worked-step-num">1</div><div><strong>Object (Đối tượng):</strong> Quan hệ giữa thu nhập và chi tiêu thẻ tín dụng (quan hệ kinh doanh/tài chính).</div></div>' +
              '<div class="worked-step"><div class="worked-step-num">2</div><div><strong>Input (Đầu vào):</strong> Dữ liệu thực tế của 500 khách hàng.</div></div>' +
              '<div class="worked-step"><div class="worked-step-num">3</div><div><strong>Tool (Công cụ):</strong> Lý thuyết tiêu dùng + mô hình toán + thống kê + phần mềm (Excel/Eviews/R).</div></div>' +
              '<div class="worked-step"><div class="worked-step-num">4</div><div><strong>Output (Đầu ra):</strong> Báo cáo số liệu (VD: thu nhập tăng 1 triệu đồng → chi tiêu thẻ tăng trung bình 0,25 triệu đồng).</div></div>'
      },
      {
        num: 7, tag: 'supp', source: 'Phân biệt dễ nhầm',
        title: 'Phân biệt: Kinh tế học lý thuyết vs Toán kinh tế vs Thống kê vs Kinh tế lượng',
        html: '<div class="table-scroll"><table class="data-table"><thead><tr><th>Môn học</th><th>Điểm mạnh chính</th><th>Điểm còn thiếu nếu đứng riêng</th></tr></thead><tbody>' +
              '<tr><td><strong>Kinh tế học lý thuyết</strong></td><td>Nêu chiều hướng (giá ↑ thì cầu ↓).</td><td>Không đưa ra con số thực tế từ dữ liệu.</td></tr>' +
              '<tr><td><strong>Toán kinh tế</strong></td><td>Viết lý thuyết thành phương trình đẹp, chính xác.</td><td>Chưa kiểm chứng với dữ liệu đời thực có nhiễu.</td></tr>' +
              '<tr><td><strong>Thống kê kinh tế</strong></td><td>Thu thập, mô tả, tóm tắt số liệu.</td><td>Ít gắn với cơ chế nhân quả của lý thuyết kinh tế.</td></tr>' +
              '<tr><td><strong>Kinh tế lượng</strong></td><td><strong>Kết hợp cả 3 + phần mềm</strong> để kiểm chứng và đo lường định lượng.</td><td>Cần dữ liệu tốt và mô hình đúng (nếu không kết quả sai).</td></tr>' +
              '</tbody></table></div>'
      },
      {
        num: 8, tag: 'supp', source: 'Ứng dụng thi cử',
        title: 'Cách nhận diện và làm dạng bài thi Module 1',
        html: '<ul><li><strong>Dạng trắc nghiệm:</strong> Hỏi nghĩa của <em>Econometrics</em>, hỏi 4 công cụ (<em>Theory, Modelling, Statistics, Software</em>), hỏi đầu vào/đầu ra (<em>Data ⇒ Numerical report</em>).</li>' +
              '<li><strong>Mẹo loại trừ:</strong> Nếu đáp án nói Kinh tế lượng chỉ là “dự báo giá cổ phiếu” hoặc “thuần toán học không cần lý thuyết” → loại ngay!</li>' +
              '<li><strong>Dạng tự luận ngắn:</strong> “Phân biệt kinh tế lượng với thống kê mô tả” → nhấn mạnh <em>kiểm định lý thuyết kinh tế</em> và <em>quan hệ nhân quả</em>.</li></ul>'
      }
    ],
    quizIds: ['q_m1_1', 'q_m1_2', 'q_m1_3']
  };

  /* ---------- MODULE 2: Empirical Steps ---------- */
  L.m2 = {
    id: 'm2',
    officialNote: 'Dựa trên Slide 9–13 và Slide 29 của Etrics_Chap1.pptx. Giải thích từng ký hiệu và nhận xét chi tiết về Data 1, Data 2, Data 3 có gắn nhãn Bổ trợ.',
    terms: [
      { en: 'Empirical steps', vi: 'Các bước nghiên cứu thực nghiệm', note: 'Quy trình nghiên cứu dựa trên dữ liệu thực tế (Slide 9).' },
      { en: 'Disposable Income (Yᵈ)', vi: 'Thu nhập khả dụng', note: 'Thu nhập còn lại sau thuế, dùng để chi tiêu hoặc tiết kiệm (Slide 11).' },
      { en: 'Error term / Disturbance (u)', vi: 'Sai số ngẫu nhiên / Nhiễu', note: 'Đại diện cho mọi yếu tố khác ảnh hưởng tới C nhưng chưa đưa vào mô hình (Slide 11).' },
      { en: 'Coefficient (β₀, β₁)', vi: 'Hệ số / Tham số mô hình', note: 'Con số đo lường mức độ tác động của biến giải thích lên biến phụ thuộc.' },
      { en: 'Diagnostic test', vi: 'Kiểm định chẩn đoán', note: 'Dùng phương pháp thống kê kiểm tra mô hình có tốt không (Slide 13).' },
      { en: 'Forecast / Predict', vi: 'Dự báo', note: 'Ước đoán giá trị tương lai dựa vào mô hình đã kiểm định (Slide 13).' }
    ],
    steps: [
      {
        num: 1, tag: 'slide', source: 'Slide 9',
        title: 'Giới thiệu: Học quy trình 6 bước để làm gì?',
        html: '<p>Bạn đã bao giờ có một câu hỏi hay như <em>“Làm sao giảm lạm phát?”</em> hay <em>“Yếu tố nào thúc đẩy tăng trưởng kinh tế?”</em> nhưng không biết bắt đầu nghiên cứu từ đâu chưa?</p>' +
              '<p>Module 2 chính là <strong>bản đồ từng bước</strong> (6 bước) giúp bạn đi từ ý tưởng mơ hồ đến một mô hình định lượng hoàn chỉnh — vừa để thi lý thuyết, vừa để làm bài tập lớn (Assignment trên Slide 26).</p>'
      },
      {
        num: 2, tag: 'slide', source: 'Slide 9–13',
        title: 'Giải thích 6 bước bằng ngôn ngữ đời thường',
        html: '<p>Hãy tưởng tượng bạn muốn nấu một món ăn ngon (mô hình tốt):</p>' +
              '<ol><li><strong>Step 1 — Economic Theory (Lý thuyết):</strong> Đọc công thức nấu ăn để biết cần những nguyên liệu gì (Slide 10: <em>Example 1.1</em> — Cái gì quyết định chi tiêu hộ gia đình? Tăng trưởng kinh tế? Lạm phát?).</li>' +
              '<li><strong>Step 2 — Modeling (Mô hình hóa):</strong> Viết thành phương trình rõ ràng gồm biến, hệ số và <strong>sai số ' + u.mi('u') + '</strong> (Slide 11).</li>' +
              '<li><strong>Step 3 — Data (Thu thập dữ liệu):</strong> Đi chợ mua nguyên liệu sạch, đúng loại (<em>Valid Data</em>).</li>' +
              '<li><strong>Step 4 — Estimate (Ước lượng):</strong> Bỏ nguyên liệu vào nồi nấu — chạy phần mềm tìm con số cho hệ số ' + u.mi('β') + ' (Slide 12).</li>' +
              '<li><strong>Step 5 — Testing (Kiểm định — Diagnostic test):</strong> Nếm thử xem món ăn vừa miệng chưa (<em>Good model and result?</em>). Nếu chưa tốt → quay lại sửa Lý thuyết, Mô hình hoặc Dữ liệu!</li>' +
              '<li><strong>Step 6 — Analyze, Predict, Make decision:</strong> Giải thích ý nghĩa kinh tế, dự báo, ra quyết định — Slide 13 gọi đây là <em>“The art of econometrics”</em> (Nghệ thuật của kinh tế lượng).</li></ol>'
      },
      {
        num: 3, tag: 'slide', source: 'Slide 9',
        title: 'Bản chất: Vì sao quy trình có vòng lặp phản hồi (Feedback loop)?',
        html: '<p>Nhìn kỹ sơ đồ bên dưới: Kinh tế lượng <strong>KHÔNG đi một chiều rồi dừng</strong>. Tại Step 5 (<em>Good model and result?</em>), nếu mô hình không đạt kiểm định hoặc hệ số ước lượng vô lý với lý thuyết kinh tế, nhà nghiên cứu phải:</p>' +
              '<ul><li>Nhánh trái: Quay lại kiểm tra <strong>Step 1 (Economic Theory)</strong> hoặc sửa <strong>Step 2,3 (Model)</strong> (thêm/bớt biến, đổi dạng hàm).</li>' +
              '<li>Nhánh phải: Quay lại kiểm tra <strong>Step 4 (Valid Data)</strong> (dữ liệu có sai, thiếu, quá ít quan sát không?) và <strong>Estimate</strong> lại.</li></ul>' +
              '<p>Lưu ý nhỏ: Trên Slide 9, cột xám bên trái đánh số <em>1.Theory → 2,3.Model → 3.Data → 4.Estimate → 5.Testing → 6.Analyze</em>, trong khi sơ đồ chính ghi <em>4. Valid Data</em>. Bản chất ý vẫn thống nhất: có dữ liệu hợp lệ rồi mới ước lượng!</p>'
      },
      {
        num: 4, tag: 'slide', source: 'Slide 10, 11, 29',
        title: 'Ví dụ thực tế: Từ lý thuyết Keynes đến nghiên cứu đăng báo',
        html: '<p><strong>Ví dụ 1 — Hàm tiêu dùng Keynes (Slide 11):</strong> Khi thu nhập khả dụng ' + u.mi('Y<sup>d</sup>') + ' tăng, chi tiêu hộ gia đình ' + u.mi('C') + ' cũng tăng. Ngay cả khi thu nhập = 0, con người vẫn phải ăn uống tối thiểu (từ tiết kiệm/vay mượn), nên ' + u.mi('β<sub>0</sub> &gt; 0') + '. Và khi thu nhập tăng 1 triệu, ta không tiêu hết cả 1 triệu hay tiêu vượt quá 1 triệu mà thường tiêu một phần (ví dụ 600k–800k), nên ' + u.mi('0 &lt; β<sub>1</sub> &lt; 1') + '.</p>' +
              '<p><strong>Ví dụ 2 — Bài báo thực tế (Slide 29):</strong></p>' +
              '<ul class="small"><li><strong>Sasmita Nayak et al. (2023):</strong> Tác động của các biến vĩ mô lên GDP (<em>Academy of Marketing Studies Journal</em>, 27(6), 1–7).</li>' +
              '<li><strong>Yaodeng Yang (2024):</strong> Quan hệ giữa giá cổ phiếu và các chỉ số tài chính bằng mô hình OLS (<em>Highlights in Science, Engineering and Technology</em>, 107, 45–51).</li>' +
              '<li><strong>Shaikh Abdul Stattar (2025):</strong> Tác động của chỉ báo vĩ mô lên tăng trưởng GDP (<em>IJSRA</em>, 16(2), 1277–1282).</li></ul>'
      },
      {
        num: 5, tag: 'slide', source: 'Slide 11–12',
        title: 'Công thức: Mô hình kinh tế vs Mô hình kinh tế lượng',
        html: '<div class="formula-box"><div class="formula-label"><span>Từ lý thuyết Keynes đến Mô hình Kinh tế lượng</span><span class="badge badge-slide">Slide 11</span></div>' +
              u.md('1) Hàm lý thuyết: &nbsp; C = f(Y<sup>d</sup>) &nbsp; với &nbsp; f(0) &gt; 0 ; &nbsp; 0 &lt; f′ &lt; 1') +
              u.md('2) Mô hình kinh tế (tuyến tính): &nbsp; C = <strong>β<sub>0</sub></strong> + <strong>β<sub>1</sub></strong>Y<sup>d</sup> &nbsp; (β<sub>0</sub> &gt; 0 ; &nbsp; 0 &lt; β<sub>1</sub> &lt; 1)') +
              u.md('3) Mô hình kinh tế lượng: &nbsp; C = β<sub>0</sub> + β<sub>1</sub>Y<sup>d</sup> + <strong>u</strong>') +
              '</div>' +
              '<div class="table-scroll"><table class="symbol-table"><thead><tr><th>Ký hiệu</th><th>Tên gọi</th><th>Ý nghĩa dễ hiểu</th></tr></thead><tbody>' +
              '<tr><td>' + u.mi('C') + '</td><td>Consumption</td><td>Chi tiêu tiêu dùng (biến được giải thích).</td></tr>' +
              '<tr><td>' + u.mi('Y<sup>d</sup>') + '</td><td>Disposable Income</td><td>Thu nhập khả dụng (biến giải thích).</td></tr>' +
              '<tr><td>' + u.mi('β<sub>0</sub>') + '</td><td>Hệ số chặn (Intercept)</td><td>Chi tiêu tự định khi ' + u.mi('Y<sup>d</sup> = 0') + '. Theo Keynes: ' + u.mi('β<sub>0</sub> &gt; 0') + '.</td></tr>' +
              '<tr><td>' + u.mi('β<sub>1</sub>') + '</td><td>Hệ số góc / MPC</td><td>Thu nhập tăng 1 đơn vị thì chi tiêu tăng ' + u.mi('β<sub>1</sub>') + ' đơn vị. Theo Keynes: ' + u.mi('0 &lt; β<sub>1</sub> &lt; 1') + '.</td></tr>' +
              '<tr><td>' + u.mi('u') + '</td><td>Sai số (Error term)</td><td>Mọi yếu tố khác ngoài thu nhập (sở thích, lãi suất, số con, lạm phát...) tác động lên ' + u.mi('C') + '.</td></tr>' +
              '</tbody></table></div>' +
              '<div class="callout callout-supp"><div class="callout-title">📘 Chú ý ký hiệu (Bổ trợ)</div>Slide 11 viết ' + u.mi('C = β<sub>0</sub> + β<sub>1</sub>Y<sup>d</sup> + u') + ', nhưng sang Slide 12 lại viết ' + u.mi('C = β<sub>1</sub> + β<sub>2</sub>Y<sup>d</sup> + u') + '. Hai cách viết <strong>hoàn toàn giống nhau về bản chất</strong> — chỉ khác thói quen đánh số từ 0 (giáo trình Wooldridge) hay từ 1 (một số giáo trình VN). Đọc đề thi luôn phải xem hệ số nào đứng một mình (hệ số chặn) và hệ số nào nhân với biến!</div>'
      },
      {
        num: 6, tag: 'slide', source: 'Slide 12',
        title: 'Ví dụ đánh giá kết quả ước lượng (Data 1, Data 2, Data 3)',
        html: '<p>Trên <strong>Slide 12</strong>, với mô hình ' + u.mi('C = β<sub>1</sub> + β<sub>2</sub>Y<sup>d</sup> + u') + ', người ta ước lượng trên 3 bộ dữ liệu khác nhau và thu được:</p>' +
              '<ul><li><strong>Data 1:</strong> ' + u.mi('C = 120 + 1.2Y<sup>d</sup> + u<sub>1</sub>') + '</li>' +
              '<li><strong>Data 2:</strong> ' + u.mi('C = −30 + 0.7Y<sup>d</sup> + u<sub>2</sub>') + '</li>' +
              '<li><strong>Data 3:</strong> ' + u.mi('C = 80 + 0.6Y<sup>d</sup> + u<sub>3</sub>') + '</li></ul>' +
              '<button class="btn btn-soft btn-sm js-toggle-hint" data-target="m2-hint" type="button">Hiện gợi ý phân tích</button>' +
              '<div id="m2-hint" class="hint-panel hidden">So sánh từng cặp hệ số ước lượng với điều kiện Keynes: hệ số chặn phải <strong>&gt; 0</strong> và hệ số góc (MPC) phải nằm trong khoảng <strong>(0, 1)</strong>!</div>' +
              '<div class="worked-step"><div class="worked-step-num">1</div><div><strong>Kiểm tra Data 1:</strong> ' + u.mi('β̂<sub>1</sub> = 120 &gt; 0') + ' (ổn), nhưng ' + u.mi('β̂<sub>2</sub> = 1.2 &gt; 1') + ' (trái Keynes! Kiếm thêm 1 đồng lại tiêu 1,2 đồng — có thể do dữ liệu ngắn hạn lúc bùng nổ tín dụng hoặc bỏ sót biến).</div></div>' +
              '<div class="worked-step"><div class="worked-step-num">2</div><div><strong>Kiểm tra Data 2:</strong> ' + u.mi('β̂<sub>2</sub> = 0.7 ∈ (0,1)') + ' (ổn), nhưng ' + u.mi('β̂<sub>1</sub> = −30 &lt; 0') + ' (vô lý vì thu nhập = 0 không thể có chi tiêu âm −30!).</div></div>' +
              '<div class="worked-step"><div class="worked-step-num">3</div><div><strong>Kiểm tra Data 3:</strong> ' + u.mi('β̂<sub>1</sub> = 80 &gt; 0') + ' và ' + u.mi('β̂<sub>2</sub> = 0.6 ∈ (0,1)') + ' ⇒ <strong>Phù hợp lý thuyết Keynes nhất!</strong></div></div>' +
              '<div class="worked-step"><div class="worked-step-num">4</div><div><strong>Câu hỏi mở trên Slide 12:</strong> <em>“The other model? Combine data?”</em> — Khi Data 1, 2 có kết quả chưa hợp lý, nhà nghiên cứu nghĩ tới việc thêm biến/đổi dạng hàm (mô hình khác) hoặc kiểm tra/kết hợp thêm dữ liệu rồi ước lượng lại.</div></div>'
      },
      {
        num: 7, tag: 'supp', source: 'Phân biệt dễ nhầm',
        title: 'Phân biệt: Mô hình kinh tế vs Mô hình kinh tế lượng',
        html: '<div class="table-scroll"><table class="data-table"><thead><tr><th>Tiêu chí</th><th>Mô hình kinh tế (Economic model)</th><th>Mô hình kinh tế lượng (Econometric model)</th></tr></thead><tbody>' +
              '<tr><td>Dạng toán học</td><td>Tất định (exact): ' + u.mi('C = β<sub>0</sub> + β<sub>1</sub>Y<sup>d</sup>') + '</td><td>Có yếu tố ngẫu nhiên: ' + u.mi('C = β<sub>0</sub> + β<sub>1</sub>Y<sup>d</sup> + u') + '</td></tr>' +
              '<tr><td>Giả định thực tế</td><td>Hai người cùng thu nhập tiêu giống hệt nhau.</td><td>Hai người cùng thu nhập vẫn tiêu khác nhau do ' + u.mi('u') + '.</td></tr>' +
              '<tr><td>Thành phần bắt buộc</td><td>Biến &amp; hệ số.</td><td>Biến, hệ số <strong>+ sai số ' + u.mi('u') + '</strong> (Slide 11).</td></tr>' +
              '</tbody></table></div>'
      },
      {
        num: 8, tag: 'supp', source: 'Ứng dụng thi cử',
        title: 'Cách nhận diện & làm bài thi Module 2',
        html: '<ul><li>Đề thường cho sẵn 1 kết quả ước lượng (kiểu Data 1/2/3) và hỏi: <strong>"Kết quả có phù hợp lý thuyết kinh tế không?"</strong> → Luôn kiểm tra cả <em>dấu</em> (âm/dương) và <em>độ lớn</em> (VD: MPC ∈ (0,1)).</li>' +
              '<li>Nếu hỏi <strong>"Vì sao phải thêm sai số u?"</strong> → Vì hành vi con người không tất định; còn nhiều yếu tố quan sát được hoặc không quan sát được chưa đưa vào mô hình, cộng thêm sai số đo lường.</li></ul>'
      }
    ],
    quizIds: ['q_m2_1', 'q_m2_2', 'q_m2_3']
  };

  /* ---------- MODULE 3: Data in Econometrics ---------- */
  L.m3 = {
    id: 'm3',
    officialNote: 'Dựa trên Slide 14–16, Slide 27 (Firm.2019.HN) và Slide 28 (Data Sources với đầy đủ link thật). Giải thích trực quan về cấu trúc bảng và lý do "Data: discrete only" là phần Bổ trợ.',
    terms: [
      { en: 'Primary / Secondary data', vi: 'Dữ liệu sơ cấp / thứ cấp', note: 'Sơ cấp: tự khảo sát (bảng hỏi). Thứ cấp: dùng lại dữ liệu đã công bố (Slide 14).' },
      { en: 'Experimental / Observational data', vi: 'Dữ liệu thực nghiệm / quan sát', note: 'Thực nghiệm: kiểm soát trong thí nghiệm. Quan sát: ghi nhận tự nhiên ngoài đời (Slide 14).' },
      { en: 'Cross-sectional data', vi: 'Dữ liệu chéo (ký hiệu chỉ số i)', note: 'Nhiều đối tượng tại CÙNG một thời điểm. VD: GDPᵢ năm 2020 (Slide 15).' },
      { en: 'Time series data', vi: 'Dữ liệu chuỗi thời gian (chỉ số t)', note: 'MỘT đối tượng theo nhiều thời điểm. VD: GDPₜ của VN 1990–2020 (Slide 15).' },
      { en: 'Pooled cross-sectional data', vi: 'Dữ liệu chéo gộp', note: 'Gộp các mẫu chéo độc lập ở các năm khác nhau (không nhất thiết cùng đối tượng) (Slide 15).' },
      { en: 'Panel / Longitudinal data', vi: 'Dữ liệu bảng (chỉ số it)', note: 'CÙNG một nhóm đối tượng theo dõi qua nhiều thời điểm: GDPᵢₜ. Có Balanced & Unbalanced (Slide 15).' },
      { en: 'Qualitative / Quantitative', vi: 'Biến định tính / định lượng', note: 'Định tính: Nominal, Ordinal, Binary. Định lượng: Discrete, Continuous (Slide 16).' }
    ],
    steps: [
      {
        num: 1, tag: 'slide', source: 'Slide 14–16',
        title: 'Giới thiệu: Học phân loại dữ liệu để làm gì?',
        html: '<p>Trong Kinh tế lượng, <strong>cách bạn chọn phương pháp và mô hình phụ thuộc hoàn toàn vào loại dữ liệu</strong>! Dùng công thức chuỗi thời gian cho dữ liệu chéo sẽ cho kết quả vô nghĩa. Hơn nữa, gần như mọi đề thi Chương 1 và bài tập lớn (Slide 26) đều hỏi thẳng: <em>“Đây là loại dữ liệu gì? Biến này định tính hay định lượng?”</em></p>'
      },
      {
        num: 2, tag: 'slide', source: 'Slide 14',
        title: 'Giải thích nguồn gốc & tính chất dữ liệu',
        html: '<div class="grid grid-2">' +
              '<div class="card card-compact"><h3>1. Theo nguồn thu thập (Source)</h3><ul class="small"><li><strong>Primary data (Sơ cấp):</strong> Do chính người nghiên cứu tự thu thập (VD: phát bảng hỏi <em>questionnaire</em> cho 100 sinh viên).</li><li><strong>Secondary data (Thứ cấp):</strong> Do bên khác thu thập và công bố sẵn (VD: số liệu GSO, World Bank, báo cáo tài chính).</li></ul></div>' +
              '<div class="card card-compact"><h3>2. Theo tính chất (Properties)</h3><ul class="small"><li><strong>Experimental data (Thực nghiệm):</strong> Nghiên cứu trong môi trường kiểm soát (như thử nghiệm thuốc). Hiếm gặp và tốn kém trong kinh tế.</li><li><strong>Observational data (Quan sát):</strong> Thu thập từ thế giới thực mà không can thiệp (đa số dữ liệu kinh tế là loại này!).</li></ul></div>' +
              '</div>'
      },
      {
        num: 3, tag: 'slide', source: 'Slide 15',
        title: 'Bản chất: 4 cấu trúc dữ liệu (nhìn chỉ số dưới chân là nhận ra ngay!)',
        html: '<div class="table-scroll"><table class="data-table"><thead><tr><th>Cấu trúc (Slide 15)</th><th>Ký hiệu</th><th>Ví dụ chuẩn trên Slide 15</th><th>Câu thần chú ghi nhớ</th></tr></thead><tbody>' +
              '<tr><td><strong>Cross-sectional</strong> (Dữ liệu chéo)</td><td>' + u.mi('GDP<sub>i</sub>') + '</td><td>GDP các nước Đông Nam Á năm 2020</td><td>Nhiều đối tượng · <strong>1 thời điểm</strong></td></tr>' +
              '<tr><td><strong>Time series</strong> (Chuỗi thời gian)</td><td>' + u.mi('GDP<sub>t</sub>') + '</td><td>GDP Việt Nam từ 1990 đến 2020</td><td><strong>1 đối tượng</strong> · nhiều thời điểm</td></tr>' +
              '<tr><td><strong>Pooled cross-sectional</strong> (Chéo gộp)</td><td>(2 đợt chéo)</td><td>GDP các nước châu Á 2019 và châu Âu 2020</td><td>Nhiều năm, nhưng <strong>KHÁC nhóm đối tượng</strong></td></tr>' +
              '<tr><td><strong>Panel / Longitudinal</strong> (Dữ liệu bảng)</td><td>' + u.mi('GDP<sub>it</sub>') + '</td><td>GDP các nước ASEAN, 1990–2020</td><td><strong>CÙNG nhóm đối tượng</strong> · nhiều thời điểm</td></tr>' +
              '</tbody></table></div>' +
              '<div class="callout callout-supp"><div class="callout-title">📘 Balanced vs Unbalanced Panel (Bổ trợ cho Slide 15)</div><ul><li><strong>Balanced panel (Bảng cân bằng):</strong> Mọi đối tượng đều có đủ số năm quan sát (VD: 10 nước ASEAN × đủ 31 năm = 310 dòng).</li><li><strong>Unbalanced panel (Bảng không cân bằng):</strong> Có đối tượng bị thiếu một vài năm (VD: một doanh nghiệp thành lập muộn hoặc phá sản nên chỉ có 5 năm thay vì 10 năm).</li></ul></div>'
      },
      {
        num: 4, tag: 'slide', source: 'Slide 27–28',
        title: 'Ví dụ thực tế: Bộ dữ liệu Firm.2019.HN & Nguồn dữ liệu chính thức',
        html: '<p><strong>Ví dụ Slide 27 — <code>Firm.2019.HN</code>:</strong> Khảo sát mẫu <strong>100 doanh nghiệp sản xuất tại Hà Nội năm 2019</strong> (đây là dữ liệu <strong>Cross-sectional</strong> vì nhiều doanh nghiệp tại 1 năm 2019!). Các biến gồm:</p>' +
              '<div class="table-scroll"><table class="data-table"><thead><tr><th>Biến</th><th>Mô tả</th><th>Phân loại (theo Slide 16)</th></tr></thead><tbody>' +
              '<tr><td><code>Type</code></td><td>Loại hình sở hữu (Nhà nước, Tư nhân, FDI)</td><td>Qualitative — Nominal (Định tính danh nghĩa)</td></tr>' +
              '<tr><td><code>Labor</code></td><td>Số lượng lao động</td><td>Quantitative — Discrete (Định lượng rời rạc)</td></tr>' +
              '<tr><td><code>Asset</code></td><td>Tài sản (tỷ VND)</td><td>Quantitative — Continuous về bản chất</td></tr>' +
              '<tr><td><code>Revenue</code></td><td>Doanh thu (tỷ VND)</td><td>Quantitative — Continuous về bản chất</td></tr>' +
              '<tr><td><code>Profit</code></td><td>Lợi nhuận trước thuế (tỷ VND)</td><td>Quantitative — Continuous về bản chất</td></tr>' +
              '</tbody></table></div>' +
              '<h3>Nguồn dữ liệu thực tế từ Slide 28</h3><div class="grid grid-2">' +
              window.Etrics.curriculum.dataSources.map(function (s) {
                return '<a class="card card-compact card-hover" href="' + s.url + '" target="_blank" rel="noopener noreferrer" style="text-decoration:none;color:inherit"><div class="small muted">' + s.group + '</div><div style="font-weight:650;color:var(--primary)">' + s.title + ' ↗</div></a>';
              }).join('') + '</div>'
      },
      {
        num: 5, tag: 'slide', source: 'Slide 16',
        title: 'Phân loại biến số (Variable types)',
        html: '<div class="grid grid-2">' +
              '<div class="formula-box"><div class="formula-label"><span>Qualitative (Định tính)</span><span class="badge badge-slide">Slide 16</span></div>' +
              '<ul><li><strong>Nominal (Danh nghĩa):</strong> Chỉ là nhãn gọi tên, không có thứ tự — VD: <em>Name, Address, Major</em> (tên, địa chỉ, ngành học).</li>' +
              '<li><strong>Ordinal (Thứ bậc):</strong> Có thứ tự hơn/kém nhưng không đo chính xác khoảng cách — VD: <em>Rank, Level</em> (hạng nhất/nhì/ba, hài lòng thấp/vừa/cao).</li>' +
              '<li><strong>Binary (Nhị phân):</strong> Chỉ có đúng 2 giá trị — VD: <em>Gender, Y/N</em> (Nam/Nữ, Có/Không).</li></ul></div>' +
              '<div class="formula-box"><div class="formula-label"><span>Quantitative (Định lượng)</span><span class="badge badge-slide">Slide 16</span></div>' +
              '<ul><li><strong>Discrete (Rời rạc):</strong> Đếm được từng giá trị tách rời (0, 1, 2, 3...) — VD: số lao động, số con.</li>' +
              '<li><strong>Continuous (Liên tục):</strong> Có thể nhận mọi giá trị trên khoảng số thực — VD: thu nhập, chiều cao, lãi suất.</li>' +
              '<li><strong>Ghi chú đặc biệt trên Slide 16:</strong> <em>“Data: discrete only”</em>.</li></ul></div>' +
              '</div>' +
              '<div class="callout callout-supp"><div class="callout-title">📘 Giải thích “Data: discrete only” (Bổ trợ)</div>Trên lý thuyết, cân nặng hay thu nhập là liên tục (có thể là 60.1234567... kg). Nhưng khi ghi chép vào máy tính/bảng Excel, ta luôn làm tròn (60.1 kg, 15.5 triệu đồng) → dữ liệu thực tế thu thập được chỉ là tập hữu hạn/rời rạc các con số!</div>'
      },
      {
        num: 6, tag: 'supp', source: 'Bài tập phân loại',
        title: 'Ví dụ nhận diện từng bước (6 tình huống dễ gặp trong đề thi)',
        html: '<button class="btn btn-soft btn-sm js-toggle-hint" data-target="m3-hint" type="button">Hiện mẹo kiểm tra 2 câu hỏi</button>' +
              '<div id="m3-hint" class="hint-panel hidden">Hỏi 2 câu liên tiếp: (1) Bao nhiêu đối tượng? (1 hay nhiều?) → (2) Bao nhiêu thời điểm? (1 hay nhiều? Và nếu nhiều thì có phải CÙNG nhóm đối tượng không?)</div>' +
              '<div class="worked-step"><div class="worked-step-num">1</div><div><strong>Điểm thi giữa kỳ của 60 sinh viên lớp K65 năm 2025:</strong> Nhiều SV, 1 thời điểm → <strong>Cross-sectional</strong>.</div></div>' +
              '<div class="worked-step"><div class="worked-step-num">2</div><div><strong>Tỷ lệ lạm phát của Việt Nam theo từng quý từ 2010 đến 2024:</strong> 1 quốc gia, nhiều quý → <strong>Time series</strong>.</div></div>' +
              '<div class="worked-step"><div class="worked-step-num">3</div><div><strong>Theo dõi doanh thu của ĐÚNG 50 công ty niêm yết HOSE từ 2018–2023:</strong> Cùng 50 công ty, nhiều năm → <strong>Panel data</strong> (nếu đủ 50×6=300 quan sát thì là Balanced).</div></div>' +
              '<div class="worked-step"><div class="worked-step-num">4</div><div><strong>Khảo sát ngẫu nhiên 1.000 hộ gia đình năm 2020 và 1.000 hộ KHÁC năm 2022:</strong> Nhiều năm, khác hộ → <strong>Pooled cross-sectional</strong>.</div></div>'
      },
      {
        num: 7, tag: 'supp', source: 'Phân biệt dễ nhầm',
        title: 'Phân biệt Pooled Cross-Sectional vs Panel Data (Lỗi sai số 1!)',
        html: '<div class="table-scroll"><table class="data-table"><thead><tr><th>Đặc điểm</th><th>Pooled Cross-Sectional</th><th>Panel (Longitudinal)</th></tr></thead><tbody>' +
              '<tr><td>Đối tượng qua các năm</td><td><strong>Khác nhau</strong> (mẫu ngẫu nhiên mới mỗi đợt).</td><td><strong>Giống hệt nhau</strong> (theo dõi lại chính họ).</td></tr>' +
              '<tr><td>Ký hiệu trên bảng</td><td>Mỗi dòng là một quan sát độc lập.</td><td>Có cặp mã định danh ' + u.mi('(i, t)') + ' lặp lại qua năm.</td></tr>' +
              '<tr><td>Ví dụ đời thường</td><td>Chụp ảnh đám đông ở phố đi bộ tối thứ 7 tuần này và tuần sau.</td><td>Chụp ảnh chính lớp học của bạn từ năm 1 đến năm 4.</td></tr>' +
              '</tbody></table></div>'
      },
      {
        num: 8, tag: 'supp', source: 'Ứng dụng thi cử',
        title: 'Cách nhận diện & làm dạng bài thi Module 3',
        html: '<ul><li>Gặp chữ <em>“from ... to ...”</em> kèm <strong>1 đối tượng</strong> (VN, FPT, CPI Hà Nội) → <strong>Time series</strong>.</li>' +
              '<li>Gặp <em>“in 2020”</em> kèm <strong>nhiều đối tượng</strong> → <strong>Cross-sectional</strong>.</li>' +
              '<li>Gặp <em>“the same firms/households over ...”</em> → <strong>Panel</strong>.</li>' +
              '<li>Biến <code>Gender</code>, <code>Pass/Fail</code> → luôn chọn <strong>Binary (Qualitative)</strong>, đừng nhầm sang số vì được mã hóa 0/1!</li></ul>'
      }
    ],
    quizIds: ['q_m3_1', 'q_m3_2', 'q_m3_3']
  };

  /* ---------- MODULE 4: Population and Sample ---------- */
  L.m4 = {
    id: 'm4',
    officialNote: 'Dựa trên bảng "Population vs Sample" ở Slide 17 của Etrics_Chap1.pptx. Giải thích ý nghĩa N vs n và sai số lấy mẫu là Phần bổ trợ nền tảng.',
    terms: [
      { en: 'Population', vi: 'Tổng thể', note: 'Toàn bộ đối tượng ta muốn nghiên cứu (Slide 17).' },
      { en: 'Sample', vi: 'Mẫu', note: 'Một phần nhỏ được chọn ra từ tổng thể để quan sát/tính toán (Slide 17).' },
      { en: 'Population parameter', vi: 'Tham số tổng thể', note: 'Giá trị đặc trưng thật của tổng thể — thường KHÔNG biết và là hằng số cố định (Slide 17).' },
      { en: 'Sample statistic', vi: 'Thống kê mẫu', note: 'Giá trị tính được từ dữ liệu mẫu — thay đổi khi chọn mẫu khác (Slide 17).' }
    ],
    steps: [
      {
        num: 1, tag: 'slide', source: 'Slide 17',
        title: 'Giới thiệu: Tại sao phải học Tổng thể và Mẫu?',
        html: '<p>Toàn bộ phần Thống kê suy diễn (từ Module 5 đến Module 11) đều xoay quanh <strong>1 bài toán duy nhất</strong>: Làm sao dùng một <strong>nhúm dữ liệu nhỏ (Sample)</strong> để đoán chính xác sự thật về cả <strong>bầu trời lớn (Population)</strong>?</p>' +
              '<p>Nếu bạn nhầm ký hiệu ' + u.mi('μ') + ' với ' + u.mi(u.bar('x')) + ' hay ' + u.mi('σ<sup>2</sup>') + ' với ' + u.mi('s<sup>2</sup>') + ', bạn sẽ làm sai toàn bộ phần kiểm định và khoảng tin cậy!</p>'
      },
      {
        num: 2, tag: 'supp', source: 'Giải thích trực quan',
        title: 'Giải thích bằng ngôn ngữ đời thường: Nồi súp và cái thìa',
        html: '<p>Hãy tưởng tượng bạn nấu một nồi phở to đùng:</p>' +
              '<ul><li><strong>Population (Tổng thể):</strong> Cả nồi nước dùng phở. Độ mặn thật của cả nồi chính là <strong>Parameter (Tham số)</strong> — bạn không thể uống cạn cả nồi chỉ để biết nó mặn cỡ nào!</li>' +
              '<li><strong>Sample (Mẫu):</strong> Một thìa nước dùng múc lên sau khi khuấy đều. Độ mặn của thìa nước đó là <strong>Statistic (Thống kê mẫu)</strong> — bạn nếm nó để suy ra cả nồi!</li></ul>'
      },
      {
        num: 3, tag: 'supp', source: 'Bổ trợ nền tảng',
        title: 'Bản chất: Tại sao Parameter cố định còn Statistic lại biến thiên?',
        html: '<ul><li>Tại một thời điểm, điểm trung bình của <strong>tất cả</strong> sinh viên Việt Nam là một con số duy nhất cố định (' + u.mi('μ') + '). Vì không thể khảo sát hết 2 triệu sinh viên, nên ' + u.mi('μ') + ' là <strong>chưa biết (unknown)</strong>.</li>' +
              '<li>Nếu bạn chọn mẫu ngẫu nhiên 100 bạn → tính ra ' + u.mi(u.bar('x') + ' = 7.4') + '. Nếu bạn mình chọn 100 bạn khác → có thể tính ra ' + u.mi(u.bar('x') + ' = 7.1') + '. Vì vậy <strong>Sample statistic phụ thuộc vào mẫu nên nó là biến ngẫu nhiên!</strong></li></ul>'
      },
      {
        num: 4, tag: 'supp', source: 'Ví dụ thực tế',
        title: 'Ví dụ thực tế về Tổng thể & Mẫu trong kinh tế',
        html: '<div class="grid grid-2">' +
              '<div class="card card-compact"><h3>🏭 Doanh nghiệp Hà Nội (Slide 27)</h3><p class="small">Tổng thể: Tất cả doanh nghiệp sản xuất tại Hà Nội năm 2019.<br/>Mẫu: 100 doanh nghiệp trong bộ <code>Firm.2019.HN</code>.</p></div>' +
              '<div class="card card-compact"><h3>🍚 Khảo sát mức sống VHLSS (Slide 25)</h3><p class="small">Tổng thể: Toàn bộ hộ gia đình Việt Nam.<br/>Mẫu: Hàng nghìn hộ được Tổng cục Thống kê chọn khảo sát.</p></div>' +
              '</div>'
      },
      {
        num: 5, tag: 'slide', source: 'Slide 17',
        title: 'Bảng ký hiệu chuẩn Population vs Sample (Slide 17)',
        html: '<p>Đây là <strong>bảng ký hiệu gốc trên Slide 17</strong> — hãy học thuộc ngay từ hôm nay (chữ Hy Lạp thường dùng cho Tổng thể, chữ Latin thường dùng cho Mẫu!):</p>' +
              '<div class="table-scroll"><table class="data-table"><thead><tr><th>Chỉ tiêu (Measure)</th><th>Population parameter (Tổng thể)</th><th>Sample statistic (Mẫu)</th></tr></thead><tbody>' +
              '<tr><td><strong>Mean</strong> (Trung bình)</td><td>' + u.mi('<strong>μ</strong>') + ' (mu)</td><td>' + u.mi('<strong>' + u.bar('x') + '</strong>') + ' (x-bar)</td></tr>' +
              '<tr><td><strong>Variance</strong> (Phương sai)</td><td>' + u.mi('<strong>σ<sup>2</sup></strong>') + ' (sigma bình)</td><td>' + u.mi('<strong>s<sup>2</sup></strong>') + '</td></tr>' +
              '<tr><td><strong>Standard deviation</strong> (Độ lệch chuẩn)</td><td>' + u.mi('<strong>σ</strong>') + ' (sigma)</td><td>' + u.mi('<strong>s</strong>') + '</td></tr>' +
              '<tr><td><strong>Standard error</strong> (Sai số chuẩn)</td><td><span class="muted">(Để trống trên slide)</span></td><td>' + u.mi('<strong>se(' + u.bar('x') + ')</strong>') + '</td></tr>' +
              '<tr><td><strong>Covariance</strong> (Hiệp phương sai)</td><td>' + u.mi('<strong>Cov</strong>') + '</td><td>' + u.mi('<strong>Cov</strong>') + '</td></tr>' +
              '<tr><td><strong>Correlation</strong> (Tương quan)</td><td>' + u.mi('<strong>ρ</strong>') + ' (rho)</td><td>' + u.mi('<strong>R</strong>') + ' (Slide 18 viết ' + u.mi('r') + ')</td></tr>' +
              '</tbody></table></div>' +
              '<div class="callout callout-supp"><div class="callout-title">📘 Mẹo nhớ ký hiệu (Bổ trợ)</div>Chữ cái <strong>Hy Lạp</strong> (' + u.mi('μ, σ, ρ, β, θ') + ') ⇒ <strong>Tổng thể</strong> (ẩn, cần đi tìm). Chữ cái <strong>Latin</strong> (' + u.mi(u.bar('x') + ', s, r') + ') hoặc có dấu mũ (' + u.mi(u.hat('β') + ', ' + u.hat('θ')) + ') ⇒ <strong>Mẫu</strong> (tính được từ dữ liệu!). Quy mô tổng thể ký hiệu ' + u.mi('N') + ', quy mô mẫu ký hiệu ' + u.mi('n') + '.</div>'
      },
      {
        num: 6, tag: 'supp', source: 'Bài tập nhận diện',
        title: 'Ví dụ phân biệt Parameter và Statistic từng bước',
        html: '<p><strong>Đề bài:</strong> Báo cáo ghi: <em>“Khảo sát 400 sinh viên trường X cho thấy chi tiêu trung bình là 3,5 triệu/tháng.”</em> Con số 3,5 triệu là tham số hay thống kê mẫu?</p>' +
              '<button class="btn btn-soft btn-sm js-toggle-hint" data-target="m4-hint" type="button">Hiện gợi ý</button>' +
              '<div id="m4-hint" class="hint-panel hidden">Số 3,5 triệu được tính từ tất cả sinh viên trường X hay chỉ từ một mẫu 400 bạn?</div>' +
              '<div class="worked-step"><div class="worked-step-num">1</div><div>Vì chỉ khảo sát 400 sinh viên (không phải toàn trường) → đây là <strong>Mẫu (Sample)</strong> với ' + u.mi('n = 400') + '.</div></div>' +
              '<div class="worked-step"><div class="worked-step-num">2</div><div>Do đó 3,5 triệu là <strong>Sample statistic</strong>, ký hiệu đúng là ' + u.mi(u.bar('x') + ' = 3.5') + ' (KHÔNG viết ' + u.mi('μ = 3.5') + '!).</div></div>'
      },
      {
        num: 7, tag: 'supp', source: 'Phân biệt dễ nhầm',
        title: 'Phân biệt: Điều tra toàn bộ (Census) vs Chọn mẫu (Sample)',
        html: '<div class="table-scroll"><table class="data-table"><thead><tr><th>Tiêu chí</th><th>Tổng thể (Census)</th><th>Mẫu (Sample)</th></tr></thead><tbody>' +
              '<tr><td>Phạm vi</td><td>Thu thập 100% đối tượng.</td><td>Thu thập một phần đại diện (' + u.mi('n &lt; N') + ').</td></tr>' +
              '<tr><td>Chi phí &amp; Thời gian</td><td>Rất tốn kém, đôi khi bất khả thi.</td><td>Nhanh, rẻ, khả thi nếu chọn mẫu ngẫu nhiên tốt.</td></tr>' +
              '<tr><td>Sai số lấy mẫu</td><td>Không có.</td><td>Có sai số lấy mẫu (đo bằng ' + u.mi('se(' + u.bar('x') + ')') + ').</td></tr>' +
              '</tbody></table></div>'
      },
      {
        num: 8, tag: 'supp', source: 'Ứng dụng thi cử',
        title: 'Cách nhận diện & tránh bẫy trong đề thi Module 4',
        html: '<ul><li>Đề hay hỏi: “Cặp ký hiệu nào biểu diễn độ lệch chuẩn tổng thể và độ lệch chuẩn mẫu?” → <strong>' + u.mi('σ') + ' và ' + u.mi('s') + '</strong> (đừng nhầm với ' + u.mi('σ<sup>2</sup>') + ' và ' + u.mi('s<sup>2</sup>') + '!).</li>' +
              '<li>Khi viết giả thuyết kiểm định ' + u.mi('H<sub>0</sub>') + ' (ở Module 11), ta LUÔN viết cho <strong>tham số tổng thể</strong> ' + u.mi('H<sub>0</sub>: μ = μ<sub>0</sub>') + ', tuyệt đối không bao giờ viết ' + u.mi('H<sub>0</sub>: ' + u.bar('x') + ' = μ<sub>0</sub>') + '!</li></ul>'
      }
    ],
    quizIds: ['q_m4_1', 'q_m4_2', 'q_m4_3']
  };
})();
