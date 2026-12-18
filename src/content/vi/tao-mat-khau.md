---
description: Tạo mật khẩu mạnh ngẫu nhiên miễn phí bằng bộ sinh số ngẫu nhiên an toàn của trình duyệt. Chọn độ dài 6–64, chữ hoa, chữ thường, số, ký hiệu, bỏ ký tự dễ nhầm.
---
## Vì sao bạn cần mật khẩu mạnh?

Mỗi ngày có hàng triệu tài khoản bị chiếm đoạt, và phần lớn không phải do tin tặc tài giỏi mà do mật khẩu quá dễ đoán: ngày sinh, tên người thân, "123456", hay một mật khẩu dùng chung cho mọi trang. Khi một trang web bị lộ dữ liệu, kẻ xấu sẽ thử ngay mật khẩu đó với email, mạng xã hội và ngân hàng của bạn.

Công cụ **tạo mật khẩu** của Tiệm Công Cụ giúp bạn có những mật khẩu dài, ngẫu nhiên thực sự, khó đoán ngay cả với máy tính mạnh. Mật khẩu được tạo bằng **bộ sinh số ngẫu nhiên an toàn về mật mã** có sẵn trong trình duyệt, ngay trên máy bạn. Không có mật khẩu nào được gửi đi hay lưu lại ở đâu.

## Cách tạo mật khẩu

1. Kéo thanh **Độ dài** để chọn số ký tự, từ 6 đến 64. Khuyến nghị tối thiểu 16.
2. Chọn các nhóm ký tự: **A–Z** (chữ hoa), **a–z** (chữ thường), **0–9** (chữ số) và **Ký hiệu** như `! @ # $ %`.
3. Bật **Bỏ ký tự dễ nhầm** nếu bạn cần đọc hoặc gõ lại mật khẩu bằng tay. Các ký tự O, 0, I, l, 1 sẽ bị loại.
4. Nhập **Số lượng** nếu muốn tạo nhiều mật khẩu cùng lúc, tối đa 20.
5. Xem **độ mạnh** ước tính hiển thị dưới mật khẩu.
6. Bấm **Tạo lại** cho tới khi ưng ý, rồi **Sao chép** và lưu vào trình quản lý mật khẩu.

## Độ mạnh mật khẩu được tính thế nào?

Công cụ ước tính độ mạnh theo **bit entropy**, tức số lần đoán cần thiết được biểu diễn dưới dạng lũy thừa của 2. Công thức là độ dài nhân với log cơ số 2 của số ký tự có thể dùng. Ví dụ mật khẩu 16 ký tự dùng cả bốn nhóm (khoảng 85 ký tự) có độ mạnh khoảng 103 bit.

- **Dưới 50 bit: yếu.** Có thể bị dò ra trong thời gian ngắn nếu kẻ tấn công có mã băm của mật khẩu.
- **Từ 50 đến 80 bit: khá.** Đủ cho nhiều tài khoản thông thường.
- **Trên 80 bit: rất mạnh.** Phù hợp cho email chính, ngân hàng, trình quản lý mật khẩu và tài khoản quản trị.

Con số này chỉ đúng với mật khẩu được tạo ngẫu nhiên. Mật khẩu do người tự nghĩ ra, dù dài, thường có quy luật và yếu hơn nhiều so với con số tính theo công thức.

## Nguyên tắc dùng mật khẩu an toàn

- **Mỗi tài khoản một mật khẩu riêng.** Đây là nguyên tắc quan trọng nhất. Một trang bị lộ không kéo theo các tài khoản khác.
- **Độ dài quan trọng hơn độ phức tạp.** Thêm 4 ký tự tăng độ mạnh nhiều hơn việc thêm ký hiệu.
- **Dùng trình quản lý mật khẩu** để lưu và tự điền. Bạn chỉ cần nhớ một mật khẩu chính thật mạnh. Hầu hết trình duyệt và điện thoại hiện nay đều có sẵn tính năng này.
- **Bật xác thực hai lớp** cho email, mạng xã hội, ngân hàng. Kể cả khi lộ mật khẩu, kẻ xấu vẫn cần mã từ điện thoại của bạn.
- **Không gửi mật khẩu qua tin nhắn, email** hay lưu trong ghi chú không mã hóa.
- **Đổi mật khẩu ngay** khi nghe tin dịch vụ bạn dùng bị lộ dữ liệu.

## Khi nào nên bỏ ký hiệu hoặc ký tự dễ nhầm?

Một số hệ thống cũ không chấp nhận ký hiệu đặc biệt hoặc chỉ cho phép vài ký hiệu nhất định. Khi đó, hãy bỏ nhóm ký hiệu và **tăng độ dài** để bù lại. Với mật khẩu Wi-Fi cần đọc cho khách hay gõ trên tivi, bật tùy chọn bỏ ký tự dễ nhầm sẽ giúp tránh nhầm số 0 với chữ O, số 1 với chữ l. Bạn có thể tạo luôn mã QR Wi-Fi bằng công cụ [tạo mã QR](/tao-ma-qr/) để khách chỉ cần quét là kết nối.

## Mật khẩu được tạo ra như thế nào?

Công cụ dùng hàm `crypto.getRandomValues` của trình duyệt, chính là nguồn ngẫu nhiên mà các ứng dụng bảo mật dùng để tạo khóa mã hóa. Khác với hàm ngẫu nhiên thông thường trong lập trình, nguồn này được thiết kế để không thể dự đoán. Mỗi ký tự của mật khẩu được chọn độc lập từ tập ký tự bạn đã bật. Toàn bộ quá trình diễn ra trong trình duyệt, kể cả khi bạn ngắt kết nối mạng sau khi tải trang.

## Câu hỏi thường gặp

### Tiệm Công Cụ có biết mật khẩu tôi vừa tạo không?

Không. Mật khẩu được tạo và hiển thị ngay trên máy bạn, không gửi lên máy chủ, không lưu trong trình duyệt. Khi bạn tải lại trang, mật khẩu cũ biến mất.

### Mật khẩu dài bao nhiêu là đủ?

Tối thiểu 12 ký tự cho tài khoản thông thường, 16 ký tự trở lên cho email chính, ngân hàng và tài khoản quan trọng.

### Có nên dùng cụm từ dễ nhớ thay cho chuỗi ngẫu nhiên không?

Cụm gồm 4 đến 6 từ ngẫu nhiên, không liên quan nhau, cũng là mật khẩu mạnh và dễ nhớ hơn. Điều quan trọng là các từ phải được chọn ngẫu nhiên, không phải câu nói quen thuộc.

### Tôi có cần đổi mật khẩu định kỳ không?

Các khuyến nghị bảo mật hiện đại không còn bắt buộc đổi định kỳ nếu mật khẩu đủ mạnh và không bị lộ. Hãy đổi khi có dấu hiệu bất thường hoặc khi dịch vụ bị lộ dữ liệu.

### Làm sao kiểm tra mật khẩu của tôi đã bị lộ chưa?

Nhiều trình quản lý mật khẩu và trình duyệt có tính năng kiểm tra mật khẩu bị lộ. Nếu có cảnh báo, hãy đổi mật khẩu đó ngay ở mọi nơi bạn đã dùng.
