# U5 · Nghiệm thu giao diện

Kiểm tra trên Edge với web production và backend U4 cục bộ. Dùng hai tệp trong bộ mẫu U0. Chạy độc lập ở chế độ sáng và tối với viewport 360 × 800.

| Tác vụ | Kết quả |
| --- | --- |
| Trang chủ, hướng dẫn, công cụ | Cả ba trang vừa chiều rộng 360 px, dùng Be Vietnam Pro. Nút trộn đề nằm trong màn hình đầu. Tương phản chữ/nền nút chính ở trang chủ đạt 8,16:1 khi sáng và 12,13:1 khi tối. |
| Bàn phím | Dùng Tab đến nút chọn Word, Enter mở hộp chọn. Kiểm định tệp lỗi, quay lại, xóa và chọn lại tệp hợp lệ. Mở thiết lập đánh số, chọn phần bằng phím Space. Sau chuyển bước, tiêu điểm trở về vùng công cụ. Bảng đáp án nhận tiêu điểm và cuộn được bằng phím mũi tên. |
| Đối chiếu đầu ra | Mỗi chế độ tạo 4 mã 101–104. So sánh trực tiếp hai dòng của bảng với Excel và với nhãn đứng trước số 5 cùng thứ tự các ý đúng/sai trong từng DOCX. Khớp 8/8 ô ở mỗi chế độ, kể cả khi tải lại. |
| A4 | Đề U0 dùng Letter. Mở từng DOCX bằng Microsoft Word, chọn khổ A4 cho bản in và xuất PDF. Bốn bản đều một trang 595,32 × 841,92 pt. Kiểm tra hình trang mã 101 thấy đủ hai câu, các lựa chọn và mã đề nằm trong lề. [Bản in thử mã 101](de-101-a4.pdf) |
| Nhận diện | Logo chữ E liền nét, favicon và chữ ExamGen PRO cùng một hệ hình. Đã giải mã favicon ICO tại ba kích thước 16, 32, 48 px. [Logo ở kích thước giao diện](logo.png) |
| Ảnh giao diện | [Trang chủ 360 px sáng](trang-chu-360-light.png) · [Trang chủ 360 px tối](trang-chu-360-dark.png) · [Trang chủ máy tính](../../public/demo/landing.png) |

Đã đưa bảng màu giao diện về globals.css, thêm viền tiêu điểm cho điều khiển và nối nhãn với các ô thông tin đầu trang. Ảnh bàn soạn đề được tạo bằng ImageGen tích hợp và lưu thành public/ban-soan-de.jpg. Mô tả tạo ảnh: ảnh tĩnh vật chụp từ trên cao, bàn giáo viên với phiếu trắc nghiệm, bút chấm đỏ, sổ xanh và ánh sáng cửa sổ lớp học.

Phần cần nghiệm thu trực tiếp còn lại là giáo viên tự trộn đề, tìm đáp án một mã và ghi bước cần trợ giúp. Bản in được kiểm tra qua PDF của Word; chưa in trên máy in trường học.
