---
description: Mã hóa URL (percent-encoding) và giải mã chuỗi %XX về chữ đọc được, hỗ trợ tiếng Việt có dấu. Miễn phí, chạy trên trình duyệt, sao chép kết quả một chạm.
---
## Mã hóa URL là gì?

Đường dẫn trên Internet chỉ được phép chứa một tập ký tự giới hạn: chữ cái Latinh không dấu, chữ số và một vài ký hiệu như `-`, `_`, `.`, `~`. Những ký tự khác, như khoảng trắng, chữ tiếng Việt có dấu, dấu `&`, `?`, `#` hay `/` khi nằm trong giá trị tham số, phải được chuyển sang dạng **mã phần trăm** (percent-encoding). Mỗi ký tự được thay bằng dấu `%` theo sau là mã thập lục phân của các byte tương ứng. Ví dụ khoảng trắng trở thành `%20`, còn chữ "ô" trở thành `%C3%B4`.

Công cụ **mã hóa và giải mã URL** của Tiệm Công Cụ giúp bạn chuyển qua lại giữa hai dạng này trong tích tắc: biến chuỗi bất kỳ thành dạng an toàn để đặt vào đường dẫn, hoặc biến chuỗi `%XX` khó đọc trở lại thành chữ bình thường.

## Cách sử dụng

1. Dán chuỗi cần xử lý vào ô **Đầu vào**.
2. Bấm **Mã hóa** để chuyển chuỗi sang dạng mã phần trăm, hoặc **Giải mã** để đưa chuỗi `%XX` về chữ đọc được.
3. Bấm **Sao chép kết quả** để dùng.

Khi giải mã, dấu `+` cũng được hiểu là khoảng trắng, vì nhiều biểu mẫu web và công cụ tìm kiếm dùng dấu cộng thay cho khoảng trắng trong chuỗi truy vấn.

## Khi nào cần mã hóa URL?

- **Tạo đường dẫn có tham số**: khi ghép từ khóa tìm kiếm, tên sản phẩm hay câu chữ tiếng Việt vào sau dấu `?`, bạn cần mã hóa giá trị để không làm vỡ đường dẫn. Ví dụ từ khóa "giày & dép" phải thành `gi%C3%A0y%20%26%20d%C3%A9p`, nếu không dấu `&` sẽ bị hiểu là bắt đầu một tham số mới.
- **Gắn tham số theo dõi chiến dịch**: tên chiến dịch, nguồn, nội dung quảng cáo có dấu cách hay tiếng Việt cần được mã hóa trước khi dán vào đường dẫn.
- **Lập trình và gọi API**: khi gửi dữ liệu qua chuỗi truy vấn, mọi giá trị do người dùng nhập đều nên được mã hóa.
- **Tạo liên kết chia sẻ**: các nút chia sẻ mạng xã hội hoặc liên kết gửi email `mailto:` thường nhận nội dung qua tham số cần mã hóa.

## Khi nào cần giải mã URL?

- **Đọc đường dẫn tiếng Việt**: khi sao chép địa chỉ một trang có tiếng Việt, bạn thường nhận được chuỗi dài đầy ký tự `%`. Giải mã giúp đọc lại nội dung gốc.
- **Phân tích nhật ký truy cập, báo cáo**: đường dẫn trong nhật ký máy chủ hay công cụ thống kê thường ở dạng mã hóa.
- **Gỡ lỗi**: kiểm tra xem tham số mà ứng dụng nhận được có đúng như mong đợi không.
- **Kiểm tra liên kết lạ**: giải mã để xem rõ một đường dẫn dài thực sự trỏ tới đâu trước khi bấm vào.

## Công cụ mã hóa những ký tự nào?

Công cụ dùng cách mã hóa dành cho **thành phần của URL** (tương tự hàm `encodeURIComponent` trong JavaScript). Mọi ký tự ngoài chữ cái không dấu, chữ số và các ký hiệu `- _ . ! ~ * ' ( )` đều được mã hóa, kể cả `:`, `/`, `?`, `&`, `=` và `#`. Chữ tiếng Việt được mã hóa theo chuẩn UTF-8, mỗi chữ có dấu thường chiếm hai hoặc ba byte nên trở thành hai hoặc ba nhóm `%XX`.

Điều này có nghĩa là nếu bạn dán cả một đường dẫn đầy đủ như `https://example.com/tìm kiếm?q=công cụ` và bấm mã hóa, phần `https://` và các dấu `/` cũng bị chuyển thành `%3A%2F%2F`. Cách làm này đúng khi bạn muốn đặt cả đường dẫn đó làm **giá trị** của một tham số khác, ví dụ trong liên kết chuyển hướng. Còn nếu chỉ muốn đường dẫn hợp lệ để mở, hãy chỉ mã hóa riêng từng phần giá trị (từ khóa, tên tệp), rồi ghép lại.

## Mẹo tránh lỗi thường gặp

- **Không mã hóa hai lần**: nếu chuỗi đã có `%20` mà bạn mã hóa thêm lần nữa, nó sẽ thành `%2520` và ứng dụng nhận sai dữ liệu. Khi không chắc, hãy giải mã trước để xem.
- **Dùng slug cho đường dẫn tĩnh**: với đường dẫn bài viết, thay vì để tiếng Việt có dấu bị mã hóa dài dòng, hãy tạo slug không dấu bằng công cụ [tạo slug](/tao-slug/).
- **Phân biệt với Base64**: mã hóa URL chỉ thay ký tự không an toàn, phần còn lại vẫn đọc được. Base64 biến toàn bộ dữ liệu thành chuỗi ký tự khác hẳn; bạn có thể thử ở công cụ [mã hóa Base64](/base64/).
- **Mã hóa không phải là bảo mật**: ai cũng giải mã được chuỗi `%XX`. Đừng đưa mật khẩu hay thông tin nhạy cảm vào đường dẫn.

## Câu hỏi thường gặp

### Tại sao đường dẫn tiếng Việt của tôi bị biến thành ký tự lạ?

Đó là mã phần trăm. Trình duyệt hiển thị chữ có dấu trên thanh địa chỉ cho dễ đọc, nhưng khi sao chép, đường dẫn được chuyển sang dạng mã hóa chuẩn. Dán vào công cụ và bấm Giải mã để đọc lại.

### Báo "Chuỗi không hợp lệ để giải mã" là sao?

Chuỗi có dấu `%` không theo sau bởi hai ký tự thập lục phân hợp lệ, hoặc các byte không tạo thành ký tự UTF-8 đúng. Hãy kiểm tra xem chuỗi có bị cắt mất phần cuối khi sao chép không.

### `%20` và dấu `+` khác nhau thế nào?

Cả hai đều có thể biểu diễn khoảng trắng. `%20` dùng được ở mọi vị trí trong đường dẫn, còn `+` chủ yếu dùng trong chuỗi truy vấn của biểu mẫu. Công cụ mã hóa khoảng trắng thành `%20` và khi giải mã thì hiểu cả hai.

### Dữ liệu tôi dán có bị gửi đi không?

Không. Mã hóa và giải mã đều thực hiện ngay trên trình duyệt của bạn.
