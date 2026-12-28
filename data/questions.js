/* =========================================================
   EtricsLab Question Bank — Chapter 1 (Modules 1 to 12)
   A. MCQ (4 options + full right/wrong explanations per option)
   B. Calculation (static + DYNAMIC variant generators + error diagnosis)
   C. Essay (rubric-evaluated arguments + sample model answers)
   ========================================================= */
(function () {
  window.Etrics = window.Etrics || {};

  var mcq = [
    /* --- Module 1 --- */
    {
      id: 'q_m1_1', moduleId: 'm1', level: 1, type: 'mcq',
      prompt: 'Theo Slide 7, từ “Econometrics” được ghép từ hai thành phần nào và mang ý nghĩa cốt lõi gì?',
      options: [
        'Econo(mic) + Metric (measurement) — đo lường các mối quan hệ kinh tế.',
        'Econo(my) + Matrix — chỉ nghiên cứu phép nhân ma trận trong tài chính.',
        'Econo(mic) + Theory — chỉ xây dựng giả thuyết kinh tế mà không dùng dữ liệu.',
        'Econo(mic) + Software — chỉ hướng dẫn lập trình phần mềm Eviews và R.'
      ],
      answer: 0,
      whyCorrect: 'Slide 7 định nghĩa trực tiếp: Econometrics = Econo(mic) + Metric (measurement), tức áp dụng kỹ thuật thống kê & toán học để đánh giá và kiểm định lý thuyết kinh tế.',
      whyWrong: [
        '',
        'Sai vì “metric” nghĩa là đo lường (measurement), không phải “matrix” (ma trận).',
        'Sai vì Kinh tế lượng bắt buộc phải kết hợp dữ liệu thực tế và thống kê để kiểm chứng lý thuyết.',
        'Sai vì phần mềm (Eviews, R, Excel, Python) chỉ là một trong 4 công cụ hỗ trợ, không phải toàn bộ bản chất môn học.'
      ]
    },
    {
      id: 'q_m1_2', moduleId: 'm1', level: 1, type: 'mcq',
      prompt: 'Theo Slide 8, đâu là 4 công cụ (Tool) của Kinh tế lượng?',
      options: [
        'Economic Theory, Modelling, Statistics, Software.',
        'Accounting, Auditing, Marketing, Finance.',
        'Questionnaire, Interview, Census, Debate.',
        'GDP, CPI, Unemployment, Exchange Rate.'
      ],
      answer: 0,
      whyCorrect: 'Slide 8 liệt kê chính xác 4 công cụ: Economic Theory (Lý thuyết kinh tế), Modelling (Mô hình hóa), Statistics (Thống kê), Software (Phần mềm).',
      whyWrong: [
        '',
        'Sai — đây là các phân ngành quản trị/tài chính, không phải công cụ phân tích trên Slide 8.',
        'Sai — đây là một số phương pháp thu thập thông tin, thiếu lý thuyết, mô hình và phần mềm.',
        'Sai — đây là các biến số kinh tế vĩ mô (đối tượng nghiên cứu), không phải công cụ.'
      ]
    },
    {
      id: 'q_m1_3', moduleId: 'm1', level: 2, type: 'mcq',
      prompt: 'Một nhà nghiên cứu nói: “Kinh tế lượng chỉ cần nạp số liệu vào máy tính là xong, không cần lý thuyết kinh tế.” Nhận định này đúng hay sai theo Slide 7–8?',
      options: [
        'Sai — thiếu lý thuyết kinh tế thì không xác định được quan hệ nhân quả/được giải thích và mô hình để kiểm định.',
        'Đúng — vì phần mềm hiện đại tự suy ra toàn bộ lý thuyết kinh tế.',
        'Đúng — vì Input là Data nên chỉ cần Output là bất kỳ con số nào.',
        'Chỉ đúng khi dùng R hoặc Python thay vì Eviews.'
      ],
      answer: 0,
      whyCorrect: 'Slide 7–8 nhấn mạnh Economic Theory là công cụ bắt buộc để định hướng mô hình và giải thích quan hệ nhân quả (causality/explained relationship).',
      whyWrong: [
        '',
        'Sai — phần mềm chỉ tính toán con số, không tự hiểu cơ chế kinh tế phía sau.',
        'Sai — số liệu chạy không có lý thuyết có thể tạo ra “tương quan giả” vô nghĩa.',
        'Sai — đổi phần mềm không thay đổi nguyên lý của Kinh tế lượng.'
      ]
    },

    /* --- Module 2 --- */
    {
      id: 'q_m2_1', moduleId: 'm2', level: 1, type: 'mcq',
      prompt: 'Trong hàm tiêu dùng Keynes trên Slide 11, điều gì biến “mô hình kinh tế” thành “mô hình kinh tế lượng”?',
      options: [
        'Thêm thành phần sai số ngẫu nhiên u vào phương trình: C = β₀ + β₁Yᵈ + u.',
        'Đổi ký hiệu biến C thành chữ Y.',
        'Bỏ hoàn toàn điều kiện β₀ > 0 và 0 < β₁ < 1.',
        'Loại bỏ biến thu nhập khả dụng Yᵈ ra khỏi phương trình.'
      ],
      answer: 0,
      whyCorrect: 'Slide 11 ghi rõ: Econometric model = Economic model (Variable, coefficient) + Errors (u).',
      whyWrong: [
        '',
        'Sai — đổi tên ký hiệu không làm thay đổi bản chất tất định của mô hình kinh tế.',
        'Sai — các điều kiện dấu và độ lớn từ lý thuyết Keynes vẫn được giữ để kiểm chứng kết quả ước lượng.',
        'Sai — bỏ biến giải thích thì mất luôn quan hệ kinh tế cần đo.'
      ]
    },
    {
      id: 'q_m2_2', moduleId: 'm2', level: 2, type: 'mcq',
      prompt: 'Theo Slide 12 (mô hình Keynes C = β₁ + β₂Yᵈ + u với β₁ > 0, 0 < β₂ < 1), kết quả ước lượng nào phù hợp lý thuyết nhất?',
      options: [
        'Data 3: C = 80 + 0.6Yᵈ + u₃',
        'Data 1: C = 120 + 1.2Yᵈ + u₁',
        'Data 2: C = −30 + 0.7Yᵈ + u₂',
        'Cả Data 1 và Data 2 đều phù hợp hoàn toàn.'
      ],
      answer: 0,
      whyCorrect: 'Data 3 có β̂₁ = 80 > 0 (chi tiêu tự định dương) và β̂₂ = 0.6 nằm trong (0, 1), thỏa mãn trọn vẹn lý thuyết Keynes.',
      whyWrong: [
        '',
        'Sai vì β̂₂ = 1.2 > 1, vi phạm giả thuyết Keynes 0 < β₂ < 1 (tăng 1 đồng thu nhập lại tiêu 1,2 đồng).',
        'Sai vì β̂₁ = −30 < 0, vô lý về mặt kinh tế khi thu nhập = 0 mà chi tiêu âm.',
        'Sai vì cả Data 1 và Data 2 đều vi phạm một trong hai ràng buộc của Keynes.'
      ]
    },
    {
      id: 'q_m2_3', moduleId: 'm2', level: 2, type: 'mcq',
      prompt: 'Tại Step 5 (Diagnostic test — Good model and result?) trên Slide 9, nếu mô hình ước lượng chưa tốt thì quy trình xử lý đúng là gì?',
      options: [
        'Quay lại xem xét Lý thuyết (Step 1), Mô hình (Step 2,3) hoặc Dữ liệu/Ước lượng (Step 4) rồi lặp lại.',
        'Chấp nhận luôn kết quả và chuyển ngay sang dự báo chính sách.',
        'Tự sửa dấu các hệ số trong báo cáo cho khớp với lý thuyết.',
        'Xóa bỏ dữ liệu gốc và thay bằng con số giả định.'
      ],
      answer: 0,
      whyCorrect: 'Sơ đồ vòng lặp phản hồi ở Slide 9 thể hiện rõ nếu Step 5 chưa đạt, phải quay ngược lại sửa Theory, Model, hoặc kiểm tra Valid Data rồi Estimate lại.',
      whyWrong: [
        '',
        'Sai — dùng mô hình kém chất lượng để dự báo sẽ dẫn đến quyết định sai lầm.',
        'Sai — sửa kết quả là gian lận khoa học nghiêm trọng.',
        'Sai — không bao giờ được bịa số liệu để làm đẹp mô hình.'
      ]
    },

    /* --- Module 3 --- */
    {
      id: 'q_m3_1', moduleId: 'm3', level: 1, type: 'mcq',
      prompt: 'Bộ dữ liệu “GDP của các nước ASEAN từ năm 1990 đến năm 2020” (GDPᵢₜ) trên Slide 15 thuộc cấu trúc dữ liệu nào?',
      options: [
        'Panel / Longitudinal data (Dữ liệu bảng).',
        'Cross-sectional data (Dữ liệu chéo).',
        'Time series data (Chuỗi thời gian).',
        'Pooled cross-sectional data (Dữ liệu chéo gộp).'
      ],
      answer: 0,
      whyCorrect: 'Theo dõi CÙNG một nhóm đối tượng (các nước ASEAN) qua nhiều thời điểm (1990–2020), ký hiệu GDPᵢₜ → Panel data.',
      whyWrong: [
        '',
        'Sai — dữ liệu chéo chỉ quan sát tại MỘT thời điểm duy nhất (ký hiệu GDPᵢ).',
        'Sai — chuỗi thời gian chỉ theo dõi MỘT đối tượng (VD: chỉ VN, ký hiệu GDPₜ).',
        'Sai — dữ liệu chéo gộp gồm các nhóm đối tượng KHÁC nhau ở các thời điểm khác nhau (VD: châu Á 2019 và châu Âu 2020).'
      ]
    },
    {
      id: 'q_m3_2', moduleId: 'm3', level: 2, type: 'mcq',
      prompt: 'Thu thập GDP của các nước châu Á năm 2019 và GDP của các nước châu Âu năm 2020 (ví dụ Slide 15) là loại dữ liệu gì?',
      options: [
        'Pooled cross-sectional data (Dữ liệu chéo gộp).',
        'Balanced panel data (Dữ liệu bảng cân bằng).',
        'Time series data (Chuỗi thời gian).',
        'Primary experimental data (Thực nghiệm sơ cấp).'
      ],
      answer: 0,
      whyCorrect: 'Hai mẫu chéo thuộc 2 năm khác nhau (2019 và 2020) nhưng là 2 nhóm đối tượng khác nhau (châu Á vs châu Âu) → Pooled cross-sectional.',
      whyWrong: [
        '',
        'Sai — muốn là panel phải theo dõi lại CÙNG một tập quốc gia qua cả hai năm.',
        'Sai — không phải 1 thực thể duy nhất đo lặp theo thời gian.',
        'Sai — GDP là dữ liệu thứ cấp, quan sát (không phải thí nghiệm tự phát bảng hỏi).'
      ]
    },
    {
      id: 'q_m3_3', moduleId: 'm3', level: 1, type: 'mcq',
      prompt: 'Trong bộ dữ liệu Firm.2019.HN (Slide 27), biến “Type” (loại hình sở hữu) và biến “Labor” (số lao động) lần lượt thuộc loại biến nào (theo Slide 16)?',
      options: [
        'Type: Qualitative (Nominal) · Labor: Quantitative (Discrete).',
        'Type: Quantitative (Continuous) · Labor: Qualitative (Binary).',
        'Type: Qualitative (Ordinal) · Labor: Qualitative (Nominal).',
        'Cả hai đều là Quantitative (Continuous).'
      ],
      answer: 0,
      whyCorrect: 'Loại hình sở hữu chỉ là nhãn phân loại không có thứ tự (Nominal) còn số lao động là số lượng đếm được 1, 2, 3... (Discrete).',
      whyWrong: [
        '',
        'Sai — đảo ngược hoàn toàn bản chất định tính và định lượng.',
        'Sai — sở hữu không có thứ bậc cao/thấp, còn số lao động là con số định lượng.',
        'Sai — không thể nói doanh nghiệp có 2.5 loại hình sở hữu hay 14.37 công nhân.'
      ]
    },

    /* --- Module 4 --- */
    {
      id: 'q_m4_1', moduleId: 'm4', level: 1, type: 'mcq',
      prompt: 'Theo bảng ký hiệu Population vs Sample trên Slide 17, cặp ký hiệu nào biểu diễn PHƯƠNG SAI (Variance) của tổng thể và của mẫu?',
      options: [
        'σ² (tổng thể) và s² (mẫu).',
        'σ (tổng thể) và s (mẫu).',
        'μ (tổng thể) và x̄ (mẫu).',
        'ρ (tổng thể) và R (mẫu).'
      ],
      answer: 0,
      whyCorrect: 'Slide 17 ghi rõ: Variance → Population parameter: σ² · Sample statistic: s².',
      whyWrong: [
        '',
        'Sai — σ và s là Standard deviation (độ lệch chuẩn), chưa bình phương.',
        'Sai — μ và x̄ là Mean (giá trị trung bình).',
        'Sai — ρ và R là Correlation (hệ số tương quan).'
      ]
    },
    {
      id: 'q_m4_2', moduleId: 'm4', level: 1, type: 'mcq',
      prompt: 'Phát biểu nào sau đây đúng nhất về “Population parameter” (tham số tổng thể) và “Sample statistic” (thống kê mẫu)?',
      options: [
        'Parameter là đặc trưng cố định (thường chưa biết) của tổng thể; Statistic tính từ mẫu và thay đổi khi chọn mẫu khác.',
        'Parameter thay đổi liên tục mỗi khi bạn rút mẫu mới.',
        'Statistic luôn lớn hơn Parameter trong mọi trường hợp.',
        'Hai khái niệm này hoàn toàn giống hệt nhau.'
      ],
      answer: 0,
      whyCorrect: 'Tham số tổng thể (μ, σ², ρ) là cố định nhưng thường không đo được hết; thống kê mẫu (x̄, s², r) dùng để ước lượng tham số đó.',
      whyWrong: [
        '',
        'Sai — cái thay đổi theo từng mẫu là Statistic, không phải Parameter.',
        'Sai — Statistic có thể cao hơn hoặc thấp hơn Parameter một cách ngẫu nhiên.',
        'Sai — phân biệt hai khái niệm này là nền tảng của toàn bộ suy diễn thống kê.'
      ]
    },
    {
      id: 'q_m4_3', moduleId: 'm4', level: 2, type: 'mcq',
      prompt: 'Một bài báo viết: “Khảo sát ngẫu nhiên 100 doanh nghiệp sản xuất ở Hà Nội năm 2019 cho thấy doanh thu trung bình là 45 tỷ VND.” Con số 45 tỷ VND là gì và ký hiệu ra sao?',
      options: [
        'Sample statistic, ký hiệu x̄ = 45.',
        'Population parameter, ký hiệu μ = 45.',
        'Sample standard error, ký hiệu se(x̄) = 45.',
        'Correlation coefficient, ký hiệu ρ = 45.'
      ],
      answer: 0,
      whyCorrect: 'Chỉ khảo sát 100 doanh nghiệp (một mẫu, giống Firm.2019.HN trên Slide 27) nên 45 là thống kê mẫu x̄.',
      whyWrong: [
        '',
        'Sai — μ chỉ dùng nếu bạn điều tra TOÀN BỘ 100% doanh nghiệp ở Hà Nội.',
        'Sai — đây là trung bình mẫu, không phải sai số chuẩn.',
        'Sai — hệ số tương quan ρ chỉ nằm trong khoảng [−1, 1].'
      ]
    },

    /* --- Module 5 --- */
    {
      id: 'q_m5_1', moduleId: 'm5', level: 1, type: 'mcq',
      prompt: 'Phát biểu nào mô tả đúng nhất sự khác biệt giữa Standard Deviation (s) và Standard Error se(x̄)?',
      options: [
        's đo độ phân tán giữa từng quan sát trong mẫu; se(x̄) = s/√n đo độ dao động của trung bình mẫu x̄.',
        's luôn nhỏ hơn se(x̄) khi cỡ mẫu n > 1.',
        'Khi n tăng rất lớn, cả s lẫn se(x̄) đều tiến về 0.',
        'Phương sai mẫu s² chính là se(x̄).'
      ],
      answer: 0,
      whyCorrect: 'SD mô tả dữ liệu cá nhân tản mác cỡ nào, còn SE đo độ chính xác của ước lượng trung bình x̄ (nên giảm khi tăng n).',
      whyWrong: [
        '',
        'Sai — vì √n > 1 khi n > 1 nên se(x̄) = s/√n luôn NHỎ hơn s.',
        'Sai — khi n tăng, chỉ se(x̄) tiến về 0, còn s hội tụ về độ lệch chuẩn tổng thể σ.',
        'Sai — phương sai là s², còn SE là s/√n.'
      ]
    },
    {
      id: 'q_m5_2', moduleId: 'm5', level: 2, type: 'mcq',
      prompt: 'Nếu muốn giảm sai số chuẩn se(x̄) đi MỘT NỬA (độ chính xác gấp đôi) trong khi độ lệch chuẩn s không đổi, ta cần thay đổi cỡ mẫu n như thế nào?',
      options: [
        'Tăng cỡ mẫu n lên gấp 4 lần.',
        'Tăng cỡ mẫu n lên gấp 2 lần.',
        'Giảm cỡ mẫu n đi một nửa.',
        'Cỡ mẫu không ảnh hưởng đến se(x̄).'
      ],
      answer: 0,
      whyCorrect: 'Vì se(x̄) = s/√n, mẫu số chứa √n. Muốn √n tăng 2 lần thì n phải tăng 2² = 4 lần!',
      whyWrong: [
        '',
        'Sai — tăng n gấp 2 chỉ làm SE giảm đi √2 ≈ 1.41 lần, chưa được một nửa.',
        'Sai — giảm n làm SE TĂNG lên (ước lượng kém chính xác hơn).',
        'Sai — n nằm ngay dưới mẫu số của se(x̄).'
      ]
    },
    {
      id: 'q_m5_3', moduleId: 'm5', level: 2, type: 'mcq',
      prompt: 'Vì sao công thức phương sai mẫu s² lại chia cho (n − 1) thay vì chia cho n? (Phần bổ trợ)',
      options: [
        'Để bù lại việc dùng x̄ thay cho μ chưa biết, giúp s² trở thành ước lượng không chệch của σ².',
        'Vì phải bỏ đi quan sát lớn nhất trong mẫu.',
        'Để đảm bảo phương sai mẫu luôn lớn hơn 10.',
        'Chỉ vì quy ước ngẫu nhiên, chia n hay n − 1 không bao giờ khác nhau.'
      ],
      answer: 0,
      whyCorrect: 'Dữ liệu luôn gần x̄ hơn μ nên chia n sẽ ước lượng thiếu σ². Chia n − 1 (hiệu chỉnh Bessel) giúp E(s²) = σ².',
      whyWrong: [
        '',
        'Sai — không có quan sát nào bị bỏ đi, ta vẫn dùng đủ cả n giá trị trong tổng.',
        'Sai — phương sai hoàn toàn có thể nhỏ hơn 1 (tùy thang đo dữ liệu).',
        'Sai — với mẫu nhỏ (n = 5, 10), chia n hay n − 1 chênh lệch rất rõ rệt!'
      ]
    },

    /* --- Module 6 --- */
    {
      id: 'q_m6_1', moduleId: 'm6', level: 1, type: 'mcq',
      prompt: 'Trong các hệ số tương quan sau, cặp biến nào có mối liên hệ tuyến tính MẠNH NHẤT?',
      options: [
        'r = −0.88',
        'r = 0.72',
        'r = 0.05',
        'r = −0.40'
      ],
      answer: 0,
      whyCorrect: 'Độ mạnh của tương quan phụ thuộc vào giá trị tuyệt đối |r|. Ở đây |−0.88| = 0.88 là lớn nhất (gần 1 nhất); dấu âm chỉ nói hai biến ngược chiều.',
      whyWrong: [
        '',
        'Sai — 0.72 < 0.88 về độ lớn tuyệt đối.',
        'Sai — 0.05 gần 0 tức hầu như không tương quan tuyến tính.',
        'Sai — |−0.40| = 0.40 chỉ ở mức yếu–trung bình.'
      ]
    },
    {
      id: 'q_m6_2', moduleId: 'm6', level: 2, type: 'mcq',
      prompt: 'Trên Slide 24, output R cho: cov(x,y) = 13.75 và cor(x,y) = 0.2717 (slide thiếu dấu chấm). Nhận xét nào đúng nhất?',
      options: [
        'Hai biến x và y có quan hệ tuyến tính dương nhưng khá yếu.',
        'x chắc chắn gây ra y (quan hệ nhân quả mạnh).',
        'Hai biến x và y biến thiên ngược chiều nhau.',
        'Đơn vị của r bằng bình phương đơn vị của x.'
      ],
      answer: 0,
      whyCorrect: 'Cov > 0 và r = 0.2717 > 0 → dương; nhưng 0.2717 còn khá xa 1 → mức độ tuyến tính yếu.',
      whyWrong: [
        '',
        'Sai — tương quan KHÔNG bao giờ tự chứng minh quan hệ nhân quả.',
        'Sai — ngược chiều thì cả Cov và r đều phải âm (< 0).',
        'Sai — r là đại lượng KHÔNG có đơn vị đo!'
      ]
    },
    {
      id: 'q_m6_3', moduleId: 'm6', level: 2, type: 'mcq',
      prompt: 'Nếu đổi đơn vị thu nhập từ “triệu VND” sang “nghìn VND” (nhân 1000), Cov(chi tiêu, thu nhập) và Correlation r thay đổi thế nào?',
      options: [
        'Cov tăng gấp 1000 lần, còn r giữ nguyên không đổi.',
        'Cả Cov và r đều tăng gấp 1000 lần.',
        'Cov giữ nguyên, còn r tăng gấp 1000 lần.',
        'Cả Cov và r đều giảm 1000 lần.'
      ],
      answer: 0,
      whyCorrect: 'Cov phụ thuộc đơn vị nên nhân 1000; còn r đã chuẩn hóa chia cho s_x·s_y nên hoàn toàn bất biến với đổi đơn vị dương!',
      whyWrong: [
        '',
        'Sai — r không bao giờ vượt quá [−1, 1], không thể nhân 1000.',
        'Sai — ngược hoàn toàn bản chất của Cov và r.',
        'Sai — khi nhân biến với 1000 thì Cov phải tăng chứ không giảm.'
      ]
    },

    /* --- Module 7 --- */
    {
      id: 'q_m7_1', moduleId: 'm7', level: 1, type: 'mcq',
      prompt: 'Điều kiện bắt buộc của phân phối xác suất rời rạc trên Slide 19 là gì?',
      options: [
        'Σ pᵢ = 1 (và mọi pᵢ ≥ 0).',
        'Σ xᵢ = 1.',
        'Σ pᵢ = 0.',
        'Số giá trị xᵢ phải luôn bằng 2.'
      ],
      answer: 0,
      whyCorrect: 'Slide 19 ghi rõ: Discrete: xᵢ ↔ pᵢ: Σpᵢ = 1 — tổng xác suất của mọi kết quả có thể xảy ra luôn đúng bằng 100% (= 1).',
      whyWrong: [
        '',
        'Sai — tổng các giá trị xᵢ (như 0+1+2+3=6) không cần bằng 1.',
        'Sai — xác suất không thể âm và không thể có tổng bằng 0.',
        'Sai — biến rời rạc có thể nhận 2, 3, 10 hay vô hạn đếm được các giá trị.'
      ]
    },
    {
      id: 'q_m7_2', moduleId: 'm7', level: 2, type: 'mcq',
      prompt: 'Với biến ngẫu nhiên liên tục X có hàm mật độ xác suất f(x), xác suất P(X = 5.000000...) bằng bao nhiêu?',
      options: [
        'Bằng 0 — xác suất chỉ tính trên một khoảng [a, b] bằng diện tích dưới f(x).',
        'Bằng f(5) luôn luôn.',
        'Bằng 1.',
        'Bằng 0.5.'
      ],
      answer: 0,
      whyCorrect: 'Biến liên tục có vô hạn không đếm được điểm nên diện tích trên 1 điểm đơn lẻ bằng 0; ta luôn xét P(a ≤ X ≤ b).',
      whyWrong: [
        '',
        'Sai — f(5) là chiều cao mật độ (có thể > 1), không phải xác suất tại đúng điểm 5.',
        'Sai — bằng 1 là toàn bộ diện tích từ −∞ đến +∞.',
        'Sai — 0.5 là nửa diện tích (ví dụ X ≤ μ với phân phối đối xứng), không phải tại 1 điểm.'
      ]
    },
    {
      id: 'q_m7_3', moduleId: 'm7', level: 2, type: 'mcq',
      prompt: 'Phát biểu nào sau đây giúp liên hệ trực tiếp phân phối xác suất liên tục sang Kiểm định giả thuyết?',
      options: [
        'P-value và mức ý nghĩa α chính là phần DIỆN TÍCH ở vùng đuôi của đường cong mật độ xác suất.',
        'P-value là số quan sát trong bảng dữ liệu rời rạc.',
        'f(x) luôn âm khi x < 0.',
        'Tổng diện tích dưới đường cong chuẩn là 0.95.'
      ],
      answer: 0,
      whyCorrect: 'Khi tra bảng z hay t, giá trị α = 5% và P-value đều là diện tích nằm dưới đường cong phân phối liên tục.',
      whyWrong: [
        '',
        'Sai — P-value là một xác suất nằm trong [0, 1], không phải cỡ mẫu n.',
        'Sai — hàm mật độ f(x) luôn ≥ 0 với mọi x.',
        'Sai — tổng diện tích dưới mọi đường cong mật độ phải đúng bằng 1 (100%).'
      ]
    },

    /* --- Module 8 --- */
    {
      id: 'q_m8_1', moduleId: 'm8', level: 1, type: 'mcq',
      prompt: 'Theo ký hiệu chuẩn trên Slide 19, nếu X ~ N(50, 16) thì trung bình μ và độ lệch chuẩn σ của X lần lượt là bao nhiêu?',
      options: [
        'μ = 50 và σ = 4.',
        'μ = 50 và σ = 16.',
        'μ = 16 và σ = 50.',
        'μ = 50 và σ = 256.'
      ],
      answer: 0,
      whyCorrect: 'Slide 19 ghi X ~ N(μ, σ²) nên số thứ hai 16 là phương sai σ² ⇒ độ lệch chuẩn σ = √16 = 4!',
      whyWrong: [
        '',
        'Sai — đây là bẫy phổ biến nhất: 16 là σ², chưa lấy căn bậc hai!',
        'Sai — đảo ngược vị trí của trung bình và phương sai.',
        'Sai — lại bình phương 16 thêm lần nữa thay vì lấy căn.'
      ]
    },
    {
      id: 'q_m8_2', moduleId: 'm8', level: 2, type: 'mcq',
      prompt: 'Cho E(X) = 10 và Var(X) = 4. Nếu đặt Y = 3X + 5 thì E(Y) và Var(Y) bằng bao nhiêu? (Phần bổ trợ)',
      options: [
        'E(Y) = 35 và Var(Y) = 36.',
        'E(Y) = 35 và Var(Y) = 17.',
        'E(Y) = 30 và Var(Y) = 12.',
        'E(Y) = 35 và Var(Y) = 41.'
      ],
      answer: 0,
      whyCorrect: 'E(3X+5) = 3(10)+5 = 35; còn Var(3X+5) = 3²·Var(X) = 9×4 = 36 (hằng số +5 không ảnh hưởng phương sai!).',
      whyWrong: [
        '',
        'Sai — công thức đúng phải là a²·Var(X), không phải 3×4 + 5.',
        'Sai — quên +5 ở E(Y) và quên bình phương hệ số 3 ở Var(Y).',
        'Sai — hằng số +5 bị cộng nhầm vào phương sai.'
      ]
    },
    {
      id: 'q_m8_3', moduleId: 'm8', level: 2, type: 'mcq',
      prompt: 'Với biến X có phân phối chuẩn X ~ N(μ, σ²), khoảng μ ± 1.96σ chứa xấp xỉ bao nhiêu phần trăm xác suất?',
      options: [
        '95%',
        '68%',
        '99.7%',
        '50%'
      ],
      answer: 0,
      whyCorrect: 'Khoảng ±1.96σ bao phủ 95% diện tích — chính là nguồn gốc của con số 1.96 trong khoảng tin cậy 95% mẫu lớn!',
      whyWrong: [
        '',
        'Sai — 68% tương ứng với khoảng hẹp hơn μ ± 1σ.',
        'Sai — 99.7% tương ứng với khoảng rộng hơn μ ± 3σ.',
        'Sai — 50% là một nửa đường cong (từ −∞ đến μ).'
      ]
    },

    /* --- Module 9 --- */
    {
      id: 'q_m9_1', moduleId: 'm9', level: 1, type: 'mcq',
      prompt: 'Điều kiện toán học của một ước lượng KHÔNG CHỆCH (Unbiased estimator) trên Slide 20 là gì?',
      options: [
        'E(θ̂) = θ',
        'Var(θ̂) = 0',
        'θ̂ = 0',
        'E(θ̂) > θ'
      ],
      answer: 0,
      whyCorrect: 'Slide 20 định nghĩa trực tiếp: Unbiased estimator: E(θ̂) = θ — trung bình qua nhiều mẫu đúng bằng tham số thật.',
      whyWrong: [
        '',
        'Sai — Var = 0 nghĩa là ước lượng luôn trả về 1 hằng số cố định (không phụ thuộc dữ liệu), không đảm bảo trúng tâm.',
        'Sai — ước lượng không bắt buộc phải bằng 0.',
        'Sai — nếu E(θ̂) > θ thì ước lượng bị chệch dương (Biased).'
      ]
    },
    {
      id: 'q_m9_2', moduleId: 'm9', level: 2, type: 'mcq',
      prompt: 'Để ước lượng tham số θ = 20, có 3 estimator: T₁ (E=20, Var=9), T₂ (E=20, Var=2), T₃ (E=23, Var=0.5). Theo Slide 20, đâu là Best estimator?',
      options: [
        'T₂ (không chệch và có phương sai nhỏ nhất trong nhóm không chệch).',
        'T₃ (vì Var = 0.5 nhỏ nhất).',
        'T₁ (vì có phương sai lớn nhất nên phủ rộng).',
        'Không có ước lượng nào đạt.'
      ],
      answer: 0,
      whyCorrect: 'Bước 1 lọc không chệch (E = 20): loại T₃ (chệch +3), giữ T₁ & T₂. Bước 2 chọn Var nhỏ nhất: Var(T₂) = 2 < Var(T₁) = 9 → T₂ tốt nhất!',
      whyWrong: [
        '',
        'Sai — bẫy kinh điển! T₃ bị chệch (23 ≠ 20) nên bị loại ngay vòng 1 dù Var nhỏ.',
        'Sai — giữa các ước lượng không chệch, ta chọn phương sai NHỎ nhất chứ không phải lớn nhất.',
        'Sai — T₂ đạt cả hai tiêu chí Unbiased và Efficient.'
      ]
    },
    {
      id: 'q_m9_3', moduleId: 'm9', level: 2, type: 'mcq',
      prompt: 'Điểm khác nhau cơ bản giữa “Estimator” và “Estimate” là gì?',
      options: [
        'Estimator là công thức/biến ngẫu nhiên; Estimate là một con số cụ thể tính ra từ mẫu dữ liệu.',
        'Estimator luôn là số nguyên, Estimate luôn là số thập phân.',
        'Estimate chỉ dùng cho tổng thể, Estimator chỉ dùng cho mẫu.',
        'Hai từ là đồng nghĩa hoàn toàn.'
      ],
      answer: 0,
      whyCorrect: 'Ví dụ công thức x̄ = (Σxᵢ)/n là estimator (quy tắc); khi thay mẫu cụ thể ra x̄ = 7.4 thì 7.4 là estimate.',
      whyWrong: [
        '',
        'Sai — không phân biệt theo kiểu số nguyên hay thập phân.',
        'Sai — cả hai đều xuất phát từ việc lấy mẫu để suy đoán tham số tổng thể.',
        'Sai — phân biệt đúng giúp tránh viết sai “con số 7.4 là không chệch”.'
      ]
    },

    /* --- Module 10 --- */
    {
      id: 'q_m10_1', moduleId: 'm10', level: 1, type: 'mcq',
      prompt: 'Giữ nguyên dữ liệu mẫu (x̄, s, n không đổi), nếu tăng độ tin cậy từ 90% lên 99% thì khoảng tin cậy sẽ thay đổi thế nào?',
      options: [
        'Rộng hơn (vì giá trị tới hạn t_{(n−1), α/2} tăng lên).',
        'Hẹp hơn (chính xác hơn).',
        'Giữ nguyên không đổi.',
        'Dịch chuyển cả hai cận sang trái.'
      ],
      answer: 0,
      whyCorrect: 'Muốn chắc chắn chứa μ hơn (từ 90% lên 99%), bạn buộc phải mở rộng biên sai số bằng cách dùng giá trị t lớn hơn.',
      whyWrong: [
        '',
        'Sai — muốn vừa chắc hơn vừa hẹp hơn thì phải TĂNG cỡ mẫu n, không thể chỉ đổi mức tin cậy.',
        'Sai — α thay đổi thì α/2 thay đổi kéo theo giá trị t thay đổi.',
        'Sai — tâm khoảng vẫn luôn là x̄ nên khoảng mở rộng đều cả hai bên.'
      ]
    },
    {
      id: 'q_m10_2', moduleId: 'm10', level: 2, type: 'mcq',
      prompt: 'Khoảng tin cậy 95% cho thu nhập trung bình là [12 ; 18] triệu VND. Diễn giải nào sau đây ĐÚNG về mặt thống kê?',
      options: [
        'Nếu lặp lại việc lấy mẫu nhiều lần và lập khoảng theo công thức này, khoảng 95% các khoảng sẽ chứa trung bình tổng thể μ.',
        'Có 95% số người trong tổng thể có thu nhập từ 12 đến 18 triệu.',
        'Có 5% khả năng số 12 và 18 bị tính sai công thức.',
        'Chắc chắn 100% rằng μ = 15 triệu.'
      ],
      answer: 0,
      whyCorrect: 'Độ tin cậy 95% gắn với ĐỘ TIN CỦA PHƯƠNG PHÁP lập khoảng để bao phủ tham số cố định μ, không phải tỷ lệ cá nhân trong tổng thể.',
      whyWrong: [
        '',
        'Sai — đây là hiểu nhầm phổ biến nhất: khoảng tin cậy ước lượng trung bình μ, không mô tả phân phối từng cá nhân.',
        'Sai — α = 5% là xác suất phương pháp lập khoảng bỏ sót μ, không phải lỗi bấm máy.',
        'Sai — 15 chỉ là tâm x̄ của riêng mẫu này, không đảm bảo μ = 15.'
      ]
    },
    {
      id: 'q_m10_3', moduleId: 'm10', level: 3, type: 'mcq',
      prompt: 'Với cùng khoảng tin cậy 95% hai phía cho μ là [10.47 ; 12.53], nếu kiểm định H₀: μ = 14 vs H₁: μ ≠ 14 ở mức ý nghĩa α = 5% thì kết luận là gì?',
      options: [
        'Bác bỏ H₀ vì giá trị 14 nằm hoàn toàn ngoài khoảng tin cậy 95%.',
        'Không bác bỏ H₀ vì 14 > 12.53.',
        'Không thể kết luận vì chưa có cỡ mẫu.',
        'Chấp nhận H₀ đúng 100%.'
      ],
      answer: 0,
      whyCorrect: 'Mối liên hệ đối ngẫu cực hay: kiểm định hai phía ở mức α bác bỏ μ₀ khi và chỉ khi μ₀ nằm NGOÀI khoảng tin cậy (1 − α)!',
      whyWrong: [
        '',
        'Sai — chính vì 14 > 12.53 (nằm ngoài khoảng) nên mới phải bác bỏ H₀.',
        'Sai — khoảng tin cậy 95% hai phía đã chứa đầy đủ thông tin cỡ mẫu qua t và s/√n.',
        'Sai — không bao giờ nói chấp nhận H₀ 100%.'
      ]
    },

    /* --- Module 11 --- */
    {
      id: 'q_m11_1', moduleId: 'm11', level: 1, type: 'mcq',
      prompt: 'Ở Example 1.1(c) trên Slide 23: Kiểm định chi tiêu nam thấp hơn nữ ở mức α = 5%, thu được P-value = 0.13. Kết luận đúng là gì?',
      options: [
        'Không bác bỏ H₀ (vì 0.13 ≥ 0.05) — chưa đủ bằng chứng nói chi tiêu nam thấp hơn nữ.',
        'Bác bỏ H₀ (vì 0.13 > 0.05).',
        'Bác bỏ H₀ vì P-value luôn nhỏ hơn 1.',
        'Chưa thể quyết định vì cần biết thu nhập trung bình.'
      ],
      answer: 0,
      whyCorrect: 'Quy tắc vàng Slide 23: P-value ≥ α ⇒ Not reject H₀. Vì 0.13 ≥ 0.05 nên chưa bác bỏ H₀.',
      whyWrong: [
        '',
        'Sai — ngược hẳn quy tắc! Chỉ bác bỏ khi P-value NHỎ hơn α.',
        'Sai — mọi xác suất P-value đều ≤ 1, không phải cứ < 1 là bác bỏ.',
        'Sai — đã có P-value và α thì ra quyết định được ngay!'
      ]
    },
    {
      id: 'q_m11_2', moduleId: 'm11', level: 2, type: 'mcq',
      prompt: 'Ở Example 1.1(a) trên Slide 23 (thu nhập trung bình > $450, P-value = 0.02, α = 5%), cặp giả thuyết và kết luận đúng là gì?',
      options: [
        'H₀: μ = 450 vs H₁: μ > 450; Bác bỏ H₀ (vì 0.02 < 0.05).',
        'H₀: x̄ = 450 vs H₁: x̄ > 450; Bác bỏ H₀.',
        'H₀: μ > 450 vs H₁: μ = 450; Không bác bỏ H₀.',
        'H₀: μ = 450 vs H₁: μ > 450; Không bác bỏ H₀.'
      ],
      answer: 0,
      whyCorrect: 'H₀ luôn mang dấu bằng cho tham số tổng thể μ; điều muốn chứng minh (> 450) đặt ở H₁; và 0.02 < 0.05 ⇒ bác bỏ H₀.',
      whyWrong: [
        '',
        'Sai — tuyệt đối không viết giả thuyết trên trung bình mẫu x̄!',
        'Sai — dấu = phải luôn thuộc H₀, không đặt ở H₁.',
        'Sai — 0.02 < 0.05 nên phải bác bỏ H₀ chứ không phải “không bác bỏ”.'
      ]
    },
    {
      id: 'q_m11_3', moduleId: 'm11', level: 2, type: 'mcq',
      prompt: 'Nhìn kết quả R trên Slide 24: `t = -0.41523, df = 4, p-value = 0.3496, alternative: true mean is less than 12`. Cỡ mẫu n và kết luận ở mức 5% là gì?',
      options: [
        'n = 5 quan sát · Không bác bỏ H₀ (0.3496 ≥ 0.05).',
        'n = 4 quan sát · Bác bỏ H₀.',
        'n = 3 quan sát · Không bác bỏ H₀.',
        'n = 5 quan sát · Bác bỏ H₀ vì t âm.'
      ],
      answer: 0,
      whyCorrect: 'Với t-test 1 mẫu, df = n − 1 ⇒ n = df + 1 = 4 + 1 = 5. Và p-value = 0.3496 ≥ 0.05 ⇒ Không bác bỏ H₀.',
      whyWrong: [
        '',
        'Sai — nhầm df thành n và kết luận ngược quy tắc P-value.',
        'Sai — tính ngược n = df − 1 thay vì df + 1.',
        'Sai — t âm chỉ nói x̄ < 12 trong mẫu này, chưa đủ xa 0 để có ý nghĩa thống kê (p = 0.3496 rất lớn).'
      ]
    },

    /* --- Module 12 --- */
    {
      id: 'q_m12_1', moduleId: 'm12', level: 2, type: 'mcq',
      prompt: 'Trên Slide 25 (dữ liệu VHLSS), câu hỏi “At 5%, test the hypothesis of normality of income, consum, rice, food” kiểm tra điều gì?',
      options: [
        'Kiểm định ở mức ý nghĩa α = 5% xem các biến có tuân theo phân phối chuẩn N(μ, σ²) hay không.',
        'Tính giá trị trung bình của 4 biến.',
        'Tính hệ số tương quan giữa 4 biến.',
        'Tìm độ lệch chuẩn mẫu của biến rice.'
      ],
      answer: 0,
      whyCorrect: 'Normality test dùng khung kiểm định giả thuyết với α = 5% (Module 11) đối với tính chất phân phối chuẩn (Module 8).',
      whyWrong: [
        '',
        'Sai — trung bình là câu 1 (“Average of income, rice, nonrice?”).',
        'Sai — tương quan là câu 4 (“Correlation of consum and income...”).',
        'Sai — câu 2 hỏi phương sai (Variance), không phải độ lệch chuẩn của rice.'
      ]
    },
    {
      id: 'q_m12_2', moduleId: 'm12', level: 2, type: 'mcq',
      prompt: 'Theo Slide 26 (For Assignment), 3 mục bắt buộc phải xác định rõ khi làm bài tập lớn là gì?',
      options: [
        'Question of interest · Model (variables) · Data (structure & source).',
        'Code Python · Slide thuyết trình · Poster màu.',
        'Chi phí dự án · Nhân sự · Kế hoạch truyền thông.',
        'Chỉ cần tải bảng Excel từ GSO về nộp.'
      ],
      answer: 0,
      whyCorrect: 'Slide 26 ghi đúng 3 gạch đầu dòng: Question of interest; Model: variables; Data: cross-sectional / time series / pooled cross-sectional & source of data.',
      whyWrong: [
        '',
        'Sai — không phải yêu cầu nội dung trên Slide 26.',
        'Sai — đây là mục của kế hoạch kinh doanh, không phải bài tập lớn Kinh tế lượng.',
        'Sai — phải có câu hỏi nghiên cứu và mô hình lý thuyết dẫn dắt.'
      ]
    },
    {
      id: 'q_m12_3', moduleId: 'm12', level: 3, type: 'mcq',
      prompt: 'Ghép nối đúng: “Nguồn dữ liệu nào trên Slide 28 cung cấp hơn 800.000 chuỗi thời gian kinh tế và tài chính ở hơn 100 quốc gia?”',
      options: [
        'FRED (fred.stlouisfed.org).',
        'cophieu68.vn.',
        'Firm.2019.HN.',
        'Sách trắng Doanh nghiệp VN 2022.'
      ],
      answer: 0,
      whyCorrect: 'Link cuối cùng trên Slide 28 dẫn tới FRED (Federal Reserve Economic Data — fred.stlouisfed.org).',
      whyWrong: [
        '',
        'Sai — cophieu68.vn là nguồn dữ liệu thị trường chứng khoán Việt Nam.',
        'Sai — Firm.2019.HN là mẫu dữ liệu chéo 100 doanh nghiệp ở Hà Nội năm 2019 (Slide 27).',
        'Sai — đây là báo cáo doanh nghiệp Việt Nam do GSO công bố.'
      ]
    }
  ];

  // Dynamic Calculation Question Generators (fresh variants every retry!)
  function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  var calcTemplates = [
    {
      id: 'c_m5_se', moduleId: 'm5', level: 1,
      title: 'Tính sai số chuẩn se(x̄)',
      generate: function () {
        var sqrts = [2, 3, 4, 5, 6, 8, 10];
        var rn = sqrts[randInt(0, sqrts.length - 1)];
        var n = rn * rn;
        var s = randInt(4, 24);
        var ans = +(s / rn).toFixed(4);
        return {
          prompt: 'Một mẫu gồm n = ' + n + ' hộ gia đình có độ lệch chuẩn mẫu s = ' + s + ' (triệu VND). Hãy tính sai số chuẩn se(x̄) của trung bình mẫu.',
          hint: 'Dùng công thức se(x̄) = s / √n (Slide 21). Lưu ý √' + n + ' = ' + rn + '.',
          answer: ans,
          tolerance: 0.05,
          unit: 'triệu VND',
          steps: [
            'Bước 1: Tính căn bậc hai cỡ mẫu: √' + n + ' = ' + rn + '.',
            'Bước 2: Áp dụng se(x̄) = s / √n = ' + s + ' / ' + rn + ' = ' + ans + ' triệu VND.'
          ],
          diagnose: function (val) {
            if (Math.abs(val - s / n) < 0.05) return '⚠️ Lỗi thường gặp: Bạn đã chia trực tiếp cho n (' + n + ') thay vì √n (' + rn + ')!';
            if (Math.abs(val - Math.sqrt(s) / rn) < 0.05) return '⚠️ Lỗi thường gặp: s đã là độ lệch chuẩn rồi, không cần lấy căn của s nữa!';
            return 'Hãy kiểm tra lại phép chia s / √n = ' + s + ' / ' + rn + '.';
          }
        };
      }
    },
    {
      id: 'c_m5_var_sd', moduleId: 'm5', level: 2,
      title: 'Tính phương sai mẫu s² từ dữ liệu nhỏ',
      generate: function () {
        var base = randInt(5, 15);
        var diffs = [-4, -2, 0, 2, 4];
        var arr = diffs.map(function (d) { return base + d; });
        // Sum of squared diffs = 16 + 4 + 0 + 4 + 16 = 40; divide by (5-1)=4 -> variance = 10
        var mult = randInt(1, 3);
        arr = [-2 * mult, -1 * mult, 0, 1 * mult, 2 * mult].map(function (d) { return base + d; });
        var sumSq = 2 * (4 * mult * mult + mult * mult); // 10 * mult^2
        var ans = +(sumSq / 4).toFixed(2);
        return {
          prompt: 'Cho mẫu gồm n = 5 quan sát: {' + arr.join(', ') + '}. Hãy tính PHƯƠNG SAI MẪU s².',
          hint: 'Tính x̄ trước (chính là số ở giữa = ' + base + '), sau đó tính Σ(xᵢ − x̄)² rồi chia cho (n − 1) = 4!',
          answer: ans,
          tolerance: 0.05,
          unit: '',
          steps: [
            'Bước 1: x̄ = (' + arr.join(' + ') + ') / 5 = ' + base + '.',
            'Bước 2: Σ(xᵢ − x̄)² = ' + arr.map(function (x) { return '(' + x + '−' + base + ')²'; }).join(' + ') + ' = ' + sumSq + '.',
            'Bước 3: Vì là phương sai MẪU nên chia cho (n − 1) = 4: s² = ' + sumSq + ' / 4 = ' + ans + '.'
          ],
          diagnose: function (val) {
            if (Math.abs(val - sumSq / 5) < 0.05) return '⚠️ Lỗi kinh điển: Bạn đã chia cho n = 5 thay vì n − 1 = 4!';
            if (Math.abs(val - Math.sqrt(ans)) < 0.08) return '⚠️ Bạn đã tính nhầm sang độ lệch chuẩn s = √s² rồi; đề hỏi phương sai s²!';
            return 'Kiểm tra lại tổng bình phương độ lệch = ' + sumSq + ', rồi chia cho 4.';
          }
        };
      }
    },
    {
      id: 'c_m6_cor', moduleId: 'm6', level: 2,
      title: 'Tính hệ số tương quan mẫu r',
      generate: function () {
        var sx = randInt(2, 10);
        var sy = randInt(4, 12);
        var rTrue = [ -0.8, -0.5, -0.3, 0.25, 0.4, 0.6, 0.75, 0.85 ][randInt(0, 7)];
        var cov = +(rTrue * sx * sy).toFixed(2);
        return {
          prompt: 'Biết hiệp phương sai mẫu Cov(X, Y) = ' + cov + ', độ lệch chuẩn sₓ = ' + sx + ' và sᵧ = ' + sy + '. Hãy tính hệ số tương quan mẫu r.',
          hint: 'Dùng công thức r = Cov(X, Y) / (sₓ · sᵧ). Nhớ kiểm tra kết quả phải nằm trong [−1, 1].',
          answer: rTrue,
          tolerance: 0.03,
          unit: '',
          steps: [
            'Bước 1: Tính mẫu số sₓ · sᵧ = ' + sx + ' × ' + sy + ' = ' + (sx * sy) + '.',
            'Bước 2: r = ' + cov + ' / ' + (sx * sy) + ' = ' + rTrue + '.'
          ],
          diagnose: function (val) {
            if (Math.abs(val) > 1) return '⚠️ Hệ số tương quan r KHÔNG BAO GIỜ vượt quá [−1, 1]! Có thể bạn quên chia cho cả hai độ lệch chuẩn sₓ và sᵧ.';
            if (val * rTrue < 0) return '⚠️ Sai dấu! Dấu của r luôn cùng dấu với Cov(X, Y).';
            return 'Kiểm tra lại phép chia Cov / (sₓ × sᵧ).';
          }
        };
      }
    },
    {
      id: 'c_m8_expect', moduleId: 'm8', level: 2,
      title: 'Tính kỳ vọng E(X) của biến rời rạc',
      generate: function () {
        var x1 = randInt(10, 30);
        var x2 = -randInt(5, 15);
        var p1 = [0.5, 0.6, 0.7, 0.8][randInt(0, 3)];
        var p2 = +(1 - p1).toFixed(1);
        var ans = +(x1 * p1 + x2 * p2).toFixed(2);
        return {
          prompt: 'Một khoản đầu tư lãi ' + x1 + ' triệu với xác suất ' + p1 + ' và lỗ ' + Math.abs(x2) + ' triệu (x = ' + x2 + ') với xác suất ' + p2 + '. Tính lợi nhuận kỳ vọng E(X) (triệu đồng).',
          hint: 'Dùng E(X) = x₁p₁ + x₂p₂. Đừng quên dấu âm cho khoản lỗ!',
          answer: ans,
          tolerance: 0.05,
          unit: 'triệu',
          steps: [
            'Bước 1: Kiểm tra tổng xác suất: ' + p1 + ' + ' + p2 + ' = 1 (hợp lệ).',
            'Bước 2: E(X) = (' + x1 + ')(' + p1 + ') + (' + x2 + ')(' + p2 + ') = ' + (x1 * p1).toFixed(2) + ' + (' + (x2 * p2).toFixed(2) + ') = ' + ans + ' triệu.'
          ],
          diagnose: function (val) {
            if (Math.abs(val - (x1 * p1 + Math.abs(x2) * p2)) < 0.05) return '⚠️ Bạn quên đặt dấu âm (−) trước khoản lỗ ' + Math.abs(x2) + '!';
            if (Math.abs(val - (x1 + x2) / 2) < 0.05) return '⚠️ Bạn lấy trung bình cộng đơn thuần thay vì nhân với trọng số xác suất pᵢ!';
            return 'Nhớ nhân từng giá trị xᵢ (giữ nguyên dấu) với xác suất pᵢ tương ứng rồi cộng lại.';
          }
        };
      }
    },
    {
      id: 'c_m10_ci_upper', moduleId: 'm10', level: 2,
      title: 'Tính cận trên khoảng tin cậy 95%',
      generate: function () {
        var sqrts = [4, 5, 6, 8];
        var rn = sqrts[randInt(0, sqrts.length - 1)];
        var n = rn * rn;
        var xbar = randInt(20, 80);
        var s = rn * randInt(1, 3); // makes SE exact integer!
        var tCrit = n === 16 ? 2.131 : n === 25 ? 2.064 : n === 36 ? 2.03 : 1.998;
        var se = s / rn;
        var ans = +(xbar + tCrit * se).toFixed(3);
        return {
          prompt: 'Mẫu n = ' + n + ', trung bình x̄ = ' + xbar + ', độ lệch chuẩn s = ' + s + '. Biết t_{(n−1), 0.025} = ' + tCrit + '. Hãy tính CẬN TRÊN của khoảng tin cậy 95% cho μ.',
          hint: 'Cận trên = x̄ + t · (s / √n). Tính SE = s/√n trước rồi nhân với t.',
          answer: ans,
          tolerance: 0.05,
          unit: '',
          steps: [
            'Bước 1: SE = s / √n = ' + s + ' / ' + rn + ' = ' + se + '.',
            'Bước 2: Biên sai số = t × SE = ' + tCrit + ' × ' + se + ' = ' + (tCrit * se).toFixed(3) + '.',
            'Bước 3: Cận trên = x̄ + Biên sai số = ' + xbar + ' + ' + (tCrit * se).toFixed(3) + ' = ' + ans + '.'
          ],
          diagnose: function (val) {
            if (Math.abs(val - (xbar - tCrit * se)) < 0.05) return '⚠️ Bạn tính ra CẬN DƯỚI (dấu trừ) — đề hỏi CẬN TRÊN (dấu cộng)!';
            if (Math.abs(val - (xbar + tCrit * s)) < 0.1) return '⚠️ Bạn quên chia s cho √n = ' + rn + '!';
            return 'Kiểm tra công thức: x̄ + t × (s / √n).';
          }
        };
      }
    },
    {
      id: 'c_m11_tstat', moduleId: 'm11', level: 3,
      title: 'Tính giá trị thống kê kiểm định t',
      generate: function () {
        var sqrts = [4, 5, 6, 10];
        var rn = sqrts[randInt(0, sqrts.length - 1)];
        var n = rn * rn;
        var mu0 = randInt(10, 50);
        var diff = randInt(-8, 8);
        if (diff === 0) diff = 3;
        var xbar = mu0 + diff;
        var s = rn * randInt(1, 3);
        var se = s / rn;
        var ans = +((xbar - mu0) / se).toFixed(3);
        return {
          prompt: 'Kiểm định H₀: μ = ' + mu0 + ' từ mẫu n = ' + n + ' có x̄ = ' + xbar + ' và s = ' + s + '. Hãy tính giá trị thống kê kiểm định t_qs.',
          hint: 'Dùng công thức t_qs = (x̄ − μ₀) / (s / √n). Chú ý thứ tự: x̄ trừ μ₀ (giữ nguyên dấu âm/dương!).',
          answer: ans,
          tolerance: 0.04,
          unit: '',
          steps: [
            'Bước 1: SE = s / √n = ' + s + ' / ' + rn + ' = ' + se + '.',
            'Bước 2: Tử số = x̄ − μ₀ = ' + xbar + ' − ' + mu0 + ' = ' + diff + '.',
            'Bước 3: t_qs = ' + diff + ' / ' + se + ' = ' + ans + '.'
          ],
          diagnose: function (val) {
            if (Math.abs(val + ans) < 0.04) return '⚠️ Sai dấu! Phải lấy (x̄ − μ₀), KHÔNG lấy (μ₀ − x̄).';
            if (Math.abs(val - (diff / s)) < 0.04) return '⚠️ Bạn quên chia s cho √n ở mẫu số!';
            return 'Kiểm tra lại phép tính: (' + xbar + ' − ' + mu0 + ') / (' + s + ' / √' + n + ').';
          }
        };
      }
    }
  ];

  // Essay Questions with Automatic Rubric Evaluation
  var essays = [
    {
      id: 'e_m2_keynes', moduleId: 'm2', level: 2,
      title: 'Đánh giá mô hình tiêu dùng Keynes (Slide 11–12)',
      prompt: 'Một sinh viên ước lượng hàm tiêu dùng Keynes C = β₀ + β₁Yᵈ + u trên 2 bộ dữ liệu và thu được: (A) C = −30 + 0.7Yᵈ + u và (B) C = 80 + 0.6Yᵈ + u. Hãy giải thích: (1) Vì sao phải thêm sai số u? (2) Bộ dữ liệu nào phù hợp với lý thuyết Keynes hơn? Vì sao?',
      rubric: [
        { label: 'Giải thích vai trò sai số u (yếu tố khác/ngẫu nhiên)', weight: 3, keywords: ['sai số', 'ngẫu nhiên', 'yếu tố khác', 'nhiễu', 'chưa đưa vào', 'không quan sát', 'u '] },
        { label: 'Nêu điều kiện lý thuyết Keynes (β₀ > 0 và 0 < β₁ < 1)', weight: 3, keywords: ['> 0', 'dương', '0 <', '(0,1)', '(0, 1)', 'nhỏ hơn 1', 'mpc'] },
        { label: 'Chỉ ra (A) vô lý vì hệ số chặn âm (−30)', weight: 2, keywords: ['-30', '−30', 'âm', 'hệ số chặn', 'chi tiêu tự định'] },
        { label: 'Kết luận (B) phù hợp hơn (80 > 0 và 0.6 ∈ (0,1))', weight: 2, keywords: ['80', '0.6', '0,6', 'b ', 'phù hợp'] }
      ],
      modelAnswer: '(1) Phải thêm sai số u vì ngoài thu nhập khả dụng Yᵈ còn rất nhiều yếu tố khác (sở thích, lãi suất, lạm phát, quy mô gia đình, sai số đo lường) tác động đến chi tiêu C mà ta không thể đưa hết vào mô hình. (2) Theo lý thuyết Keynes, β₀ > 0 (thu nhập = 0 vẫn phải tiêu dùng tối thiểu) và 0 < β₁ < 1 (khi thu nhập tăng 1 đồng, chi tiêu tăng một phần). Mô hình (A) có β̂₀ = −30 < 0 nên vô lý về mặt kinh tế. Mô hình (B) có β̂₀ = 80 > 0 và β̂₁ = 0.6 ∈ (0, 1) ⇒ phù hợp lý thuyết Keynes nhất.'
    },
    {
      id: 'e_m3_data', moduleId: 'm3', level: 2,
      title: 'Phân biệt Pooled Cross-Sectional và Panel Data (Slide 15)',
      prompt: 'Hãy phân biệt dữ liệu chéo gộp (Pooled cross-sectional) và dữ liệu bảng (Panel data). Cho 1 ví dụ thực tế cho mỗi loại và giải thích tại sao nhầm lẫn hai loại này lại nghiêm trọng trong nghiên cứu.',
      rubric: [
        { label: 'Định nghĩa Pooled: nhiều thời điểm nhưng KHÁC đối tượng', weight: 3, keywords: ['khác', 'độc lập', 'ngẫu nhiên mới', 'pooled', 'chéo gộp'] },
        { label: 'Định nghĩa Panel: nhiều thời điểm nhưng CÙNG đối tượng (it)', weight: 3, keywords: ['cùng', 'theo dõi', 'panel', 'bảng', 'it'] },
        { label: 'Đưa ví dụ cụ thể hợp lý cho cả hai', weight: 2, keywords: ['ví dụ', 'năm', 'hộ', 'doanh nghiệp', 'nước', 'asean', 'sinh viên'] },
        { label: 'Giải thích tác động (kiểm soát đặc điểm riêng/phương pháp khác)', weight: 2, keywords: ['đặc điểm riêng', 'không quan sát', 'phương pháp', 'mô hình', 'sai'] }
      ],
      modelAnswer: 'Pooled cross-sectional là việc gộp các mẫu chéo độc lập qua nhiều năm với các đối tượng khác nhau (VD: GDP châu Á 2019 và châu Âu 2020 như Slide 15). Panel data theo dõi CÙNG một nhóm đối tượng qua nhiều thời điểm, ký hiệu GDPᵢₜ (VD: GDP các nước ASEAN từ 1990–2020). Việc phân biệt rất quan trọng vì Panel data có thông tin lặp lại của cùng đối tượng, cho phép áp dụng các phương pháp riêng (như hiệu ứng cố định) để kiểm soát các đặc điểm riêng không đổi theo thời gian.'
    },
    {
      id: 'e_m11_pval', moduleId: 'm11', level: 3,
      title: 'Trình bày kết luận kiểm định giả thuyết (Slide 22–24)',
      prompt: 'Dựa trên output R (Slide 24): t.test(x, mu = 12, alternative = "less") cho kết quả t = -0.41523, df = 4, p-value = 0.3496, 95% CI: (-Inf, 16.13417). Hãy trình bày đầy đủ 5 bước kết luận kiểm định ở mức ý nghĩa α = 5%.',
      rubric: [
        { label: 'Viết đúng cặp giả thuyết H₀: μ = 12 và H₁: μ < 12', weight: 2.5, keywords: ['h0', 'h₀', 'h1', 'h₁', '12', '<', 'less'] },
        { label: 'Nêu mức ý nghĩa α = 5% (0.05) và cỡ mẫu n = 5 (df = 4)', weight: 1.5, keywords: ['5%', '0.05', '0,05', 'n = 5', 'n=5', 'df'] },
        { label: 'So sánh đúng p-value = 0.3496 ≥ 0.05', weight: 2.5, keywords: ['0.3496', '0,3496', '>', '≥', 'lớn hơn'] },
        { label: 'Kết luận thống kê chuẩn: KHÔNG bác bỏ H₀ (không viết chấp nhận 100%)', weight: 2, keywords: ['không bác bỏ', 'chưa bác bỏ', 'not reject'] },
        { label: 'Kết luận kinh tế/ngữ cảnh rõ ràng (chưa đủ bằng chứng nói μ < 12)', weight: 1.5, keywords: ['chưa đủ bằng chứng', 'bằng chứng', 'trung bình', 'nhỏ hơn 12'] }
      ],
      modelAnswer: '(1) Cặp giả thuyết: H₀: μ = 12 vs H₁: μ < 12 (kiểm định 1 phía trái). (2) Mức ý nghĩa α = 5% = 0.05; từ df = 4 suy ra cỡ mẫu n = 5. (3) Kết quả từ R cho p-value = 0.3496 và t = −0.41523. (4) Vì p-value = 0.3496 ≥ 0.05 ⇒ Không bác bỏ H₀. (5) Kết luận: Ở mức ý nghĩa 5%, chưa có đủ bằng chứng thống kê để khẳng định giá trị trung bình tổng thể nhỏ hơn 12 (đồng nhất với khoảng tin cậy 95% một phía (−∞, 16.13417] vẫn chứa giá trị 12).'
    },
    {
      id: 'e_m6_corr_caus', moduleId: 'm6', level: 2,
      title: 'Phân tích tương quan ≠ nhân quả (Slide 8 & 18)',
      prompt: 'Một báo cáo thấy hệ số tương quan giữa “doanh thu bán kem” và “số người bị cháy nắng” là r = 0.85, từ đó kết luận “ăn kem gây cháy nắng”. Hãy dùng kiến thức Module 1 và Module 6 để phản biện nhận định này.',
      rubric: [
        { label: 'Đọc đúng ý nghĩa r = 0.85 (tương quan dương mạnh)', weight: 2.5, keywords: ['dương', 'mạnh', '0.85', '0,85', 'cùng tăng'] },
        { label: 'Khẳng định tương quan KHÔNG suy ra nhân quả', weight: 3, keywords: ['không', 'nhân quả', 'causation', 'tương quan'] },
        { label: 'Chỉ ra biến thứ ba / yếu tố gây nhiễu (nhiệt độ/mùa hè)', weight: 2.5, keywords: ['mùa hè', 'nắng', 'nhiệt độ', 'thời tiết', 'biến thứ ba', 'biến ẩn'] },
        { label: 'Liên hệ vai trò lý thuyết kinh tế/khoa học trong kiểm định', weight: 2, keywords: ['lý thuyết', 'kiểm định', 'mô hình', 'cơ chế'] }
      ],
      modelAnswer: 'Hệ số r = 0.85 chỉ cho thấy hai biến có tương quan tuyến tính dương mạnh (cùng tăng/giảm). Tuy nhiên trong Kinh tế lượng, tương quan KHÔNG đồng nghĩa với nhân quả. Ở đây tồn tại biến thứ ba là thời tiết mùa hè (nhiệt độ/nắng nóng) làm cả việc ăn kem lẫn số ca cháy nắng tăng cùng lúc. Muốn khẳng định quan hệ nhân quả (Slide 8) cần dựa vào lý thuyết/cơ chế logic và thiết kế mô hình kiểm định chặt chẽ.'
    }
  ];

  window.Etrics.questions = {
    mcq: mcq,
    calcTemplates: calcTemplates,
    essays: essays,
    getById: function (id) {
      return mcq.find(function (q) { return q.id === id; });
    },
    getModuleQuiz: function (moduleId) {
      return mcq.filter(function (q) { return q.moduleId === moduleId; });
    }
  };
})();
