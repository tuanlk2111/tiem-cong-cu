---
description: Mã hóa và giải mã Base64 miễn phí, hỗ trợ tiếng Việt (UTF-8). Chuyển tệp hoặc ảnh sang chuỗi Base64 dạng data URL, chạy trên trình duyệt, không tải tệp lên.
---
## Base64 là gì?

**Base64** là cách biểu diễn dữ liệu nhị phân (như ảnh, tệp, hay chữ đã mã hóa thành byte) bằng 64 ký tự an toàn: chữ hoa A–Z, chữ thường a–z, chữ số 0–9 và hai ký hiệu `+`, `/`, cùng dấu `=` để đệm ở cuối. Nhờ chỉ dùng những ký tự "lành", dữ liệu Base64 có thể đi qua email, đường dẫn, tệp JSON, mã HTML hay CSS mà không bị hỏng.

Đổi lại, dữ liệu sau khi mã hóa Base64 dài hơn bản gốc khoảng **33%**: cứ 3 byte dữ liệu thành 4 ký tự.

Công cụ **Base64** của Tiệm Công Cụ giúp bạn mã hóa văn bản sang Base64, giải mã Base64 về văn bản, và chuyển cả tệp, hình ảnh thành chuỗi Base64, tất cả ngay trên trình duyệt.

## Cách sử dụng

**Mã hóa văn bản:**

1. Gõ hoặc dán văn bản vào ô **Đầu vào**.
2. Bấm **Mã hóa**. Chuỗi Base64 hiện ở khung kết quả.
3. Bấm **Sao chép kết quả**.

**Giải mã:**

1. Dán chuỗi Base64 vào ô **Đầu vào**.
2. Bấm **Giải mã** để xem văn bản gốc.

**Chuyển tệp sang Base64:**

1. Bấm **Chọn tệp** và chọn ảnh, tài liệu hoặc tệp bất kỳ.
2. Kết quả là một **data URL** dạng `data:image/png;base64,…`, có thể dán thẳng vào thuộc tính `src` của thẻ ảnh hoặc vào CSS.

Tệp được trình duyệt đọc trực tiếp trên máy bạn, không tải lên máy chủ nào.

## Hỗ trợ tiếng Việt đúng chuẩn

Hàm Base64 có sẵn trong trình duyệt chỉ xử lý được ký tự Latinh cơ bản, gặp chữ "ệ" hay "ữ" là báo lỗi. Nhiều công cụ trực tuyến vì thế cho ra kết quả sai với tiếng Việt. Công cụ của chúng tôi chuyển văn bản sang **byte UTF-8** trước khi mã hóa và giải mã ngược lại theo UTF-8, nên "Xin chào Việt Nam" được mã hóa thành chuỗi khớp với kết quả của PHP, Python, Java hay Node.js.

## Base64 được dùng ở đâu?

- **Nhúng ảnh nhỏ vào HTML, CSS, email**: biểu tượng, logo nhỏ được nhúng dạng data URL để giảm số lần tải tệp. Phù hợp với ảnh vài kilobyte; ảnh lớn nên để tệp riêng.
- **Gửi tệp qua API**: nhiều dịch vụ web nhận tệp đính kèm dưới dạng chuỗi Base64 nằm trong dữ liệu JSON.
- **Xác thực HTTP Basic**: tên đăng nhập và mật khẩu được ghép lại và mã hóa Base64 trong tiêu đề yêu cầu.
- **Mã thông báo JWT**: phần đầu và phần nội dung của JWT là JSON được mã hóa Base64 dạng an toàn cho URL. Giải mã giúp xem nội dung mã thông báo khi gỡ lỗi. (Lưu ý dạng này thay `+` và `/` bằng `-` và `_`, có thể cần đổi lại trước khi giải mã.)
- **Email**: tệp đính kèm trong email được mã hóa Base64 bên trong thư.
- **Lưu dữ liệu nhị phân** trong tệp cấu hình, cơ sở dữ liệu dạng văn bản.

## Base64 không phải là bảo mật

Đây là điểm rất nhiều người hiểu lầm. Base64 **chỉ là cách viết lại dữ liệu**, không có khóa bí mật nào cả. Bất kỳ ai có chuỗi Base64 đều có thể giải mã trong một giây. Đừng bao giờ dùng Base64 để "giấu" mật khẩu, khóa API hay thông tin cá nhân.

Nếu bạn cần kiểm tra tính toàn vẹn dữ liệu, hãy dùng mã băm ở công cụ [tạo mã băm](/tao-ma-bam/). Nếu cần mật khẩu mạnh, dùng [tạo mật khẩu](/tao-mat-khau/). Nếu chỉ cần đưa ký tự đặc biệt vào đường dẫn, [mã hóa URL](/ma-hoa-url/) là lựa chọn gọn hơn Base64.

## Mẹo và lưu ý

- **Khoảng trắng và xuống dòng**: một số hệ thống ngắt chuỗi Base64 thành nhiều dòng 76 ký tự. Công cụ bỏ khoảng trắng ở đầu và cuối, nhưng nếu chuỗi có xuống dòng ở giữa mà giải mã lỗi, hãy xóa các dấu xuống dòng đó.
- **Dấu `=` ở cuối** là phần đệm, đừng xóa đi.
- **Data URL khi giải mã**: nếu bạn dán cả chuỗi `data:…;base64,` vào để giải mã, hãy xóa phần đầu trước dấu phẩy, chỉ giữ lại phần Base64.
- **Tệp lớn**: chuỗi Base64 của tệp vài chục megabyte rất dài, có thể làm trình duyệt chậm khi hiển thị. Base64 phù hợp nhất với tệp nhỏ.

## Câu hỏi thường gặp

### Vì sao giải mã báo "Chuỗi Base64 không hợp lệ"?

Chuỗi có thể chứa ký tự ngoài bảng Base64, bị cắt mất phần cuối, có xuống dòng ở giữa, hoặc là dạng an toàn cho URL dùng `-` và `_`. Hãy kiểm tra và sửa các điểm này rồi thử lại.

### Giải mã ra ký tự lạ là sao?

Dữ liệu gốc có thể không phải văn bản mà là ảnh hay tệp nhị phân, hoặc văn bản gốc dùng bảng mã khác UTF-8. Công cụ hiển thị kết quả dưới dạng văn bản UTF-8.

### Tệp tôi chọn có bị tải lên không?

Không. Trình duyệt đọc tệp ngay trên máy bạn và tạo chuỗi Base64 tại chỗ.

### Tôi có thể chuyển chuỗi Base64 ngược thành tệp ảnh không?

Bạn có thể dán data URL đầy đủ vào thanh địa chỉ trình duyệt để xem ảnh rồi lưu lại. Chức năng tải tệp trực tiếp từ Base64 sẽ được bổ sung sau.
