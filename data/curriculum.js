/* =========================================================
   EtricsLab Curriculum Metadata (Extensible for Chapters 2-7)
   Grounded strictly in Etrics_Chap1.pptx (Bui Duong Hai - NEU)
   ========================================================= */
(function () {
  window.Etrics = window.Etrics || {};

  window.Etrics.curriculum = {
    courseTitle: 'Econometrics (Bachelor Degree)',
    lecturer: 'Bùi Dương Hải — Faculty of Mathematical Economics, NEU',
    contact: 'haibd@neu.edu.vn · www.mfe.edu.vn/buiduonghai',
    textbooks: [
      'Wooldridge, J.M. (2016), Introductory Econometrics: A Modern Approach, 6th Edition, Cengage Learning (Chapter 1, pp. 1–20).',
      'Using Econometrics (tài liệu tham khảo trên slide 2).'
    ],
    software: ['Eviews 10.0 (recommended)', 'Microsoft Excel (Data Analysis Toolpak)', 'Calculator', 'R, Python'],
    assessment: [
      { label: 'Attendance (Chuyên cần)', weight: '10%' },
      { label: 'Tests (Kiểm tra giữa kỳ)', weight: '40%' },
      { label: 'Final exam (Thi cuối kỳ)', weight: '50%' }
    ],
    // Extensible course roadmap from Slide 4
    chapters: [
      { id: 'ch1', number: 1, title: 'Introduction', status: 'active', note: 'Đang học — 12 module đầy đủ' },
      { id: 'ch2', number: 2, title: 'Simple Regression Model', status: 'upcoming', note: 'Sẽ mở rộng khi có slide Chương 2' },
      { id: 'ch3', number: 3, title: 'Multiple Regression Model', status: 'upcoming', note: 'Sẽ mở rộng khi có slide Chương 3' },
      { id: 'ch4', number: 4, title: 'Inference on Regression', status: 'upcoming', note: 'Sẽ mở rộng khi có slide Chương 4' },
      { id: 'ch5', number: 5, title: 'Dummy Variable Model', status: 'upcoming', note: 'Sẽ mở rộng khi có slide Chương 5' },
      { id: 'ch6', number: 6, title: 'Time Series Regression', status: 'upcoming', note: 'Sẽ mở rộng khi có slide Chương 6' },
      { id: 'ch7', number: 7, title: 'Model Specification', status: 'upcoming', note: 'Sẽ mở rộng khi có slide Chương 7' }
    ],
    dataSources: [
      { group: 'GSO (Tổng cục Thống kê)', title: 'Trang chủ GSO → Economics', url: 'https://www.gso.gov.vn/' },
      { group: 'GSO (Tổng cục Thống kê)', title: 'Báo cáo tình hình KT-XH hàng tháng', url: 'https://www.gso.gov.vn/bao-cao-tinh-hinh-kinh-te-xa-hoi-hang-thang/' },
      { group: 'GSO (Tổng cục Thống kê)', title: 'Niên giám thống kê 2021 (PDF)', url: 'https://www.gso.gov.vn/wp-content/uploads/2022/08/Sach-Nien-giam-TK-2021-1.pdf' },
      { group: 'GSO (Tổng cục Thống kê)', title: 'Sách trắng Doanh nghiệp Việt Nam 2022 (PDF)', url: 'https://www.gso.gov.vn/wp-content/uploads/2022/11/Sach-trang-DN-2022.pdf' },
      { group: 'GSO (Tổng cục Thống kê)', title: 'Tư liệu KT-XH 63 tỉnh/TP 2015–2021', url: 'https://www.gso.gov.vn/tin-tuc-thong-ke/2023/06/tu-lieu-kinh-te-xa-hoi-63-tinh-thanh-pho-truc-thuoc-trung-uong-2015-2021/' },
      { group: 'Thị trường chứng khoán VN', title: 'cophieu68.vn', url: 'https://www.cophieu68.vn/' },
      { group: 'Thị trường chứng khoán VN', title: 'finance.vietstock.vn', url: 'https://finance.vietstock.vn/' },
      { group: 'Quốc tế', title: 'IMF Data', url: 'https://www.imf.org/en/Data' },
      { group: 'Quốc tế', title: 'World Bank — World Development Indicators', url: 'https://databank.worldbank.org/source/world-development-indicators' },
      { group: 'Quốc tế', title: 'FRED (>800.000 chuỗi thời gian, >100 nước)', url: 'https://fred.stlouisfed.org/' }
    ],
    // Ordered exactly matching Chapter 1 requirements
    modules: [
      { id: 'm1', num: 1, group: '1.1 Khái niệm & Quy trình', title: 'Concept of Econometrics', titleVi: 'Khái niệm Kinh tế lượng', slides: 'Slide 1–8', estMin: 15, difficulty: 'Cơ bản', widget: null, summary: 'Hiểu Kinh tế lượng là gì, đối tượng nghiên cứu, 4 công cụ cốt lõi và mối quan hệ nhân quả.' },
      { id: 'm2', num: 2, group: '1.1 Khái niệm & Quy trình', title: 'Empirical Steps', titleVi: 'Các bước nghiên cứu thực nghiệm', slides: 'Slide 9–13, 29', estMin: 22, difficulty: 'Cơ bản', widget: 'empiricalSteps', summary: 'Nắm trọn 6 bước từ lý thuyết kinh tế, mô hình Keynesian C = β₀ + β₁Yᵈ + u đến ước lượng và kiểm định.' },
      { id: 'm3', num: 3, group: '1.3 Dữ liệu kinh tế lượng', title: 'Data in Econometrics', titleVi: 'Dữ liệu & Phân loại biến', slides: 'Slide 14–16, 27–28', estMin: 25, difficulty: 'Cơ bản', widget: null, summary: 'Phân biệt dữ liệu sơ cấp/thứ cấp, thực nghiệm/quan sát, 4 cấu trúc dữ liệu (chéo, chuỗi, gộp, bảng) và loại biến.' },
      { id: 'm4', num: 4, group: '1.4 Ôn tập Thống kê', title: 'Population and Sample', titleVi: 'Tổng thể và Mẫu', slides: 'Slide 17', estMin: 15, difficulty: 'Cơ bản', widget: null, summary: 'Phân biệt Parameter (tổng thể) và Statistic (mẫu) cùng bảng ký hiệu chuẩn từ Slide 17.' },
      { id: 'm5', num: 5, group: '1.4 Ôn tập Thống kê', title: 'Mean, Variance, SD, Standard Error', titleVi: 'Trung bình, Phương sai, Độ lệch chuẩn & Sai số chuẩn', slides: 'Slide 17 (có Bổ trợ)', estMin: 28, difficulty: 'Cơ bản → Trung bình', widget: null, summary: 'Hiểu bản chất và tự tính tay x̄, s², s và se(x̄) qua ví dụ thu nhập, điểm thi dễ hiểu.' },
      { id: 'm6', num: 6, group: '1.4 Ôn tập Thống kê', title: 'Covariance and Correlation', titleVi: 'Hiệp phương sai & Hệ số tương quan', slides: 'Slide 17, 18, 24', estMin: 25, difficulty: 'Trung bình', widget: 'correlationExplorer', summary: 'Đo mức độ cùng biến thiên của 2 biến định lượng, đọc biểu đồ phân tán r = 0.5, 0.8, -0.5, 0 và output R.' },
      { id: 'm7', num: 7, group: '1.4 Ôn tập Thống kê', title: 'Probability Distribution & Random Variable', titleVi: 'Biến ngẫu nhiên & Phân phối xác suất', slides: 'Slide 19', estMin: 20, difficulty: 'Trung bình', widget: null, summary: 'Hiểu biến ngẫu nhiên X, phân phối rời rạc (Σpᵢ = 1) và phân phối liên tục (hàm mật độ f(x)).' },
      { id: 'm8', num: 8, group: '1.4 Ôn tập Thống kê', title: 'Expected Value, Variance & Normal Distribution', titleVi: 'Kỳ vọng, Phương sai & Phân phối chuẩn', slides: 'Slide 19 (có Bổ trợ)', estMin: 28, difficulty: 'Trung bình', widget: 'normalExplorer', summary: 'Nắm vững E(X), Var(X), σₓ và phân phối chuẩn X ~ N(μ, σ²) kèm mô phỏng đường cong hình chuông.' },
      { id: 'm9', num: 9, group: '1.4 Ôn tập Thống kê', title: 'Estimator, Estimate, Unbiasedness & Efficiency', titleVi: 'Ước lượng, Tính không chệch & Tính hiệu quả', slides: 'Slide 20', estMin: 22, difficulty: 'Trung bình → Khó', widget: 'targetExplorer', summary: 'Phân biệt công thức ước lượng vs con số ước lượng; hiểu tiêu chí E(θ̂) = θ và phương sai nhỏ nhất qua bia bắn.' },
      { id: 'm10', num: 10, group: '1.4 Ôn tập Thống kê', title: 'Confidence Interval', titleVi: 'Khoảng tin cậy', slides: 'Slide 21, 24', estMin: 28, difficulty: 'Trung bình → Khó', widget: 'ciCalculator', summary: 'Hiểu ý nghĩa độ tin cậy (1 − α), tự tính khoảng tin cậy 95% cho μ bằng công thức x̄ ± t·s/√n.' },
      { id: 'm11', num: 11, group: '1.4 Ôn tập Thống kê', title: 'Hypothesis Testing, Critical Value & P-value', titleVi: 'Kiểm định giả thuyết, Giá trị tới hạn & P-value', slides: 'Slide 22–24', estMin: 35, difficulty: 'Trọng tâm thi', widget: 'hypothesisExplorer', summary: 'Thành thạo H₀/H₁, miền bác bỏ, quy tắc P-value < α, giải trọn Example 1.1 và đọc kết quả t.test trong R.' },
      { id: 'm12', num: 12, group: 'Tổng kết Chương 1', title: 'Tổng ôn & Luyện đề Chapter 1', titleVi: 'Tổng ôn, VHLSS, Firm.2019.HN & Chuẩn bị thi', slides: 'Slide 24–29', estMin: 30, difficulty: 'Tổng hợp', widget: null, summary: 'Hệ thống hóa toàn bộ kiến thức Chương 1, bài tập VHLSS, bài tập sách Wooldridge, nguồn dữ liệu và checklist thi.' }
    ],
    lessons: {}
  };
})();
