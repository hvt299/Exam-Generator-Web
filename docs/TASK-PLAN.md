# ExamGen PRO · Kế hoạch phát triển theo đợt

Mục tiêu đầu tiên là giúp giáo viên đi từ một tệp đề gốc đến bộ đề in và ma trận đáp án với ít thao tác dò tìm hơn. Bảy phân hệ cùng phục vụ một quy trình. Trên giao diện, chỉ mở lối vào khi phân hệ đã có tác vụ sử dụng được.

## Điểm xuất phát

Web đã có trang chủ, hướng dẫn và công cụ trộn đề ba bước. Trang công cụ đang quản lý cả tệp nguồn, cấu hình từng phần, đầu trang, chân trang, xem trước, lỗi dữ liệu và tải kết quả. Các tùy chọn này có giá trị đối với giáo viên đã quen dùng. Khi sắp xếp lại, cần kiểm tra cả trường hợp cấu hình nâng cao. Web đã có giao diện sáng/tối, font tiếng Việt và biến màu dùng chung. Backend NestJS có module xử lý DOCX. Nhận định hiện trạng dựa trên mã nguồn, việc quan sát sử dụng thực tế nằm ở đợt U0.

## Ưu tiên trước mắt · Hoàn thiện giao diện

Mỗi dòng là một phần có thể bàn giao và nghiệm thu riêng. Dùng [quy chuẩn UI và nhận diện](UI-GUIDE.md) khi thiết kế và rà soát thay đổi.

| Đợt | Việc thực hiện | Điều kiện hoàn tất |
| --- | --- | --- |
| U0 · Ghi nhận hiện trạng | Chụp ba trang ở máy tính và điện thoại. Ghi lại hành trình trộn một đề mẫu ẩn danh, thêm một tệp có lỗi và một cấu hình đánh số theo phần. Lưu các lựa chọn đầu vào, ảnh ma trận và danh sách tệp đầu ra để đối chiếu. | Có bộ mẫu chạy lại được và danh sách điểm vướng gắn với bước cụ thể. |
| U1 · Nhận diện | Chốt cách viết tên, vẽ logo và favicon cùng hình gốc, cập nhật tiêu đề tab, Header, Footer. Áp dụng bảng màu và thang chữ trong globals.css và layout. | Đọc được tên trên điện thoại, nhận ra favicon ở 16 px, dấu tiếng Việt rõ ở cả hai chế độ. |
| U2 · Trang chủ và hướng dẫn | Đặt “Trộn đề từ Word” ở vị trí chính. Trang hướng dẫn cho xem ví dụ định dạng đầu vào, lỗi thường gặp và kết quả. Cập nhật ảnh hướng dẫn khi giao diện công cụ thay đổi. | Từ trang chủ, giáo viên mở được công cụ trong một lần bấm và tìm được cách chuẩn bị tệp. |
| U3 · Nhập tệp và cấu hình | Trong app/generator/page.tsx, làm rõ ba bước, tên tệp, số mã đề và mã bắt đầu. Nhóm đánh số từng phần, định dạng nhãn, đầu/chân trang và tên tệp xuất vào các mục có tiêu đề cụ thể. | Chọn tệp bằng bàn phím được. Khi quay lại bước trước, tệp và các giá trị đã nhập còn nguyên. Chạy lại cấu hình nâng cao U0. |
| U4 · Xem trước và tải | Đặt lỗi cạnh dữ liệu cần sửa, giữ phản hồi khi đang xử lý. Bảng ma trận có tiêu đề hàng/cột rõ, cuộn ngang trên màn hình hẹp. Ghi rõ nội dung gói tải. | Với tệp hợp lệ, mở được Word và Excel trong ZIP, đối chiếu mã đề và đáp án với bản xem trước của chính lần trộn đó. Với tệp lỗi, xác định được vị trí cần sửa và thử lại. |
| U5 · Nghiệm thu UI | Chạy lại U0 ở hai chế độ màu, kiểm tra bàn phím, màn hình 360 px, bản in A4. Mời giáo viên thử trộn và tìm đáp án cho một mã đề. | Ghi lại bước người thử cần trợ giúp, sửa các lỗi cản trở hoàn thành, cập nhật ảnh hướng dẫn và đối chiếu đầu ra trước khi mở rộng. |

## Các đợt mở rộng

Thứ tự trong từng giai đoạn phản ánh phụ thuộc dữ liệu. Mỗi đợt kết thúc bằng một tác vụ giáo viên có thể kiểm tra.

| Giai đoạn / đợt | Phạm vi bàn giao | Nghiệm thu |
| --- | --- | --- |
| 1A · Question Bank | Thiết kế câu hỏi có ID, phiên bản, loại câu, nội dung, đáp án hoặc hướng dẫn chấm, môn, lớp, chủ đề và mức độ nhận thức. Làm màn hình tạo, sửa và lọc. | Lưu và tìm lại được một câu thuộc mỗi loại trắc nghiệm, đúng/sai, trả lời ngắn và tự luận. |
| 1B · AI Question Generator | Sinh bản nháp theo loại câu và mục tiêu bài học. Giáo viên xem nội dung, đáp án, mức độ rồi sửa, duyệt hoặc loại từng câu. | Tác vụ lấy câu cho học liệu chỉ chọn được câu đã duyệt. Lỗi khi sinh lại vẫn giữ được phần giáo viên đã sửa. |
| 1C · Kết nối trộn đề | Cho chọn câu từ ngân hàng để lập đề. Ghi phiên bản câu và ánh xạ đáp án theo mã đề. | Hai mã đề có đáp án khớp sau đảo. Sửa câu trong ngân hàng vẫn tra được đáp án của lần xuất cũ. Luồng nhập Word vượt lại U5. |
| 2A · Exam Templates | Tạo mẫu đề và phiếu trả lời gắn với mã đề, số câu và khổ A4. Xuất Word cho đề và PDF cho bản in cố định. | In thử đề và phiếu cùng mã, kiểm tra mép trang, vị trí ô tô và ngắt trang với đề dài. |
| 2B · Automatic Grading | Đọc phiếu theo mẫu 2A, ghép mã đề với ma trận 1C. Đưa ô mờ, tô nhiều hoặc mã lạ vào hàng đợi giáo viên rà soát. | Chạy bộ phiếu đã chấm tay, đối chiếu từng câu, xác nhận trường hợp mơ hồ rồi xuất bảng điểm Excel. |
| 3A · Worksheet Studio | Chọn câu đã duyệt theo chủ đề, chỉnh thứ tự và khoảng trống làm bài. | Xuất PDF A4 cho một phiếu nhiều trang, kiểm tra câu và vùng viết ở chỗ ngắt trang. |
| 3B · Luyện viết | Thêm giấy ô ly, mẫu chữ tiếng Việt và đoạn chính tả do giáo viên nhập. | Bản in 100% có kích thước ô theo cấu hình, dấu thanh và dòng mẫu ngay hàng. |
| 4A · Trò chơi đầu tiên | Dùng câu đã duyệt cho Quiz Battle và Đúng/Sai. Tách màn hình điều khiển của giáo viên và màn hình câu hỏi cho học sinh. | Chạy hết một lượt chơi, hiện đáp án đúng thời điểm và tổng điểm đúng. |
| 4B · Các dạng chơi còn lại | Thêm ghép cặp, vòng quay và trò đố tăng dần mức thưởng với tên, đồ họa và nội dung riêng. | Giáo viên chọn được bộ câu phù hợp từng dạng và chơi lại với thứ tự mới. |
| 5A · Quản lý tài liệu | Liên kết đề, mẫu phiếu, học liệu và lần chấm. Tìm theo môn, lớp, ngày tạo. | Từ một lần chấm mở lại đúng đề và phiếu đã dùng. |
| 5B · Dashboard và thống kê | Tổng hợp kết quả theo đề, lớp, câu hỏi. Hoàn thiện điều hướng theo tác vụ thường dùng sau khi có dữ liệu thực tế. | Tổng số bài và điểm trên dashboard khớp bảng Excel của cùng tập kết quả. |

## Luồng dữ liệu mục tiêu

```mermaid
flowchart TD
    AI[Sinh câu hỏi AI] --> R[Giáo viên kiểm duyệt]
    R --> B[Ngân hàng câu hỏi]
    B --> E[Trộn đề và lưu ma trận theo mã]
    B --> G[Trò chơi tương tác]
    B --> W[Phiếu học tập]
    E --> T[Mẫu đề và phiếu trả lời]
    T --> P[In và thu phiếu]
    P --> C[Chấm bài]
    E --> C
    C --> S[Kết quả và thống kê]
```

Giữ phần đọc Word, trộn đề, trình bày bản in và chấm bài thành các module có đầu vào, đầu ra rõ ràng. Ngân hàng cung cấp phiên bản câu hỏi dùng chung. Mỗi phân hệ lưu cấu hình riêng của hoạt động, như vị trí câu trong đề hoặc thời gian trả lời trong trò chơi.

[Báo cáo U0, đề mẫu và kết quả đối chiếu](U0-AUDIT.md)

**U2 đã nghiệm thu.** Ở chiều rộng 360, 700 và 1440 px, nút “Trộn đề từ Word” nằm trong màn hình đầu tiên và mở công cụ bằng một lần kích hoạt. Đã kiểm tra đường dẫn Hướng dẫn từ header bằng bàn phím, tải hai tệp Word ở mục Soạn đề và Lỗi thường gặp, rồi đối chiếu nội dung nhị phân với bộ mẫu U0. Bản build production và kiểm tra TypeScript hoàn tất.

**U3 đã nghiệm thu.** Trong Edge, dùng Tab đến “Chọn tệp Word”, nhấn Enter mở hộp chọn tệp và nạp đề mẫu U0. Chọn 2 mã từ 201, chỉ giữ phần I và II, đặt phần II bắt đầu ở câu 11, bật chân trang và đặt tên ZIP. Sau khi đi từ cấu hình về nhập tệp rồi trở lại, tệp, mã bắt đầu, số mã, phần đã chọn, số câu và tùy chọn in vẫn được giữ. Ma trận có dòng P.II - C11. Gói kiem-tra.zip chứa De_201.docx theo tiền tố đã nhập. Đã kiểm tra đường quay lại từ kết quả và cập nhật [ảnh bước nhập tệp](../public/demo/generator.png).

## U4 · Đối chiếu ma trận, Word và Excel

Đã chạy lại đề mẫu U0 trong Edge ở chiều rộng 360 px với bốn mã 101–104, phần I bắt đầu ở câu 1, phần II ở câu 11. Mỗi lượt xem trước mới sinh một giá trị khởi tạo cho phép hoán vị. Tải ZIP hoặc tải lại dùng giá trị của chính lượt đó. Khi quay lại chọn tệp hoặc cấu hình, cần kiểm định lại trước khi xuất.

| Mã đề | P.I - C1 (màn hình / Word / Excel) | P.II - C11 (màn hình / Word / Excel) |
| --- | --- | --- |
| 101 | A / A / A | SĐSĐ / SĐSĐ / SĐSĐ |
| 102 | D / D / D | SĐĐS / SĐĐS / SĐĐS |
| 103 | B / B / B | SSĐĐ / SSĐĐ / SSĐĐ |
| 104 | A / A / A | ĐSSĐ / ĐSSĐ / ĐSSĐ |

Đã đọc mã đề, số câu và thứ tự lựa chọn trong từng DOCX. Với câu trắc nghiệm, tìm nhãn đứng trước số 5. Với câu đúng/sai, đọc từng ý theo thứ tự in và đánh dấu đúng cho “Hai” và “Bốn”. Đối chiếu độc lập các kết quả này với hai dòng trong Excel và bảng trên màn hình. Cả 8 ô khớp ở hai lần tải từ cùng bản xem trước. Bảng cuộn ngang ở 360 px. Với tệp thiếu đáp án, giao diện chỉ đúng tên tệp, vị trí câu và cách sửa; sau khi thay bằng đề mẫu hợp lệ, tạo và tải được bộ đề.

Cập nhật backend trước web khi phát hành hai nhánh roadmap. Backend mới vẫn hỗ trợ yêu cầu xuất trực tiếp của phiên bản cũ. Đã build cả hai dự án và chạy 13 kiểm thử backend.

**U5 đã nghiệm thu kỹ thuật.** [Kết quả hai chế độ màu, bàn phím, ma trận và bản in A4](u5/README.md). Phần thử với giáo viên và máy in thực tế còn mở.
