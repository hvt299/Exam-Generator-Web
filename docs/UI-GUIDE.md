# Quy chuẩn đề xuất cho giao diện ExamGen PRO

Dùng cho trang chủ, công cụ giáo viên, hướng dẫn, màn hình học sinh và bản in. Quy ước hiện hành được cập nhật ở U5. Kết quả U1 bên dưới ghi lại phiên bản trước.

| Thành phần | Quy ước | Cách kiểm tra |
| --- | --- | --- |
| Tên web | Giữ **ExamGen PRO** để người dùng hiện tại nhận ra sản phẩm. Tiêu đề tab theo tác vụ, ví dụ “Trộn đề từ Word · ExamGen PRO”. Trang chủ nêu tác vụ trộn đề từ Word. | Đọc tiêu đề tab để phân biệt công cụ và hướng dẫn. |
| Logo và favicon | Biểu tượng chữ E liền nét, ba cạnh xiên gợi mép xấp giấy. Dùng một màu cho biểu tượng và chữ ExamGen PRO, giữ khoảng trống quanh hình. Logo và favicon sử dụng cùng đường nét SVG. | Kiểm tra độc lập ở 16 và 32 px, trên thanh điều hướng sáng và tối. |
| Màu | Dùng xanh bảng cho nhận diện và nút chính, nền giấy ấm cho trang chủ. Các thang màu accent, ink, positive, notice và danger trong app/globals.css dùng chung cho cả ba trang. Dùng biến màu theo vai trò trong globals.css. Trạng thái lỗi, đạt và cần xem lại có cả chữ hoặc biểu tượng. | Đo tương phản chữ thường tối thiểu 4,5:1 trên nền thực tế ở cả hai chế độ. |
| Chữ | Giữ Be Vietnam Pro đang được nạp kèm bộ ký tự tiếng Việt. Nội dung 16 px, nhãn và bảng 14–16 px, giãn dòng khoảng 1,5. Dùng chữ số cùng độ rộng cho mã đề và điểm. | Kiểm tra “Đề kiểm tra giữa kỳ”, “Nguyễn Thị Ánh”, mã 001 và điểm 8,25 ở kích thước thật. |
| Bo góc và phân cấp | Đề xuất 4–6 px cho ô nhập và nút, 8 px cho hộp thoại. Bảng và tờ đề xem trước có thể để góc vuông. Dạng viên thuốc dành cho bộ lọc ngắn. Dùng khoảng trắng, đường kẻ mảnh và tiêu đề nhóm để phân chia biểu mẫu. | Trong bước cấu hình, đọc lướt được nhóm số mã đề, đánh số và thiết lập in. Mỗi bước có một hành động chính nổi bật. |
| Hình ảnh và lời dẫn | Dùng ảnh bản xem trước đề, phiếu và ma trận thực tế đã ẩn danh. Ưu tiên nhãn “Chọn tệp Word”, “Xem ma trận đáp án”, “Tải bộ đề”. Bỏ huy hiệu quảng bá, nền chuyển sắc hoặc hiệu ứng lặp lại khi chúng chiếm chỗ hướng dẫn thao tác. | Mỗi dòng giới thiệu giúp giáo viên biết cần chuẩn bị gì, thao tác gì hoặc nhận được tệp gì. |
| Lớp học và bản in | Màn hình trình chiếu ưu tiên câu hỏi, lựa chọn và cỡ chữ lớn. Màn hình giáo viên dành chỗ cho cấu hình và đáp án. Bản in A4 dùng chữ tối, nền trắng, ẩn điều hướng và nút bấm. | Chiếu thử từ cuối lớp và in thử một trang có dấu tiếng Việt, bảng, mã đề. |

## Mẫu phản hồi theo tình huống

- Trước khi chọn tệp, ghi định dạng được chấp nhận và đặt liên kết hướng dẫn ngay cạnh ô tải lên.
- Khi phát hiện lỗi, tận dụng vị trí mà bộ đọc tệp xác định được. Ví dụ, nếu thiếu đáp án ở câu 12, hiển thị “Câu 12 thiếu đáp án đúng. Kiểm tra lại câu này trong tệp Word rồi tải lại”.
- Khi xử lý, giữ nguyên cấu hình, hiển thị tên thao tác đang chạy và ngăn gửi trùng. Khi hoàn tất, hiển thị số mã đề thực tế và nút tải.
- Khi duyệt câu do AI sinh, hiển thị câu hỏi, đáp án và mức độ nhận thức cùng nhau. Dùng nhãn hành động “Lưu bản nháp” và “Duyệt câu hỏi” để giáo viên biết câu nào có thể dùng trong đề.

Khi nghiệm thu, đi hết tác vụ bằng phím Tab và Enter, kiểm tra dấu hiệu focus, phóng to 200% và thử bảng trên điện thoại. Đối chiếu kết quả với [kế hoạch theo đợt](TASK-PLAN.md).

## Kết quả U1

Header và Footer dùng chung logo chữ ExamGen PRO với [biểu tượng tờ đề đơn sắc](../public/exam-sheet.svg). Favicon ICO dùng cùng nét vẽ trên nền giấy ở 16, 32 và 48 px. Tiêu đề tab lần lượt là “Trang chủ · ExamGen PRO”, “Trộn đề từ Word · ExamGen PRO” và “Hướng dẫn soạn đề Word · ExamGen PRO”.

Đã kiểm tra ba trang bằng Edge ở chiều rộng 360 và 1440 px, trong chế độ sáng và tối. Cả 12 trường hợp đều tải Be Vietnam Pro, hiển thị đúng tiêu đề và có chiều rộng tài liệu bằng viewport. Tương phản chữ/nền của nút chính ở Header đo từ màu trình duyệt hiển thị đạt 7,16:1 ở chế độ sáng và 9,13:1 ở chế độ tối. Bộ đề mẫu U0 đi được từ chọn tệp đến xem ma trận ở cả hai chế độ. Kiểm tra bản in vật lý thuộc đợt U5.
