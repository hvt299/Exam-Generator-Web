# Bàn giao ExamGen PRO cho phiên làm việc tiếp theo

**Trạng thái** — Đợt nâng cấp giao diện U0–U5 đã hoàn tất nghiệm thu kỹ thuật. Cả hai repo Web và Backend dùng nhánh `feature/examgen-ui-refresh`, tách từ `main`. Chủ dự án sẽ tự mở PR từ nhánh này vào `dev` ở từng repo, rồi từ `dev` vào `main`. Khi phát hành, cập nhật Backend trước Web vì Web cần giá trị khởi tạo lượt trộn do API mới trả về.

## Những gì đã bàn giao

| Đợt | Kết quả |
| --- | --- |
| U0 | Lưu ảnh hiện trạng, đề Word hợp lệ, đề thiếu đáp án và gói ZIP mẫu. Phát hiện 6/8 ô trong Excel lệch bản xem trước. |
| U1–U2 | Thống nhất tên ExamGen PRO, tiêu đề tab theo tác vụ và font Be Vietnam Pro. Trang chủ có nút “Trộn đề từ Word”. Trang hướng dẫn có tệp tải về, ví dụ đánh dấu đáp án và cách sửa lỗi. |
| U3 | Chọn tệp bằng bàn phím, hiển thị dải mã đề và giữ cấu hình khi quay lại. Nhóm tùy chọn đánh số, nhãn đáp án, đầu/chân trang và tên tệp xuất. |
| U4 | Backend dùng lại thứ tự hoán vị của lượt xem trước khi xuất Word và Excel. Web yêu cầu kiểm định lại khi quay về chỉnh dữ liệu. Đây là thay đổi liên repo cần đi cùng đợt UI. |
| U5 và tinh chỉnh cuối | Logo chữ E liền nét và favicon cùng hình, ảnh bàn soạn đề, màu xanh bảng trên nền giấy ấm. Các trang dùng bảng màu chung trong globals.css. Trang chủ có chuyển động nhẹ, tôn trọng chế độ giảm chuyển động. |

**Mốc kiểm chứng** — Với đề mẫu U0, bốn mã 101–104, phần I từ câu 1 và phần II từ câu 11, cả 8 ô khớp giữa màn hình, Word và Excel, kể cả khi tải lại ở giao diện sáng/tối. Đã thử bằng bàn phím ở 360 px. Bốn đề xuất PDF từ Word sau khi chọn A4 đều vừa một trang. Còn hai việc cần người dùng thực tế: mời giáo viên tự trộn đề và tìm đáp án theo mã, sau đó in thử trên máy in trường. [Bộ mẫu và báo cáo U0](U0-AUDIT.md) · [Nghiệm thu U5 và PDF A4](u5/README.md)

## Lộ trình sau đợt UI

| Giai đoạn | Phạm vi đã thống nhất |
| --- | --- |
| 1 · Ngân hàng câu hỏi và AI | **1A** lưu, sửa, lọc câu hỏi theo môn, lớp, chủ đề, mức độ và loại câu. **1B** AI sinh bản nháp cho trắc nghiệm, đúng/sai, trả lời ngắn và tự luận; giáo viên sửa và duyệt trước khi sử dụng. **1C** cho Exam Generator lấy đúng phiên bản câu đã duyệt và lưu ánh xạ đáp án theo mã đề. |
| 2 · Mẫu đề và chấm tự động | Mẫu đề, phiếu trả lời A4, nhận diện phiếu, ghép mã đề với ma trận, rà soát ô tô mơ hồ rồi xuất kết quả. |
| 3 · Worksheet Studio | Tạo phiếu bài tập từ ngân hàng, xuất PDF, bổ sung giấy ô ly, luyện viết và chính tả. |
| 4 · Trò chơi tương tác | Bắt đầu với Quiz Battle và Đúng/Sai, sau đó thêm ghép cặp, vòng quay và trò đố tăng dần mức thưởng. |
| 5 · Quản lý và thống kê | Liên kết đề, phiếu, học liệu và lần chấm; tổng hợp kết quả theo đề, lớp và câu hỏi trên dashboard. |

**Nguyên tắc tiếp tục** — Giữ luồng trộn Word hiện có. Dùng ngân hàng câu hỏi chung cho đề thi, trò chơi và phiếu học tập. Tách module theo nghiệp vụ, hỗ trợ Word/Excel/PDF, ưu tiên bản in và tiếng Việt. Tiếp tục dùng quy chuẩn nhận diện chung và bo góc có chừng mực. Chia nhỏ từng đợt, kiểm tra đầu ra rồi review trước khi commit và push. [Task Plan và tiêu chí từng đợt](TASK-PLAN.md) · [Quy chuẩn UI hiện hành](UI-GUIDE.md)

**Điểm bắt đầu cho chat mới** — Sau khi chủ dự án hoàn tất PR, kiểm tra nhánh đã tích hợp ở cả hai repo. Khi bắt đầu mở rộng sản phẩm, triển khai **1A · Question Bank** trên nhánh riêng cho giai đoạn đó. Các thay đổi cục bộ có sẵn ở package-lock.json của hai repo và AGENTS.md của Web nằm ngoài đợt giao diện.
