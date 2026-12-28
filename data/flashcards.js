/* =========================================================
   EtricsLab Flashcards & Common Mistakes Bank
   - English-Vietnamese Terminology Deck
   - Formulas Deck
   - Common Mistakes Checklist (Chapter 1)
   ========================================================= */
(function () {
  window.Etrics = window.Etrics || {};

  var terms = [
    { id: 't1', moduleId: 'm1', deck: 'terms', front: 'Econometrics', sub: 'Slide 7', back: 'Kinh tế lượng = Econo(mic) + Metric (measurement). Ứng dụng toán và thống kê để đo lường, kiểm định lý thuyết kinh tế.' },
    { id: 't2', moduleId: 'm1', deck: 'terms', front: 'Causality relationship', sub: 'Slide 8', back: 'Quan hệ nhân quả — biến nguyên nhân thật sự tác động làm thay đổi biến kết quả.' },
    { id: 't3', moduleId: 'm2', deck: 'terms', front: 'Empirical steps', sub: 'Slide 9', back: 'Các bước nghiên cứu thực nghiệm (6 bước: Theory → Model → Data → Estimate → Diagnostic test → Analyze/Predict).' },
    { id: 't4', moduleId: 'm2', deck: 'terms', front: 'Error term (u)', sub: 'Slide 11', back: 'Sai số ngẫu nhiên / nhiễu. Đại diện cho mọi yếu tố khác ngoài biến trong mô hình nhưng có tác động lên biến phụ thuộc.' },
    { id: 't5', moduleId: 'm2', deck: 'terms', front: 'Disposable Income (Yᵈ)', sub: 'Slide 11', back: 'Thu nhập khả dụng (thu nhập còn lại sau thuế, dùng để chi tiêu C hoặc tiết kiệm).' },
    { id: 't6', moduleId: 'm2', deck: 'terms', front: 'Diagnostic test', sub: 'Slide 13', back: 'Kiểm định chẩn đoán — dùng phương pháp thống kê kiểm tra độ tốt của mô hình ước lượng.' },
    { id: 't7', moduleId: 'm3', deck: 'terms', front: 'Primary vs Secondary data', sub: 'Slide 14', back: 'Sơ cấp (tự khảo sát/bảng hỏi) vs Thứ cấp (dùng dữ liệu đã được bên khác công bố như GSO, World Bank).' },
    { id: 't8', moduleId: 'm3', deck: 'terms', front: 'Observational vs Experimental data', sub: 'Slide 14', back: 'Dữ liệu quan sát (ghi nhận tự nhiên ngoài đời) vs Dữ liệu thực nghiệm (kiểm soát điều kiện thí nghiệm).' },
    { id: 't9', moduleId: 'm3', deck: 'terms', front: 'Cross-sectional data (i)', sub: 'Slide 15', back: 'Dữ liệu chéo: nhiều đối tượng tại CÙNG 1 thời điểm (VD: GDP các nước Đông Nam Á năm 2020).' },
    { id: 't10', moduleId: 'm3', deck: 'terms', front: 'Time series data (t)', sub: 'Slide 15', back: 'Dữ liệu chuỗi thời gian: 1 đối tượng qua nhiều thời điểm (VD: GDP Việt Nam 1990–2020).' },
    { id: 't11', moduleId: 'm3', deck: 'terms', front: 'Pooled cross-sectional data', sub: 'Slide 15', back: 'Dữ liệu chéo gộp: nhiều đợt chéo ở các năm khác nhau nhưng KHÁC nhóm đối tượng.' },
    { id: 't12', moduleId: 'm3', deck: 'terms', front: 'Panel / Longitudinal data (it)', sub: 'Slide 15', back: 'Dữ liệu bảng: CÙNG nhóm đối tượng theo dõi qua nhiều năm (có Balanced và Unbalanced).' },
    { id: 't13', moduleId: 'm3', deck: 'terms', front: 'Nominal / Ordinal / Binary', sub: 'Slide 16', back: '3 loại biến định tính: Danh nghĩa (không thứ tự), Thứ bậc (có thứ tự), Nhị phân (chỉ 2 giá trị Y/N, Nam/Nữ).' },
    { id: 't14', moduleId: 'm4', deck: 'terms', front: 'Population parameter vs Sample statistic', sub: 'Slide 17', back: 'Tham số tổng thể (chữ Hy Lạp: μ, σ², σ, ρ — cố định, chưa biết) vs Thống kê mẫu (chữ Latin: x̄, s², s, R — tính từ mẫu).' },
    { id: 't15', moduleId: 'm5', deck: 'terms', front: 'Standard Error — se(x̄)', sub: 'Slide 17, 21', back: 'Sai số chuẩn của trung bình mẫu: s/√n. Đo độ dao động của x̄ giữa các mẫu khác nhau (giảm khi n tăng).' },
    { id: 't16', moduleId: 'm6', deck: 'terms', front: 'Covariance vs Correlation', sub: 'Slide 17–18', back: 'Cov đo chiều cùng biến thiên (phụ thuộc đơn vị); Correlation r chuẩn hóa trong [−1, 1] đo cả chiều lẫn độ mạnh.' },
    { id: 't17', moduleId: 'm7', deck: 'terms', front: 'Random variable (X)', sub: 'Slide 19', back: 'Biến ngẫu nhiên: đại lượng số nhận giá trị phụ thuộc vào kết quả ngẫu nhiên (rời rạc hoặc liên tục).' },
    { id: 't18', moduleId: 'm8', deck: 'terms', front: 'Expected value E(X)', sub: 'Slide 19', back: 'Kỳ vọng toán (= μ_X): giá trị trung bình dài hạn có trọng số xác suất.' },
    { id: 't19', moduleId: 'm9', deck: 'terms', front: 'Estimator vs Estimate', sub: 'Slide 20', back: 'Estimator là công thức/quy tắc (biến ngẫu nhiên); Estimate (θ̂) là con số cụ thể từ 1 mẫu dữ liệu.' },
    { id: 't20', moduleId: 'm9', deck: 'terms', front: 'Unbiased & Efficient', sub: 'Slide 20', back: 'Unbiased: E(θ̂) = θ. Efficient: phương sai nhỏ nhất trong nhóm các ước lượng không chệch → Best estimator.' },
    { id: 't21', moduleId: 'm10', deck: 'terms', front: 'Confidence level (1 − α)', sub: 'Slide 21', back: 'Độ tin cậy (thường 95%, tương ứng α = 5%). Tỷ lệ các khoảng chứa tham số thật μ nếu lấy mẫu lặp lại nhiều lần.' },
    { id: 't22', moduleId: 'm11', deck: 'terms', front: 'Null (H₀) vs Alternative (H₁)', sub: 'Slide 22', back: 'H₀ là giả thuyết mặc định luôn có dấu = (μ = μ₀). H₁ là điều muốn chứng minh (≠, >, <).' },
    { id: 't23', moduleId: 'm11', deck: 'terms', front: 'Significance level (α)', sub: 'Slide 22', back: 'Mức ý nghĩa (thường α = 5%) — ngưỡng xác suất tối đa chấp nhận bác bỏ nhầm H₀ đúng.' },
    { id: 't24', moduleId: 'm11', deck: 'terms', front: 'P-value', sub: 'Slide 23', back: 'Nếu P-value < α ⇒ Bác bỏ H₀ (Reject H₀). Nếu P-value ≥ α ⇒ Không bác bỏ H₀ (Not reject H₀).' }
  ];

  var formulas = [
    { id: 'f1', moduleId: 'm2', deck: 'formulas', front: 'Mô hình tiêu dùng Keynes (Kinh tế lượng)', sub: 'Slide 11', back: 'C = β₀ + β₁Yᵈ + u  (β₀ > 0 ; 0 < β₁ < 1). Nhớ: luôn có sai số ngẫu nhiên u!' },
    { id: 'f2', moduleId: 'm5', deck: 'formulas', front: 'Phương sai mẫu s²', sub: 'Bổ trợ nền tảng', back: 's² = [1 / (n − 1)] · Σ(xᵢ − x̄)². Nhớ chia (n − 1), KHÔNG chia n!' },
    { id: 'f3', moduleId: 'm5', deck: 'formulas', front: 'Độ lệch chuẩn mẫu s & Sai số chuẩn se(x̄)', sub: 'Slide 21 + Bổ trợ', back: 's = √s²  |  se(x̄) = s / √n. Muốn SE giảm 2 lần phải tăng n gấp 4 lần!' },
    { id: 'f4', moduleId: 'm6', deck: 'formulas', front: 'Hệ số tương quan mẫu r', sub: 'Bổ trợ cho Slide 17', back: 'r = Cov(X, Y) / (sₓ · sᵧ). Luôn có −1 ≤ r ≤ 1, không có đơn vị đo.' },
    { id: 'f5', moduleId: 'm7', deck: 'formulas', front: 'Điều kiện phân phối rời rạc', sub: 'Slide 19', back: 'Σ pᵢ = 1 (với pᵢ ≥ 0).' },
    { id: 'f6', moduleId: 'm8', deck: 'formulas', front: 'Kỳ vọng & Phương sai tuyến tính', sub: 'Bổ trợ cho Slide 19', back: 'E(aX + b) = aE(X) + b  |  Var(aX + b) = a² · Var(X) (b biến mất!).' },
    { id: 'f7', moduleId: 'm8', deck: 'formulas', front: 'Phân phối chuẩn X ~ N(μ, σ²)', sub: 'Slide 19', back: 'Số thứ 2 là PHƯƠNG SAI σ² (muốn SD phải lấy căn!). Chuẩn hóa: Z = (X − μ)/σ ~ N(0, 1).' },
    { id: 'f8', moduleId: 'm9', deck: 'formulas', front: 'Điều kiện không chệch (Unbiased)', sub: 'Slide 20', back: 'E(θ̂) = θ. Trong các estimator không chệch, cái có Var nhỏ nhất là Efficient (Best estimator).' },
    { id: 'f9', moduleId: 'm10', deck: 'formulas', front: 'Khoảng tin cậy (1 − α) cho μ', sub: 'Slide 21', back: 'x̄ ± t_{(n−1), α/2} · (s / √n). Mẫu lớn n → ∞, 95% thì t ≈ z = 1.96.' },
    { id: 'f10', moduleId: 'm11', deck: 'formulas', front: 'Thống kê kiểm định t (1 mẫu)', sub: 'Bổ trợ cho Slide 22', back: 't_qs = (x̄ − μ₀) / (s / √n) với bậc tự do df = n − 1.' },
    { id: 'f11', moduleId: 'm11', deck: 'formulas', front: 'Quy tắc quyết định P-value', sub: 'Slide 23', back: 'P-value < α ⇒ Reject H₀  |  P-value ≥ α ⇒ Not reject H₀.' }
  ];

  var commonMistakes = [
    { moduleId: 'm2', title: 'Đánh giá mô hình chỉ nhìn dấu, quên độ lớn', detail: 'Ở Data 1 trên Slide 12 (C = 120 + 1.2Yᵈ), cả hai số đều dương nhưng MPC = 1.2 > 1 vẫn vi phạm lý thuyết Keynes!' },
    { moduleId: 'm3', title: 'Nhầm Pooled Cross-Sectional với Panel Data', detail: 'Luôn hỏi: "Các năm sau có khảo sát lại ĐÚNG những người/nước/công ty cũ không?" — Có → Panel; Không → Pooled.' },
    { moduleId: 'm4', title: 'Viết giả thuyết H₀ bằng x̄ thay vì μ', detail: 'Kiểm định luôn suy diễn cho tham số TỔNG THỂ (H₀: μ = μ₀), tuyệt đối không viết H₀: x̄ = μ₀.' },
    { moduleId: 'm5', title: 'Chia n thay vì (n−1) và quên √n trong SE', detail: 'Phương sai mẫu s² phải chia (n−1); sai số chuẩn phải là s/√n chứ không phải s/n hay s²/√n.' },
    { moduleId: 'm6', title: 'Nghĩ rằng r = −0.8 yếu hơn r = 0.5', detail: 'So độ MẠNH phải dùng giá trị tuyệt đối |r|: |−0.8| = 0.8 > 0.5!' },
    { moduleId: 'm6', title: 'Đánh đồng Correlation với Causation', detail: 'Tương quan cao chỉ nói 2 biến đi cùng nhau, có thể do biến thứ 3 gây nhiễu hoặc trùng hợp.' },
    { moduleId: 'm8', title: 'Đọc N(10, 25) thành độ lệch chuẩn σ = 25', detail: 'Số thứ 2 là phương sai σ² = 25 ⇒ độ lệch chuẩn σ = √25 = 5!' },
    { moduleId: 'm9', title: 'Chọn estimator bị chệch chỉ vì Var nhỏ nhất', detail: 'Tiêu chí Slide 20: Phải lọc Unbiased (E = θ) TRƯỚC, rồi mới chọn Var nhỏ nhất!' },
    { moduleId: 'm10', title: 'Diễn giải sai khoảng tin cậy 95%', detail: 'Không phải "95% cá nhân nằm trong khoảng" mà là "95% khoảng lập theo cách này chứa trung bình tổng thể μ".' },
    { moduleId: 'm11', title: 'Kết luận ngược P-value hoặc nói "Chấp nhận H₀ 100%"', detail: 'P < α mới bác bỏ H₀. Khi P ≥ α chỉ viết "Chưa/Không bác bỏ H₀".' }
  ];

  window.Etrics.flashcards = {
    terms: terms,
    formulas: formulas,
    all: terms.concat(formulas),
    commonMistakes: commonMistakes
  };
})();
