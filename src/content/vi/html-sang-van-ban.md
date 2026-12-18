---
description: Chuyển HTML sang văn bản thuần miễn phí: bỏ thẻ, script, style, giữ xuống dòng theo đoạn văn và danh sách. Dán mã, bấm chuyển đổi, sao chép chữ sạch.
---
## Vì sao cần chuyển HTML sang văn bản thuần?

HTML là ngôn ngữ dựng nên mọi trang web. Bên cạnh phần chữ mà người đọc nhìn thấy, mã HTML còn chứa rất nhiều thứ khác: thẻ đóng mở, thuộc tính, đoạn mã JavaScript, khối định dạng CSS, chú thích ẩn. Khi bạn chỉ cần lấy phần nội dung chữ, chẳng hạn để đếm từ, đưa vào email, dịch thuật, lưu trữ hay nhập vào một hệ thống khác, những phần thừa đó trở thành rác cần dọn.

Công cụ **HTML sang văn bản thuần** của Tiệm Công Cụ làm việc dọn dẹp đó trong một cú bấm. Công cụ bỏ toàn bộ thẻ HTML, xóa hẳn nội dung bên trong `script`, `style` và `noscript`, rồi giữ lại phần chữ đọc được với cách xuống dòng hợp lý theo đoạn văn, tiêu đề và danh sách. Mọi xử lý diễn ra trên trình duyệt của bạn, không gửi mã đi đâu cả.

## Cách dùng

1. Sao chép mã HTML cần xử lý. Đó có thể là mã nguồn cả trang (Ctrl + U rồi chọn tất cả), nội dung xuất ra từ trình soạn thảo bài viết, mã của một email hay một đoạn lấy từ hệ thống quản trị website.
2. Dán vào ô **Mã HTML**.
3. Bấm **Chuyển đổi**. Văn bản sạch hiện ngay trong khung kết quả.
4. Bấm **Sao chép kết quả** để dán vào nơi bạn cần.

## Công cụ xử lý mã HTML như thế nào?

Thay vì dùng những biểu thức xóa thẻ đơn giản dễ sai, công cụ dùng chính bộ phân tích HTML có sẵn trong trình duyệt để đọc mã giống như khi hiển thị một trang web. Nhờ vậy:

- **Thẻ lồng nhau, thẻ không đóng** hay thuộc tính chứa dấu lớn hơn, nhỏ hơn đều được hiểu đúng.
- **Ký tự đặc biệt** viết dạng mã như `&amp;`, `&nbsp;`, `&quot;` được chuyển về đúng ký tự thật.
- **Mã JavaScript và CSS** bị loại bỏ hoàn toàn, không lẫn vào kết quả như nhiều công cụ khác.
- **Thẻ xuống dòng** `br` trở thành dấu xuống dòng; các khối như đoạn văn, tiêu đề, mục danh sách, hàng bảng được tách thành dòng riêng.
- **Khoảng trắng thừa** được gộp lại và các dòng trống liên tiếp được rút gọn, để văn bản gọn gàng.

Lưu ý rằng đường dẫn trong liên kết và nội dung thuộc tính như `alt` của ảnh không được giữ lại, vì đó không phải phần chữ hiển thị.

## Những tình huống hay dùng

- **Đếm từ bài viết trên web**: lấy nội dung từ trình soạn thảo, chuyển thành chữ thuần rồi dán vào công cụ [đếm từ](/dem-tu/) để biết độ dài thật.
- **Phân tích SEO**: dán chữ thuần vào công cụ [mật độ từ khóa](/mat-do-tu-khoa/) để kiểm tra từ khóa mà không bị thẻ HTML làm sai lệch.
- **Soạn email văn bản thuần**: nhiều hệ thống gửi email cần cả bản HTML và bản chữ thuần; công cụ giúp bạn có nhanh bản thứ hai.
- **Dịch thuật**: đưa phần chữ đã làm sạch cho người dịch hoặc phần mềm dịch, tránh việc thẻ bị dịch nhầm hay làm vỡ cấu trúc.
- **Nhập dữ liệu**: chuyển mô tả sản phẩm dạng HTML sang chữ thuần để đưa vào bảng tính, ứng dụng bán hàng hay sàn thương mại điện tử không hỗ trợ HTML.
- **Lưu trữ, trích dẫn**: giữ lại nội dung một trang để ghi chú mà không kèm mã rườm rà.
- **Nghe nội dung**: chuyển chữ sạch sang công cụ [đọc văn bản thành tiếng](/doc-van-ban/) để nghe thay vì đọc.

## Mẹo để kết quả sạch hơn

- **Chỉ lấy phần nội dung chính** nếu có thể. Khi dán mã nguồn cả trang, kết quả sẽ có cả menu, chân trang, nút bấm. Trong công cụ dành cho nhà phát triển của trình duyệt, bạn có thể chọn đúng thẻ `article` hoặc khối nội dung rồi sao chép phần HTML bên trong.
- **Kiểm tra bảng**: nội dung bảng được tách theo hàng, các ô trong cùng hàng nằm liền nhau. Nếu cần giữ cấu trúc cột, hãy dùng bảng tính thay vì chữ thuần.
- **Dọn thêm bằng công cụ khác**: sau khi có chữ thuần, bạn có thể dùng [đổi kiểu chữ](/doi-kieu-chu/) để chuẩn hóa chữ hoa, chữ thường, hoặc [tạo slug](/tao-slug/) để biến tiêu đề thành đường dẫn.

## So sánh với cách sao chép trực tiếp từ trình duyệt

Bạn có thể bôi đen nội dung trên trang và sao chép, nhưng cách này thường kéo theo định dạng (phông chữ, màu, liên kết) khi dán vào Word hoặc email, và rất khó lấy trọn bài dài. Chuyển từ mã HTML giúp bạn kiểm soát chính xác đầu vào, xử lý được cả những đoạn mã chưa hiển thị trên web như bản nháp hoặc mẫu email, và luôn ra chữ thuần không dính định dạng.

## Giới hạn

Công cụ không tự tải trang từ một đường dẫn, vì trình duyệt không cho phép đọc trang của tên miền khác nếu không qua máy chủ trung gian. Bạn cần tự sao chép mã HTML. Với những trang nội dung được tạo bằng JavaScript sau khi tải, mã nguồn gốc có thể không chứa phần chữ; khi đó hãy sao chép HTML đã hiển thị từ công cụ dành cho nhà phát triển. Công cụ cũng không chuyển HTML sang Markdown, chỉ trả về chữ thuần.

## Câu hỏi thường gặp

### Công cụ có giữ lại liên kết không?

Không. Kết quả chỉ giữ phần chữ hiển thị của liên kết, còn địa chỉ đường dẫn bị bỏ đi. Nếu bạn cần danh sách đường dẫn, hãy xem trực tiếp trong mã nguồn.

### Mã JavaScript trong HTML có bị chạy không?

Không. Mã được phân tích ở dạng tài liệu tách biệt, các thẻ `script` bị xóa trước khi lấy chữ, nên không có đoạn mã nào được thực thi.

### Tiếng Việt có dấu có bị lỗi không?

Không. Công cụ giữ nguyên chữ tiếng Việt và còn chuyển đúng những ký tự viết dạng mã như `&agrave;` về chữ có dấu tương ứng.

### Có giới hạn độ dài mã HTML không?

Không có giới hạn cố định. Mã nguồn của một trang web thông thường được xử lý gần như tức thì; chỉ những tệp cực lớn mới khiến trình duyệt chậm đi đôi chút.

### Mã tôi dán có được lưu lại không?

Không. Mọi thứ nằm trong trình duyệt của bạn và biến mất khi bạn đóng hoặc tải lại trang.
