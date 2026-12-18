---
description: Tạo mã băm MD5, SHA-1, SHA-256, SHA-512 từ văn bản miễn phí, hỗ trợ tiếng Việt (UTF-8). Kết quả cập nhật ngay khi gõ, tùy chọn chữ hoa, sao chép một chạm.
---
## Mã băm là gì?

**Mã băm** (hash) là một chuỗi ký tự có độ dài cố định được tính ra từ dữ liệu đầu vào bằng một thuật toán gọi là hàm băm. Dù đầu vào là một chữ cái hay cả cuốn sách, kết quả luôn có độ dài như nhau với cùng một thuật toán. Chỉ cần thay đổi một ký tự nhỏ trong dữ liệu, mã băm sẽ thay đổi hoàn toàn. Và quan trọng nhất, từ mã băm không thể suy ngược lại dữ liệu gốc.

Nhờ những đặc tính đó, mã băm được dùng khắp nơi trong công nghệ: kiểm tra tệp tải về có bị lỗi hay bị sửa không, tạo khóa định danh cho dữ liệu, ký số, lưu trữ mật khẩu an toàn, so sánh nhanh hai khối dữ liệu lớn.

Công cụ **tạo mã băm** của Tiệm Công Cụ tính cùng lúc bốn loại mã phổ biến nhất là **MD5, SHA-1, SHA-256 và SHA-512** cho đoạn văn bản bạn nhập, ngay trên trình duyệt.

## Cách tạo mã băm

1. Gõ hoặc dán văn bản vào ô **Văn bản**.
2. Bốn mã băm hiện ngay bên dưới và cập nhật theo từng ký tự bạn gõ.
3. Bật **Chữ hoa** nếu hệ thống bạn dùng yêu cầu mã băm dạng chữ in hoa.
4. Bấm **Sao chép** cạnh loại mã bạn cần.

Văn bản được mã hóa theo chuẩn **UTF-8** trước khi băm, giống cách hầu hết ngôn ngữ lập trình và hệ thống web xử lý. Vì vậy chuỗi tiếng Việt có dấu cho ra kết quả khớp với kết quả của PHP, Python, Node.js hay lệnh dòng lệnh khi chúng cũng dùng UTF-8.

## So sánh các thuật toán băm

**MD5** cho ra chuỗi 32 ký tự thập lục phân (128 bit). Đây là thuật toán cũ, rất nhanh và vẫn phổ biến để kiểm tra tính toàn vẹn của tệp hoặc tạo mã định danh. Tuy nhiên MD5 **không còn an toàn** cho mục đích bảo mật vì người ta đã tìm ra cách tạo hai dữ liệu khác nhau có cùng mã băm.

**SHA-1** cho ra chuỗi 40 ký tự (160 bit). Từng được dùng rộng rãi trong chứng chỉ số và hệ thống quản lý mã nguồn, nhưng cũng đã bị chứng minh có thể tạo xung đột. Không nên dùng SHA-1 cho chữ ký số hay bảo mật mới.

**SHA-256** cho ra chuỗi 64 ký tự (256 bit), thuộc họ SHA-2. Đây là lựa chọn tiêu chuẩn hiện nay cho hầu hết nhu cầu: kiểm tra tệp, chữ ký số, chứng chỉ, chuỗi khối.

**SHA-512** cho ra chuỗi 128 ký tự (512 bit), cũng thuộc họ SHA-2, có biên độ an toàn lớn hơn và đôi khi chạy nhanh hơn SHA-256 trên máy 64 bit.

Nếu bạn không chắc nên chọn loại nào, hãy dùng **SHA-256**.

## Những ứng dụng thực tế

- **Kiểm tra tệp tải về**: nhiều trang phần mềm công bố mã SHA-256 của tệp cài đặt. Bạn so sánh mã đó với mã tính từ tệp đã tải để chắc chắn tệp không bị lỗi hay bị chèn mã độc. (Công cụ hiện băm văn bản; với tệp, bạn có thể dùng lệnh có sẵn của hệ điều hành như `certutil` trên Windows hoặc `shasum` trên macOS.)
- **Tạo khóa định danh**: lập trình viên băm địa chỉ email, đường dẫn hay nội dung để tạo khóa ngắn gọn, cố định cho bộ nhớ đệm hoặc cơ sở dữ liệu.
- **So sánh dữ liệu**: thay vì so từng ký tự hai đoạn văn bản dài, so mã băm của chúng.
- **Kiểm thử và gỡ lỗi**: kiểm tra xem chữ ký, mã xác thực do ứng dụng tạo ra có đúng như mong đợi không.
- **Học tập**: sinh viên công nghệ thông tin thấy trực quan tính chất "thay một ký tự, đổi toàn bộ mã".

## Mã băm và mật khẩu

Một hiểu lầm phổ biến là "đã băm MD5 thì mật khẩu an toàn". Thực tế, những mật khẩu phổ biến đã được tính sẵn mã băm và lưu trong các bảng tra cứu khổng lồ, nên mã MD5 hay SHA của mật khẩu yếu có thể bị tra ngược trong tích tắc. Khi xây dựng hệ thống lưu mật khẩu, lập trình viên nên dùng các thuật toán chuyên dụng chậm có muối như **bcrypt, scrypt hoặc Argon2**, chứ không dùng MD5 hay SHA trực tiếp.

Với người dùng, cách bảo vệ tốt nhất vẫn là dùng mật khẩu dài, ngẫu nhiên và khác nhau cho mỗi tài khoản. Bạn có thể tạo mật khẩu như vậy bằng công cụ [tạo mật khẩu](/tao-mat-khau/).

## Mã băm khác mã hóa thế nào?

Mã hóa (như Base64 hay mã hóa AES) là quá trình **hai chiều**: dữ liệu được biến đổi và có thể khôi phục lại bằng cách giải mã. Băm là quá trình **một chiều**: không có cách nào "giải băm". Base64 thậm chí không phải mã hóa bảo mật mà chỉ là cách biểu diễn dữ liệu, ai cũng giải được; bạn có thể thử ở công cụ [Base64](/base64/).

## Câu hỏi thường gặp

### Có thể giải mã MD5 về văn bản gốc không?

Về nguyên tắc thì không, vì băm là một chiều. Các trang "giải mã MD5" thực chất tra cứu trong cơ sở dữ liệu những chuỗi phổ biến đã băm sẵn, nên chỉ tìm được với văn bản đơn giản.

### Vì sao mã băm của tôi khác với kết quả từ công cụ khác?

Thường do khác biệt ở đầu vào: dấu xuống dòng ở cuối, khoảng trắng thừa, hoặc cách mã hóa ký tự không phải UTF-8. Hãy kiểm tra kỹ văn bản có ký tự ẩn không.

### Công cụ có gửi văn bản của tôi đi không?

Không. SHA được tính bằng thư viện mật mã có sẵn trong trình duyệt, MD5 được tính bằng mã JavaScript chạy trên máy bạn.

### Mã băm chữ hoa và chữ thường có khác nhau không?

Không, đó chỉ là cách viết của cùng một giá trị thập lục phân. Một số hệ thống quy định viết hoa, số khác viết thường, nên công cụ cho bạn chọn.

### Tôi có thể băm tệp không?

Phiên bản hiện tại chỉ băm văn bản. Tính năng băm tệp nằm trong danh sách cải tiến tiếp theo.
