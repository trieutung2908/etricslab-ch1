/* =========================================================
   EtricsLab AI Tutor Engine
   - 5 modes: from_scratch, simple, step_by_step, qa, review
   - Socratic guard: never dumps final answer immediately in practice
   - Gap detection using live learner progress from localStorage
   - Optional safe backend proxy hook (NO API key in frontend!)
   ========================================================= */
(function () {
  window.Etrics = window.Etrics || {};

  var MODES = [
    { id: 'from_scratch', label: 'Học từ đầu', desc: 'Dành cho người mất gốc, giải thích nền tảng từng bước.' },
    { id: 'simple', label: 'Giải thích dễ hiểu', desc: 'Dùng ẩn dụ đời sống, không nhồi công thức khó.' },
    { id: 'step_by_step', label: 'Giải bài tập từng bước', desc: 'Gợi ý Socratic từng nấc, không đưa đáp án ngay.' },
    { id: 'qa', label: 'Hỏi đáp với AI', desc: 'Trả lời nhanh câu hỏi về Slide & kiến thức Chương 1.' },
    { id: 'review', label: 'Ôn tập kiến thức cũ', desc: 'Phát hiện lỗ hổng từ lịch sử làm bài & giao bài bổ sung.' }
  ];

  // Rich knowledge base mapped to Chapter 1 topics
  var KB = [
    {
      keys: ['kinh tế lượng', 'econometrics', 'môn gì', 'slide 7', 'slide 8'],
      moduleId: 'm1',
      scratch: 'Kinh tế lượng = Econo(mic) + Metric (measurement) — nghĩa là “Đo lường kinh tế” (Slide 7). Thay vì chỉ nói chung chung “giá tăng thì cầu giảm”, ta dùng 4 công cụ (Lý thuyết kinh tế, Mô hình, Thống kê, Phần mềm) biến Dữ liệu thành Báo cáo định lượng có con số cụ thể.',
      simple: 'Hãy coi Kinh tế lượng giống như chiếc nhiệt kế của bác sĩ kinh tế: bác sĩ không chỉ nói “bạn bị sốt”, mà phải đo chính xác “38,7°C” để kê đúng thuốc (chính sách)!',
      formula: 'Object: Quan hệ kinh tế/kinh doanh · Tool: Theory, Modelling, Statistics, Software · Input: Data ⇒ Output: Numerical report.',
      followUp: 'Theo bạn, nếu thiếu “Economic Theory” mà chỉ chạy số liệu trên máy tính thì có rủi ro gì?'
    },
    {
      keys: ['6 bước', 'empirical', 'thực nghiệm', 'keynes', 'sai số', 'u ', 'data 1', 'data 2', 'data 3', 'mpc'],
      moduleId: 'm2',
      scratch: 'Quy trình thực nghiệm Slide 9 gồm 6 bước: (1) Lý thuyết kinh tế → (2,3) Xây mô hình kinh tế lượng có sai số u → (3/4) Thu thập dữ liệu hợp lệ → (4) Ước lượng hệ số → (5) Kiểm định chẩn đoán (Diagnostic test) → (6) Phân tích, dự báo, ra quyết định. Nếu Bước 5 chưa đạt, quay ngược lại sửa Lý thuyết/Mô hình/Dữ liệu!',
      simple: 'Giống nấu ăn vậy: đọc công thức (lý thuyết) → lên tỷ lệ gia vị (mô hình) → đi chợ (dữ liệu) → nấu (ước lượng) → nếm thử (kiểm định). Nấu dở thì phải chỉnh công thức hoặc đổi nguyên liệu chứ không dọn lên bàn!',
      formula: 'Mô hình kinh tế lượng Keynes (Slide 11): C = β₀ + β₁Yᵈ + u, với β₀ > 0 và 0 < β₁ < 1.',
      followUp: 'Ở Slide 12, Data 2 cho C = −30 + 0.7Yᵈ + u₂. Theo bạn con số nào đang vi phạm lý thuyết Keynes?'
    },
    {
      keys: ['dữ liệu', 'cross', 'time series', 'pooled', 'panel', 'bảng', 'chéo', 'nominal', 'ordinal', 'binary', 'định tính', 'định lượng', 'discrete'],
      moduleId: 'm3',
      scratch: 'Nhớ 4 cấu trúc dữ liệu (Slide 15) bằng 2 câu hỏi: (1) Nhiều đối tượng tại 1 năm → Cross-sectional (GDPᵢ). (2) 1 đối tượng qua nhiều năm → Time series (GDPₜ). (3) Nhiều năm nhưng KHÁC nhóm đối tượng → Pooled cross-sectional. (4) Nhiều năm và CÙNG nhóm đối tượng → Panel/Longitudinal (GDPᵢₜ).',
      simple: 'Chụp ảnh lớp bạn đúng hôm khai giảng → Cross-sectional. Quay video riêng 1 bạn từ lớp 1 đến lớp 12 → Time series. Chụp ảnh đám đông phố đi bộ tuần này và tuần sau → Pooled. Chụp cả lớp bạn suốt 4 năm đại học → Panel!',
      formula: 'Chỉ số dưới chân: i = chéo, t = chuỗi thời gian, it = dữ liệu bảng (Panel: Balanced đủ năm, Unbalanced thiếu năm).',
      followUp: 'Theo bạn, bộ dữ liệu Firm.2019.HN (100 doanh nghiệp ở Hà Nội năm 2019) trên Slide 27 thuộc loại nào?'
    },
    {
      keys: ['tổng thể', 'mẫu', 'population', 'sample', 'parameter', 'statistic', 'μ', 'mu', 'x bar', 'x̄'],
      moduleId: 'm4',
      scratch: 'Tổng thể (Population) là TOÀN BỘ đối tượng cần nghiên cứu, có tham số cố định nhưng thường chưa biết (ký hiệu chữ Hy Lạp: μ, σ², σ, ρ). Mẫu (Sample) là phần nhỏ trích ra để tính toán (chữ Latin: x̄, s², s, R/r).',
      simple: 'Tổng thể là cả nồi phở khổng lồ, còn Mẫu là 1 thìa nước dùng bạn nếm thử. Không cần uống cạn cả nồi vẫn đoán được độ mặn nếu khuấy đều!',
      formula: 'Slide 17: Mean (μ / x̄) · Variance (σ² / s²) · SD (σ / s) · SE (— / se(x̄)) · Cov (Cov / Cov) · Correlation (ρ / R).',
      followUp: 'Trong kiểm định giả thuyết, ta viết H₀ cho tham số tổng thể μ hay trung bình mẫu x̄?'
    },
    {
      keys: ['mean', 'variance', 'phương sai', 'độ lệch chuẩn', 'standard deviation', 'standard error', 'sai số chuẩn', 'se(', 'n-1', 'n−1', 'bậc tự do'],
      moduleId: 'm5',
      scratch: 'Mean (x̄) là tâm dữ liệu. Variance (s²) đo bình phương độ lệch trung bình quanh x̄ (chia n − 1 để không chệch). Standard Deviation (s = √s²) đưa về đơn vị gốc đo độ phân tán từng cá nhân. Standard Error se(x̄) = s/√n đo độ dao động của CHÍNH con số trung bình x̄ khi đổi mẫu.',
      simple: 'SD cho biết “các bạn trong lớp điểm chênh nhau cỡ nào”. SE cho biết “con số điểm trung bình mình tính từ mẫu 25 bạn đáng tin cỡ nào so với cả trường”. Càng lấy mẫu to (n tăng), SE càng nhỏ!',
      formula: 's² = Σ(xᵢ − x̄)² / (n − 1)  |  s = √s²  |  se(x̄) = s / √n (Slide 21).',
      followUp: 'Nếu muốn SE giảm đi MỘT NỬA thì bạn phải tăng cỡ mẫu n lên gấp mấy lần?'
    },
    {
      keys: ['covariance', 'correlation', 'hiệp phương sai', 'tương quan', 'cov', 'cor', 'r =', 'nhân quả', 'causation'],
      moduleId: 'm6',
      scratch: 'Covariance đo chiều cùng biến thiên (+ hoặc −) nhưng bị ảnh hưởng bởi đơn vị đo. Correlation (r = Cov/(sₓ·sᵧ)) khử đơn vị, luôn nằm gọn trong [−1, +1] nên so sánh được cả chiều lẫn độ mạnh (Slide 18: 0.5 yếu/vừa, 0.8 mạnh, −0.5 âm, 0 không tương quan).',
      simple: 'Đừng bao giờ tin “r = −0.8 yếu hơn r = 0.5”! Dấu âm chỉ nói đi ngược chiều (như giá tăng – cầu giảm). Độ mạnh nhìn vào trị tuyệt đối |r|: |−0.8| = 0.8 mạnh hơn 0.5! Và nhớ: tương quan ≠ nhân quả.',
      formula: 'r = Cov(X, Y) / (sₓ · sᵧ)  ∈  [−1, 1]. Slide 24 R: cov = 13.75, cor = 0.2717 (dương yếu).',
      followUp: 'Nếu đổi đơn vị thu nhập từ triệu đồng sang nghìn đồng, Cov và r thay đổi thế nào?'
    },
    {
      keys: ['xác suất', 'probability', 'biến ngẫu nhiên', 'random variable', 'rời rạc', 'liên tục', 'f(x)', 'mật độ'],
      moduleId: 'm7',
      scratch: 'Biến ngẫu nhiên X (Slide 19) có 2 loại: Rời rạc (mỗi xᵢ ứng với xác suất pᵢ sao cho Σpᵢ = 1) và Liên tục (mô tả bằng hàm mật độ f(x), xác suất trên khoảng [a,b] là DIỆN TÍCH dưới đường cong).',
      simple: 'Rời rạc giống bậc cầu thang (đếm 0, 1, 2, 3 khách hàng). Liên tục giống con dốc trơn (như thu nhập 10.234... triệu): hỏi đúng 1 chấm thì xác suất = 0, phải hỏi trong một khoảng!',
      formula: 'Rời rạc: Σpᵢ = 1 (pᵢ ≥ 0) · Liên tục: diện tích toàn bộ dưới f(x) = 1.',
      followUp: 'Bạn có biết vì sao hàm mật độ f(x) tại một điểm đôi khi có thể lớn hơn 1 không?'
    },
    {
      keys: ['kỳ vọng', 'expected', 'e(x)', 'phân phối chuẩn', 'normal', 'n(', 'chuông', '68', '95', 'var(x)'],
      moduleId: 'm8',
      scratch: 'Kỳ vọng E(X) = μ_X là trung bình có trọng số xác suất (Slide 19). Phương sai Var(X) = σ²_X đo độ phân tán quanh kỳ vọng. Phân phối chuẩn X ~ N(μ, σ²) có dạng hình chuông đối xứng; hãy đặc biệt cẩn thận: SỐ THỨ HAI là phương sai σ², KHÔNG phải độ lệch chuẩn σ!',
      simple: 'Trong X ~ N(50, 16), 50 là tâm chuông còn 16 là σ² → độ lệch chuẩn thực sự là √16 = 4. Khoảng ±1.96σ chiếm 95% diện tích — đó chính là số 1.96 thần thánh trong khoảng tin cậy mẫu lớn!',
      formula: 'E(aX+b) = aE(X)+b · Var(aX+b) = a²Var(X) · Z = (X−μ)/σ ~ N(0,1).',
      followUp: 'Nếu Y = 2X + 10 và Var(X) = 5, bạn thử tính xem Var(Y) bằng bao nhiêu?'
    },
    {
      keys: ['estimator', 'estimate', 'ước lượng', 'unbiased', 'không chệch', 'efficient', 'hiệu quả', 'chệch', 'biased', 'bia bắn', 'θ'],
      moduleId: 'm9',
      scratch: 'Estimator là công thức/quy tắc (biến ngẫu nhiên). Estimate (θ̂) là con số cụ thể tính ra từ 1 mẫu. Theo Slide 20, muốn là Best estimator phải qua 2 vòng: Vòng 1 Unbiased: E(θ̂) = θ. Vòng 2 Efficient: trong số những ước lượng KHÔNG chệch, chọn cái có Var nhỏ nhất!',
      simple: 'Tưởng tượng bắn cung (Slide 20): Biased là bắn chụm ở góc xa tâm. Unbiased kém hiệu quả là bắn quanh tâm nhưng tản mác. Efficient là vừa trung tâm vừa chụm sát hồng tâm!',
      formula: 'Unbiased: E(θ̂) = θ  ·  Efficient: min Var(θ̂) trong nhóm Unbiased.',
      followUp: 'Có 2 ước lượng cho θ = 10: A (E=10, Var=5) và B (E=12, Var=0.5). Bạn chọn cái nào và vì sao?'
    },
    {
      keys: ['khoảng tin cậy', 'confidence', 'ci', '1-α', '1−α', 'biên sai số', 'cận trên', 'cận dưới'],
      moduleId: 'm10',
      scratch: 'Khoảng tin cậy (1 − α) cho μ (Slide 21): x̄ ± t_{(n−1), α/2} · (s / √n). Nó giúp bao phủ tham số tổng thể μ thay vì chỉ đưa 1 con số x̄ đơn lẻ. Độ tin cậy tăng (90% → 99%) thì khoảng rộng hơn; cỡ mẫu n tăng thì khoảng hẹp hơn.',
      simple: 'Khoảng tin cậy giống như quăng chiếc lưới bắt cá (μ): quăng càng rộng (99%) càng dễ dính nhưng kém sắc nét. Lưu ý: 95% nói về ĐỘ TIN CỦA PHƯƠNG PHÁP lập khoảng, KHÔNG phải 95% dân số nằm trong khoảng!',
      formula: 'x̄ ± t_{(n−1), α/2} · se(x̄)  =  x̄ ± t_{(n−1), α/2} · (s / √n).',
      followUp: 'Nếu khoảng tin cậy 95% là [10 ; 14], liệu ta có bác bỏ giả thuyết H₀: μ = 16 ở mức 5% không?'
    },
    {
      keys: ['kiểm định', 'hypothesis', 'p-value', 'pvalue', 'h0', 'h₀', 'h1', 'h₁', 'bác bỏ', 'reject', 'critical', 't.test', '0.02', '0.03', '0.13', '0.3496', 'α', 'alpha', 'mức ý nghĩa'],
      moduleId: 'm11',
      scratch: 'Khung kiểm định (Slide 22–23): Lập H₀ (luôn mang dấu = cho tham số μ) và H₁ (≠, >, <). Chọn mức ý nghĩa α (thường 5%). Ra quyết định bằng Miền bác bỏ (t ∈ Reject region ⇒ Reject H₀) hoặc P-value (P-value < α ⇒ Reject H₀; P-value ≥ α ⇒ Not reject H₀).',
      simple: 'Câu thần chú cứu mạng: “P bé thì Bác (bỏ H₀), P lớn thì Tha (chưa bác bỏ H₀)!” Giống phiên tòa: P-value nhỏ nghĩa là nếu bị cáo vô tội (H₀ đúng) thì bằng chứng này quá khó tin → bác bỏ H₀! Không bao giờ viết “Chấp nhận H₀ 100%”.',
      formula: 't_qs = (x̄ − μ₀) / (s / √n) · df = n − 1 · P-value < α ⇒ Reject H₀.',
      followUp: 'Ở Slide 23, Example 1.1(c) có P-value = 0.13 ở α = 5%. Bạn thử tự kết luận xem bác bỏ hay chưa bác bỏ H₀?'
    },
    {
      keys: ['vhlss', 'firm', 'wooldridge', 'assignment', 'ôn thi', 'đề thi', 'nguồn dữ liệu', 'gso', 'fred'],
      moduleId: 'm12',
      scratch: 'Module 12 tổng hợp toàn bộ 29 slide: VHLSS (Slide 25: Mean, Variance, Normality test 5%, Correlation), Bài tập Wooldridge trang 15 (1–4) & trang 16 (C1, C2, C4, C5), Assignment (Slide 26: Question, Model, Data), Firm.2019.HN (Slide 27) và Nguồn dữ liệu GSO/IMF/WB/FRED (Slide 28).',
      simple: 'Để đạt 7–8+ điểm Chương 1, chỉ cần nắm chắc 4 mảng hay thi nhất: (1) Phân loại 4 cấu trúc dữ liệu, (2) Ký hiệu tổng thể vs mẫu + SD vs SE, (3) X ~ N(μ, σ²) & Unbiased/Efficient, (4) Khoảng tin cậy + P-value + đọc output R!',
      formula: 'Mọi kiểm định: P < α ⇒ Reject H₀ · Mọi phương sai mẫu: chia (n−1) · Mọi SE: s/√n.',
      followUp: 'Bạn muốn mình kiểm tra lỗ hổng kiến thức hiện tại của bạn từ dữ liệu làm bài không?'
    }
  ];

  function isDirectAnswerRequest(text) {
    var lower = text.toLowerCase();
    return /đáp án|bằng mấy|ra bao nhiêu|giải luôn|cho kết quả|chọn câu nào|a, b, c hay d|giải hộ/i.test(lower);
  }

  function findBestTopic(text, contextModuleId) {
    var lower = text.toLowerCase();
    var best = null, bestScore = 0;
    KB.forEach(function (item) {
      var score = 0;
      item.keys.forEach(function (k) {
        if (lower.indexOf(k) !== -1) score += k.length > 3 ? 2 : 1;
      });
      if (contextModuleId && item.moduleId === contextModuleId) score += 0.5;
      if (score > bestScore) { bestScore = score; best = item; }
    });
    if (!best && contextModuleId) {
      best = KB.find(function (item) { return item.moduleId === contextModuleId; }) || KB[0];
    }
    return best;
  }

  function buildGapReviewReply() {
    var sum = window.Etrics.store.getOverallSummary();
    var mods = window.Etrics.curriculum.modules;
    var lines = [];
    lines.push('<strong>📊 Phân tích lỗ hổng kiến thức của bạn (từ dữ liệu thực tế):</strong>');
    lines.push('• Bài đã đọc: <strong>' + sum.readCount + '/' + sum.totalModules + '</strong> · Đã làm bài kiểm tra đạt: <strong>' + sum.passedCount + '/' + sum.totalModules + '</strong> · Đã luyện: <strong>' + sum.totalPracticed + ' câu</strong>.');

    if (sum.weakModules.length > 0) {
      var weakNames = sum.weakModules.map(function (w) {
        var m = mods.find(function (x) { return x.id === w.moduleId; });
        return '<strong>M' + m.num + ': ' + m.titleVi + '</strong>' + (w.combinedScore !== null ? ' (' + w.combinedScore + '%)' : '');
      });
      lines.push('• 🔴 <strong>Chủ đề đang yếu cần ưu tiên:</strong> ' + weakNames.join(', ') + '.');
      var target = sum.weakModules[0].moduleId;
      var q = window.Etrics.questions.getModuleQuiz(target)[0];
      if (q) {
        lines.push('<div class="callout callout-info" style="margin-top:8px"><strong>Bài tập mini gợi ý ngay cho bạn (' + target.toUpperCase() + '):</strong><br/>' + q.prompt + '<br/><span class="small muted">Gợi ý: Thử suy nghĩ câu trả lời và gõ ra đây, mình sẽ hướng dẫn từng bước chứ chưa đưa đáp án ngay!</span></div>');
      }
    } else if (sum.openWrongCount > 0) {
      var wq = window.Etrics.store.getState().wrongQueue.find(function (x) { return !x.resolved; });
      lines.push('• 🟡 Bạn hiện còn <strong>' + sum.openWrongCount + ' câu làm sai</strong> chưa ôn lại trong Flashcards.');
      if (wq) lines.push('<div class="callout callout-supp" style="margin-top:8px"><strong>Câu cần ôn lại (' + wq.moduleId.toUpperCase() + '):</strong> ' + wq.prompt + '<br/><span class="small">Bạn còn nhớ tại sao lần trước mình chọn chưa đúng không?</span></div>');
    } else if (sum.totalPracticed === 0) {
      lines.push('• Bạn chưa làm bài kiểm tra hay luyện tập nào nên hệ thống chưa phát hiện được lỗ hổng. Hãy bắt đầu với <a href="#lesson/m1">Module 1</a> hoặc làm vài câu trắc nghiệm ở <a href="#practice">trang Luyện tập</a> nhé!');
    } else {
      lines.push('• 🟢 Tuyệt vời! Hiện không có chủ đề nào dưới ngưỡng 60%. Hãy thử tăng độ khó lên <strong>Level 3</strong> hoặc vào phòng <a href="#exam">Thi thử Chương 1</a>!');
    }
    return lines.join('<br/>');
  }

  function generateLocalReply(userText, mode, contextModuleId) {
    var esc = window.Etrics.util.esc;
    if (mode === 'review' || /lỗ hổng|phần yếu|ôn tập|yếu ở đâu|tiến độ/i.test(userText)) {
      return buildGapReviewReply();
    }

    var topic = findBestTopic(userText, contextModuleId);
    var askingAnswer = isDirectAnswerRequest(userText);

    // Socratic Guard — never dump direct answers when student is practicing / asking for solution!
    if (askingAnswer || mode === 'step_by_step') {
      var modObj = topic ? window.Etrics.curriculum.modules.find(function (m) { return m.id === topic.moduleId; }) : null;
      var header = askingAnswer
        ? '<strong>🧭 Mình sẽ gợi ý để bạn tự tìm đáp án (không đưa thẳng kết quả nhé!):</strong>'
        : '<strong>🪜 Hướng dẫn từng bước' + (modObj ? ' — M' + modObj.num + ': ' + modObj.titleVi : '') + '</strong>';
      var hintSteps = [
        '<strong>Bước 1 — Đọc kỹ đề &amp; xác định biến:</strong> Đề đang cho sẵn những con số nào (n, x̄, s, s², Cov, P-value, α...)? Cẩn thận bẫy <em>phương sai vs độ lệch chuẩn</em> và <em>mẫu vs tổng thể</em>.',
        '<strong>Bước 2 — Chọn đúng công thức:</strong> ' + (topic ? '<code>' + esc(topic.formula) + '</code>' : 'Kiểm tra lại công thức ở thanh công thức của Module.'),
        '<strong>Bước 3 — Kiểm tra tính hợp lý:</strong> Nếu tính r thì phải ∈ [−1,1]; nếu tính s² mẫu thì chia (n−1); nếu kết luận P-value thì nhớ so với α = 0.05.',
        '<strong>Câu hỏi nhỏ cho bạn:</strong> ' + (topic ? topic.followUp : 'Bạn đã làm tới bước nào rồi? Gõ phép tính của bạn ra để mình kiểm tra lỗi sai nhé!')
      ];
      return header + '<br/><br/>' + hintSteps.join('<br/>');
    }

    if (!topic) {
      return 'Mình hiểu bạn đang hỏi: “<em>' + esc(userText) + '</em>”. Bạn có thể chọn một Module ở cột bên trái (từ M1 đến M12) hoặc thử hỏi cụ thể hơn về: <em>Econometrics, 6 bước thực nghiệm, Panel vs Pooled, SD vs SE, Correlation, Phân phối chuẩn N(μ, σ²), Unbiased/Efficient, Khoảng tin cậy, hay P-value</em> nhé!';
    }

    var mod = window.Etrics.curriculum.modules.find(function (m) { return m.id === topic.moduleId; });
    var tag = mod ? '<div class="small" style="opacity:0.8;margin-bottom:6px">📘 Liên quan: <strong>Module ' + mod.num + ' — ' + mod.titleVi + '</strong> (' + mod.slides + ')</div>' : '';

    if (mode === 'simple') {
      return tag + '<p><strong>Giải thích siêu dễ hiểu:</strong> ' + topic.simple + '</p>' +
             '<p class="small muted">👉 <em>Thử tự kiểm tra:</em> ' + topic.followUp + '</p>';
    }
    if (mode === 'from_scratch') {
      return tag + '<p><strong>1. Hiểu từ con số 0:</strong> ' + topic.scratch + '</p>' +
             '<p><strong>2. Ví dụ đời thường:</strong> ' + topic.simple + '</p>' +
             '<div class="callout callout-info" style="margin:8px 0;padding:8px 11px"><strong>Công thức / Quy tắc chốt:</strong> ' + topic.formula + '</div>' +
             '<p class="small">💡 <strong>Gợi ý tiếp:</strong> ' + topic.followUp + ' — Hoặc nhấn <a href="#lesson/' + topic.moduleId + '">mở bài giảng Module ' + (mod ? mod.num : '') + '</a> để xem đủ 9 bước.</p>';
    }
    // qa default
    return tag + '<p>' + topic.scratch + '</p>' +
           '<p class="small"><strong>Ví dụ nhớ nhanh:</strong> ' + topic.simple + '</p>' +
           '<p class="small"><strong>Chốt công thức:</strong> ' + topic.formula + '</p>' +
           '<p class="small muted">Bạn có muốn mình lấy thêm ví dụ đơn giản hơn hay chuyển sang <em>Giải bài tập từng bước</em> không?</p>';
  }

  async function askTutor(userText, mode, contextModuleId) {
    var proxyUrl = (window.Etrics.store.getState().aiConfig.proxyUrl || '').trim();
    if (proxyUrl) {
      // Safe optional server-side LLM proxy integration — NO API key in frontend!
      try {
        var res = await fetch(proxyUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            message: userText,
            mode: mode,
            moduleId: contextModuleId,
            summary: window.Etrics.store.getOverallSummary()
          })
        });
        if (!res.ok) throw new Error('HTTP ' + res.status);
        var data = await res.json();
        if (data && data.reply) return { html: window.Etrics.util.esc(data.reply).replace(/\n/g, '<br/>'), source: 'proxy' };
      } catch (err) {
        return {
          html: '<div class="callout callout-danger" style="margin:0 0 8px">Không kết nối được backend AI proxy (' + window.Etrics.util.esc(err.message) + '). Đã tự động chuyển sang AI Gia sư nội bộ Chapter 1!</div>' +
                generateLocalReply(userText, mode, contextModuleId),
          source: 'local_fallback'
        };
      }
    }
    return { html: generateLocalReply(userText, mode, contextModuleId), source: 'local' };
  }

  window.Etrics.tutor = {
    modes: MODES,
    ask: askTutor,
    getGapSummaryHtml: buildGapReviewReply
  };
})();
