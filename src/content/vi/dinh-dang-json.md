---
description: Định dạng JSON trực tuyến miễn phí: làm đẹp với thụt lề 2, 4 dấu cách hoặc tab, thu gọn một dòng và kiểm tra lỗi cú pháp kèm vị trí sai. Chạy trên trình duyệt.
---
## JSON là gì?

**JSON** (JavaScript Object Notation) là định dạng dữ liệu dạng văn bản phổ biến nhất hiện nay để các ứng dụng trao đổi thông tin với nhau. Khi ứng dụng điện thoại lấy danh sách sản phẩm, khi trang web gửi biểu mẫu đăng ký, khi hai hệ thống kết nối qua API, dữ liệu thường được gói trong JSON. Định dạng này gồm các cặp **khóa và giá trị** đặt trong dấu ngoặc nhọn, các **mảng** đặt trong ngoặc vuông, cùng chuỗi, số, giá trị đúng sai và null.

Vấn đề là JSON do máy tạo ra thường bị nén thành một dòng dài hàng nghìn ký tự, không thể đọc bằng mắt. Ngược lại, JSON viết tay lại rất dễ sai một dấu phẩy hay dấu ngoặc khiến cả hệ thống báo lỗi.

Công cụ **định dạng JSON** của Tiệm Công Cụ giải quyết cả hai: **làm đẹp** JSON để dễ đọc, **thu gọn** để tiết kiệm dung lượng, và **kiểm tra lỗi cú pháp** cho bạn biết sai ở đâu.

## Cách sử dụng

1. Dán JSON vào ô nhập.
2. Chọn kiểu **thụt lề**: 2 dấu cách, 4 dấu cách hoặc tab.
3. Bấm **Làm đẹp** để xem JSON được xuống dòng và thụt lề rõ ràng theo từng cấp.
4. Hoặc bấm **Thu gọn** để gom toàn bộ về một dòng, bỏ mọi khoảng trắng thừa.
5. Nếu JSON có lỗi, thông báo lỗi màu đỏ hiện ra kèm mô tả và vị trí sai.
6. Bấm **Sao chép** để lấy kết quả.

## Những lỗi JSON thường gặp

JSON có cú pháp chặt chẽ hơn nhiều người nghĩ. Đây là những lỗi hay gặp nhất:

- **Dấu phẩy thừa ở cuối**: `{"a": 1, "b": 2,}`. JSON không cho phép dấu phẩy sau phần tử cuối cùng.
- **Dùng dấu nháy đơn**: `{'ten': 'An'}`. Khóa và chuỗi bắt buộc dùng nháy kép `"`.
- **Khóa không có nháy**: `{ten: "An"}`. Cách viết này hợp lệ trong JavaScript nhưng không hợp lệ trong JSON.
- **Thiếu dấu phẩy** giữa hai phần tử.
- **Thiếu hoặc thừa dấu ngoặc** nhọn, ngoặc vuông.
- **Chú thích**: JSON không hỗ trợ `//` hay `/* */`.
- **Giá trị không hợp lệ** như `undefined`, `NaN` hoặc số có số 0 ở đầu như `007`.
- **Ký tự điều khiển trong chuỗi**: dấu xuống dòng hay tab thật nằm trong chuỗi phải được viết thành `\n`, `\t`.

Khi gặp thông báo lỗi, hãy nhìn vị trí được chỉ ra và kiểm tra ngay ký tự đứng trước đó; thường lỗi nằm ở dấu phẩy hoặc dấu ngoặc gần đó.

## Làm đẹp và thu gọn dùng khi nào?

**Làm đẹp** khi bạn cần đọc hiểu dữ liệu: xem phản hồi từ API, tìm một trường trong cấu hình dài, so sánh hai phiên bản dữ liệu, viết tài liệu hướng dẫn hay gửi ví dụ cho đồng nghiệp.

**Thu gọn** khi bạn cần dữ liệu nhỏ gọn để truyền đi hoặc lưu trữ: dán vào biến môi trường, gửi trong yêu cầu HTTP, lưu vào cơ sở dữ liệu, hoặc nhúng vào mã nguồn. Bỏ khoảng trắng có thể giảm đáng kể kích thước với JSON lớn.

**2 hay 4 dấu cách?** Không có quy định bắt buộc. Nhiều dự án JavaScript dùng 2 dấu cách, nhiều dự án Python dùng 4. Hãy theo quy ước của dự án bạn đang làm.

## Những ai dùng công cụ định dạng JSON?

- **Lập trình viên** kiểm tra dữ liệu trả về từ API, gỡ lỗi cấu hình.
- **Kiểm thử viên** chuẩn bị dữ liệu mẫu, so sánh kết quả mong đợi.
- **Người làm SEO** chỉnh dữ liệu có cấu trúc (JSON-LD) trước khi gắn vào trang.
- **Người làm phân tích dữ liệu** xem nhanh tệp xuất từ hệ thống.
- **Người học lập trình** hiểu cấu trúc dữ liệu lồng nhau.

Nếu dữ liệu JSON của bạn nằm trong chuỗi Base64, hãy giải mã trước bằng công cụ [Base64](/base64/). Nếu có trường thời gian dạng số như `1735689600`, công cụ [dấu thời gian Unix](/dau-thoi-gian/) sẽ cho biết đó là ngày giờ nào. Còn nếu cần đưa JSON vào tham số đường dẫn, hãy dùng [mã hóa URL](/ma-hoa-url/).

## Dữ liệu của bạn được giữ riêng tư

JSON thường chứa thông tin nhạy cảm: mã khách hàng, địa chỉ email, mã thông báo truy cập, cấu hình hệ thống. Dán những dữ liệu này vào công cụ trực tuyến không rõ nguồn gốc là rủi ro thật. Công cụ của chúng tôi dùng bộ phân tích JSON có sẵn trong trình duyệt, **không gửi dữ liệu đi đâu**, nên bạn có thể yên tâm dùng cả với dữ liệu công việc. Dù vậy, tốt nhất vẫn nên xóa thông tin bí mật như khóa API trước khi chia sẻ JSON cho người khác.

## Câu hỏi thường gặp

### Công cụ có sửa lỗi JSON tự động không?

Không. Công cụ chỉ ra lỗi và vị trí để bạn tự sửa, tránh việc tự đoán sai ý định và làm thay đổi dữ liệu.

### Thứ tự các khóa có bị thay đổi không?

Thứ tự khóa được giữ như ban đầu. Riêng các khóa là số nguyên có thể được trình duyệt sắp xếp lên trước theo quy tắc của JavaScript.

### Số rất lớn có bị sai không?

Số nguyên lớn hơn khoảng 9 triệu tỉ (2^53) có thể bị làm tròn do giới hạn của kiểu số trong JavaScript. Nếu dữ liệu có mã định danh dài, hãy lưu chúng dưới dạng chuỗi.

### Có giới hạn kích thước JSON không?

Không có giới hạn cố định. Tệp vài megabyte vẫn được xử lý nhanh trên máy tính thông thường.

### Tiếng Việt trong JSON có bị lỗi không?

Không. Chữ tiếng Việt được giữ nguyên. Nếu JSON gốc viết dạng mã `\u1EC7`, sau khi làm đẹp sẽ hiện thành chữ "ệ" dễ đọc.
