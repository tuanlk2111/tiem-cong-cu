---
description: Công cụ lập trình và bảo mật miễn phí: tạo mã băm MD5, SHA-256, tạo mật khẩu mạnh, mã hóa Base64, định dạng JSON, chuyển đổi Unix timestamp. Chạy trên trình duyệt, dữ liệu không gửi đi.
---
## Công cụ cho lập trình viên và người quan tâm bảo mật

Trong một ngày làm việc, lập trình viên thường xuyên cần những thao tác nhỏ: làm đẹp một chuỗi JSON để đọc, xem một timestamp là ngày giờ nào, giải mã một chuỗi Base64, tính mã băm để so sánh, tạo một mật khẩu ngẫu nhiên cho tài khoản thử nghiệm. Mở trình soạn mã hay gõ lệnh cho mỗi việc này đôi khi lâu hơn cả bản thân việc đó.

Nhóm **lập trình và bảo mật** của Tiệm Công Cụ gom các tiện ích đó vào một chỗ, mở là dùng. Quan trọng hơn, mọi xử lý diễn ra **ngay trên trình duyệt**: mã thông báo, khóa cấu hình, dữ liệu khách hàng nằm trong JSON không bị gửi lên máy chủ nào. Đây là điều bạn nên đòi hỏi ở bất kỳ công cụ trực tuyến nào khi làm việc với dữ liệu thật.

## Các công cụ trong nhóm

### Tạo mã băm MD5, SHA

[Tạo mã băm](/tao-ma-bam/) tính cùng lúc MD5, SHA-1, SHA-256 và SHA-512 cho văn bản, mã hóa UTF-8 nên kết quả khớp với các ngôn ngữ lập trình phổ biến. Có tùy chọn chữ hoa và nút sao chép cho từng loại.

### Tạo mật khẩu

[Tạo mật khẩu](/tao-mat-khau/) sinh mật khẩu ngẫu nhiên bằng bộ sinh số ngẫu nhiên an toàn về mật mã của trình duyệt. Chọn độ dài 6 đến 64, nhóm ký tự, bỏ ký tự dễ nhầm, tạo tới 20 mật khẩu một lần và xem độ mạnh ước tính.

### Mã hóa Base64

[Base64](/base64/) mã hóa và giải mã văn bản theo UTF-8, hỗ trợ đúng tiếng Việt, và chuyển tệp hoặc ảnh thành data URL để nhúng vào HTML, CSS.

### Định dạng JSON

[Định dạng JSON](/dinh-dang-json/) làm đẹp với thụt lề 2, 4 dấu cách hoặc tab, thu gọn về một dòng và báo lỗi cú pháp kèm vị trí sai.

### Dấu thời gian Unix

[Dấu thời gian Unix](/dau-thoi-gian/) hiển thị timestamp hiện tại, chuyển timestamp (giây hoặc mili giây) sang giờ địa phương, UTC, ISO 8601 và ngược lại.

## Những tình huống hay gặp

**Gỡ lỗi API.** Phản hồi trả về là một dòng JSON dài: dán vào công cụ định dạng để đọc. Thấy trường `created_at` là con số: chuyển bằng công cụ timestamp. Trường dữ liệu bị mã hóa Base64: giải mã để xem nội dung.

**Kiểm tra mã thông báo JWT.** Phần giữa của JWT là JSON mã hóa Base64 dạng an toàn cho URL. Giải mã rồi định dạng để xem các trường, và đổi trường `exp` sang ngày giờ để biết khi nào hết hạn.

**Kiểm tra tính toàn vẹn.** So sánh mã SHA-256 của một chuỗi cấu hình giữa hai môi trường để chắc chắn chúng giống nhau.

**Chuẩn bị dữ liệu thử nghiệm.** Tạo mật khẩu cho tài khoản thử, tạo timestamp cho một thời điểm trong tương lai, thu gọn JSON để dán vào biến môi trường.

**Làm việc với web.** Mã hóa tham số đường dẫn bằng [mã hóa URL](/ma-hoa-url/), tạo đường dẫn tĩnh bằng [tạo slug](/tao-slug/), kiểm tra thẻ trang bằng [kiểm tra thẻ meta](/kiem-tra-the-meta/).

## Mã hóa, băm và mật khẩu: phân biệt cho đúng

Ba khái niệm này hay bị dùng lẫn lộn, dẫn tới những lỗi bảo mật đáng tiếc:

- **Base64 là mã hóa biểu diễn**, không có khóa, ai cũng giải được. Dùng để vận chuyển dữ liệu, không dùng để giấu thông tin.
- **Hàm băm là một chiều**, không thể khôi phục dữ liệu gốc. Dùng để kiểm tra toàn vẹn, tạo định danh. MD5 và SHA-1 đã không còn an toàn cho mục đích bảo mật; hãy dùng SHA-256 trở lên.
- **Lưu mật khẩu** trong hệ thống cần thuật toán băm chậm có muối chuyên dụng như bcrypt, scrypt hay Argon2, không dùng MD5 hay SHA trực tiếp.
- **Mật khẩu người dùng** nên dài, ngẫu nhiên, khác nhau cho mỗi dịch vụ, lưu trong trình quản lý mật khẩu và đi kèm xác thực hai lớp.

## Vì sao chạy trên trình duyệt lại quan trọng với lập trình viên?

Rất nhiều sự cố lộ dữ liệu bắt nguồn từ việc ai đó dán khóa API hay dữ liệu khách hàng vào một công cụ trực tuyến tiện tay. Các công cụ ở đây dùng API có sẵn của trình duyệt như Web Crypto, JSON, TextEncoder và FileReader để xử lý cục bộ. Bạn có thể tự kiểm chứng bằng tab Mạng trong công cụ dành cho nhà phát triển: khi bạn nhập dữ liệu, không có yêu cầu nào được gửi đi.

## Câu hỏi thường gặp

### Các công cụ có dùng được khi không có mạng không?

Sau khi trang đã tải xong, các công cụ tiếp tục hoạt động kể cả khi bạn ngắt mạng, vì không cần máy chủ.

### Mật khẩu tạo ra có đủ ngẫu nhiên không?

Có. Công cụ dùng `crypto.getRandomValues`, nguồn ngẫu nhiên an toàn mà các ứng dụng bảo mật dùng để tạo khóa.

### Kết quả mã băm có khớp với lệnh trên máy tôi không?

Có, miễn là đầu vào giống hệt nhau và dùng UTF-8. Lưu ý lệnh `echo` thường thêm dấu xuống dòng ở cuối, làm mã băm khác đi.

### Tôi có thể đề xuất thêm công cụ cho lập trình viên không?

Chúng tôi liên tục bổ sung công cụ mới dựa trên nhu cầu thực tế. Các tiện ích như giải mã JWT, tạo UUID, chuyển đổi màu đang nằm trong danh sách cân nhắc.
