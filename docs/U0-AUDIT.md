# U0 · Hiện trạng giao diện và luồng trộn đề

**Ưu tiên U1:** thống nhất cách nhận ra sản phẩm ở logo, favicon và tiêu đề tab. **Vấn đề chức năng cần theo dõi ngay:** với cùng mã 101, đáp án phần I trên màn hình và trong Excel đã khác nhau sau khi bấm tải. Cần xử lý trước khi giáo viên có thể dùng bản xem trước để kiểm tra bộ đề sắp in.

## Phạm vi quan sát

Chạy web cục bộ từ nền main b216072, backend đang ở dev 99ed8fe (cùng cây mã nguồn với main 08429c0). Dùng Edge, chế độ sáng, chụp vùng nhìn đầu trang sau khi tải xong. Kích thước điện thoại là viewport mô phỏng. Đây là kiểm tra thao tác trên trình duyệt; phản hồi của giáo viên thực tế thuộc U5.

| Trang | Máy tính 1440 × 900 | Điện thoại 360 × 800 |
| --- | --- | --- |
| Trang chủ | [Ảnh trang chủ](u0/trang-chu-1440.png) | [Ảnh trang chủ](u0/trang-chu-360.png) |
| Hướng dẫn | [Ảnh hướng dẫn](u0/huong-dan-1440.png) | [Ảnh hướng dẫn](u0/huong-dan-360.png) |
| Trộn đề | [Ảnh bước nhập tệp](u0/tron-de-1440.png) | [Ảnh bước nhập tệp](u0/tron-de-360.png) |

Ở sáu lần đo, chiều rộng tài liệu bằng chiều rộng viewport. Cả ba trang cùng hiển thị tiêu đề tab “ExamGen PRO - Hệ thống Trộn Đề Thi Trắc Nghiệm Thông Minh”.

## Chạy lại từ giao diện

1. Vào **Trộn đề thi**, chọn [tệp thiếu đáp án](u0/thieu-dap-an.docx), bấm **Tiếp tục: Cấu hình thông số**, giữ mặc định rồi **Kiểm định & Xem trước Ma trận**. Hệ thống trả về lỗi NO_CORRECT_ANSWER ở câu “Tổng của 2 và 3 bằng bao nhiêu?”, kèm hướng dẫn gạch chân đáp án đúng trong Word.
2. Mở lại trang trộn đề và chọn [tệp hợp lệ](u0/de-mau.docx). Hai mẫu tự soạn có cùng hai câu, tệp hợp lệ gạch chân thêm “B. 5”. Phần II có bốn ý với đáp án gốc lần lượt Đ, S, Đ, S.
3. Chọn 4 mã đề, mã đầu 101, giữ lựa chọn bốn phần. Chọn **Đánh số riêng lẻ cho từng phần**, nhập lần lượt 1, 11, 1, 1. Giữ các mặc định khác, tắt đầu/chân trang. Bấm kiểm định. Bảng có bốn cột mã 101–104 và hai dòng “P.I - C1”, “P.II - C11”. [Ảnh ma trận thực tế](u0/ma-tran.png)
4. Bấm **Tải Xuống Trọn Bộ Đề** ngay trong lượt vừa xem. [Gói ZIP của lượt kiểm tra](u0/Bo_De_Thi.zip) chứa Ma_de_101.docx đến Ma_de_104.docx và Dap_an_excel.xlsx. Mở bảng tính và đối chiếu từng dòng với màn hình của chính lượt đó. Khi chạy lại, thứ tự đáp án có thể thay đổi.

| Dữ liệu đã ghi, theo thứ tự mã 101 / 102 / 103 / 104 | P.I - C1 | P.II - C11 |
| --- | --- | --- |
| Màn hình xem trước | D / A / D / D | ĐSĐS / SĐĐS / SĐSĐ / SĐĐS |
| Excel trong ZIP | A / C / C / D | SĐĐS / SĐSĐ / SĐSĐ / ĐSĐS |

## Các điểm cần cải thiện

| Bước | Quan sát và ảnh hưởng | Đợt xử lý và tiêu chí đối chiếu |
| --- | --- | --- |
| Nhận diện trên tab | Ba tiêu đề giống nhau. Khi mở hướng dẫn cạnh công cụ, giáo viên khó chọn lại đúng tab. Header hiện dùng biểu tượng FileStack trong nền chuyển sắc và tách chữ PRO thành nhãn riêng. | U1 · Dùng tiêu đề riêng cho mỗi tác vụ. Thử biểu tượng tờ đề cùng logo chữ trên nền sáng/tối, kiểm tra favicon ở 16 px và đối chiếu ảnh 360 px. |
| Điều hướng | Header có cả liên kết “Trộn đề thi” và nút “Trộn đề ngay” trên máy tính. Trong mã Header, menu di động ẩn từ sm còn thanh điều hướng chỉ hiện từ md, khiến lối đi trực tiếp đến hướng dẫn ở header bị gián đoạn giữa hai mốc. | U2 · Giữ một hành động chính rõ ràng. Kiểm tra liên kết Hướng dẫn tại 360, 700 và 1440 px, bằng chuột và bàn phím. |
| Chuẩn bị Word | Tiêu đề checklist ghi “8 lỗi thường gặp” nhưng nội dung liệt kê 9 mục. Trường hợp thiếu đáp án đã có vị trí và gợi ý sửa cụ thể. | U2/U3 · Đồng bộ tiêu đề với nội dung, giữ vị trí câu và gợi ý Ctrl+U khi bố trí lại thông báo. |
| Cấu hình | Với đề chỉ có phần I và II, mặc định vẫn chọn cả bốn phần. Khi bật đánh số riêng, giáo viên thấy cả bốn ô số bắt đầu. | U3 · Làm rõ quan hệ giữa phần đã chọn và ô cấu hình. Kiểm tra mẫu trên sau khi đổi lựa chọn và quay lại. |
| Đối chiếu và tải | Mã và nhãn câu giữ nguyên nhưng 6/8 ô đáp án giữa preview và Excel khác nhau. Web gửi hai yêu cầu độc lập đến preview và mix-multi, yêu cầu tải gửi lại tệp và cấu hình. | U4 · Dùng cùng kết quả trộn cho xem trước và tải. Nghiệm thu bằng cách đối chiếu cả 8 ô, nội dung Word của từng mã và thao tác tải lại. |

[Quay lại kế hoạch phát triển](TASK-PLAN.md) · [Quy chuẩn nhận diện cho U1](UI-GUIDE.md)
