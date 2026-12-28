# EtricsLab — Website Học Kinh Tế Lượng Cá Nhân Hóa (Chapter 1)

Website học tập được xây dựng trực tiếp từ tài liệu **`Etrics_Chap1.pptx`** (29 slides — GV: Bùi Dương Hải, Khoa Toán Kinh tế, NEU), tối ưu cho người **mất gốc bắt đầu từ con số 0**, hướng tới mục tiêu **7–8+ điểm**.

## Cách mở website (không cần cài Node.js hay npm)

1. **Cách nhanh nhất:** Mở trực tiếp file [`index.html`](./index.html) bằng Chrome / Edge / Cốc Cốc.
2. **Cách chạy qua HTTP server nội bộ (`localhost:5173`):** Mở PowerShell tại thư mục này và chạy:
   ```powershell
   powershell -ExecutionPolicy Bypass -File .\start-server.ps1
   ```
   Sau đó truy cập `http://localhost:5173/`.

> **Ghi chú môi trường:** Máy hiện tại chưa cài Node.js / npm / Python nên website được triển khai theo kiến trúc **HTML5 + CSS3 + JavaScript thuần có cấu trúc mô-đun rõ ràng** (hoạt động 100% offline, không phụ thuộc CDN, không cần build step, vẫn tách biệt hoàn toàn dữ liệu bài học, ngân hàng câu hỏi, flashcards và logic xử lý).

## 8 Trang & Tính năng chính

1. **Dashboard:** Tổng quan 12 module, tỷ lệ hoàn thành chương, điểm TB kiểm tra, số câu đã luyện, chủ đề yếu / nắm vững, lịch sử học tập và gợi ý bài tiếp theo.
2. **Learning Path:** Đầy đủ 12 module theo đúng thứ tự `Etrics_Chap1.pptx` + lộ trình mở rộng sẵn cho Chương 2–7 (Slide 4).
3. **Lesson Detail (9 bước sư phạm):** Mỗi module đều đi theo trình tự Giới thiệu → Giải thích → Bản chất → Ví dụ thực tế → Công thức & giải thích ký hiệu → Ví dụ tính toán từng bước (có nút hiện/ẩn gợi ý) → Phân biệt dễ nhầm → Ứng dụng thi cử → Kiểm tra cuối module. Kèm **từ điển thuật ngữ Anh–Việt** và **nhãn minh bạch**: `Nội dung slide` vs `Bổ trợ nền tảng`.
   - Mô phỏng tương tác tích hợp sẵn trong bài học: Sơ đồ 6 bước thực nghiệm (M2), Biểu đồ phân tán tương quan r (M6), Đường cong chuẩn `N(μ, σ²)` (M8), 3 bia bắn Unbiased/Efficient (M9), Máy tính Khoảng tin cậy (M10), Miền bác bỏ & P-value (M11).
4. **AI Gia sư cá nhân:** 5 chế độ (`Học từ đầu`, `Giải thích dễ hiểu`, `Giải bài tập từng bước`, `Hỏi đáp với AI`, `Ôn tập kiến thức cũ`). Có cơ chế **Socratic** (không đưa thẳng đáp án khi bạn hỏi kết quả) và phát hiện lỗ hổng kiến thức từ dữ liệu làm bài thật.
5. **Practice (Không giới hạn):**
   - **A. Trắc nghiệm:** 36 câu (4 đáp án tự trộn), giải thích rõ tại sao đáp án đúng VÀ tại sao **từng** đáp án còn lại sai.
   - **B. Tính toán:** 6 dạng bài tập **tự sinh biến thể số ngẫu nhiên**, có gợi ý, hướng dẫn từng bước và chẩn đoán lỗi tính toán thường gặp.
   - **C. Tự luận:** 4 đề tự luận chấm theo thang Rubric 10 điểm, chỉ rõ ý còn thiếu và mở đáp án mẫu sau khi nộp.
6. **Flashcards (Spaced Repetition SM-2):** Bộ thẻ Thuật ngữ tiếng Anh, Công thức, **Câu làm sai (tự động gom vào khi làm sai)** và Danh sách lỗi sai thường gặp.
7. **Progress Tracking:** Biểu đồ tiến độ từng module, biểu đồ đường điểm Thi thử, thống kê theo dạng/Level 1–3, sao lưu/khôi phục JSON. **Quy tắc nghiêm ngặt:** Chỉ mở đọc bài giảng KHÔNG bao giờ được tính là *Đã nắm vững*.
8. **Exam Simulation:** 3 chế độ đề tổng hợp có đồng hồ đếm ngược (12 / 20 / 36 câu), chấm thang 10 và phân tích điểm từng module.

## Bảo mật tích hợp AI API (nếu muốn gắn LLM thật)

- Frontend **tuyệt đối không chứa hoặc lưu API key**.
- Mặc định AI Gia sư chạy bằng **bộ tri thức Chapter 1 nội bộ (100% offline)**.
- Nếu muốn gắn LLM thật (Gemini / OpenAI / v.v.), hãy dựng một **backend proxy** an toàn giữ API key ở server (biến môi trường), nhận `POST` JSON `{ message, mode, moduleId, summary }` và trả về `{ reply }`, rồi dán URL endpoint vào mục **⚙ Kết nối AI Proxy** trong trang **AI Gia sư**.
