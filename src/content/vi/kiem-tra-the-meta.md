---
description: Kiểm tra thẻ meta miễn phí: dán mã nguồn HTML để xem title, description, canonical, robots, Open Graph, H1 và nhận cảnh báo thẻ thiếu hoặc quá dài.
---
## Thẻ meta là gì?

Thẻ meta là những dòng mã nằm trong phần `head` của trang web. Người đọc không nhìn thấy chúng trên màn hình, nhưng công cụ tìm kiếm như Google, các mạng xã hội và trình duyệt đều đọc chúng để hiểu trang nói về điều gì, nên hiển thị ra sao và có được phép lập chỉ mục hay không. Một trang có nội dung hay nhưng thiếu thẻ meta giống như một cuốn sách không có bìa: người ta khó biết bên trong có gì để quyết định mở ra.

Công cụ **kiểm tra thẻ meta** của Tiệm Công Cụ đọc mã nguồn HTML bạn dán vào, liệt kê các thẻ quan trọng cho SEO và chia sẻ mạng xã hội, đồng thời đánh dấu thẻ nào **thiếu** hoặc **quá dài**. Mọi việc diễn ra ngay trong trình duyệt, nên bạn có thể kiểm tra cả những trang đang phát triển trên máy mình hoặc trang nội bộ chưa công khai.

## Cách kiểm tra thẻ meta của một trang

1. Mở trang web cần kiểm tra bằng trình duyệt máy tính.
2. Bấm **Ctrl + U** (trên Mac là **Cmd + Option + U**) để xem mã nguồn trang. Bạn cũng có thể bấm chuột phải và chọn "Xem nguồn trang".
3. Bấm **Ctrl + A** để chọn tất cả, rồi **Ctrl + C** để sao chép.
4. Dán vào ô mã nguồn HTML của công cụ và bấm **Kiểm tra**.
5. Xem bảng kết quả. Thẻ đạt yêu cầu được đánh dấu **Ổn**, thẻ còn thiếu hoặc quá dài được nêu rõ để bạn sửa.

Lưu ý: với các trang dựng hoàn toàn bằng JavaScript, mã nguồn gốc có thể chưa chứa đủ thẻ vì chúng được thêm sau khi trang chạy. Trường hợp đó, bạn mở công cụ dành cho nhà phát triển của trình duyệt, sao chép phần tử `html` đã hiển thị và dán vào công cụ.

## Công cụ kiểm tra những thẻ nào?

- **title**: tiêu đề trang, hiện thành dòng chữ xanh lớn trên kết quả Google và trên tab trình duyệt. Công cụ cảnh báo khi dài hơn 60 ký tự vì Google thường cắt bớt phần dư.
- **description**: đoạn mô tả hiện dưới tiêu đề trên trang kết quả. Công cụ cảnh báo khi vượt 160 ký tự.
- **canonical**: đường dẫn chuẩn của trang, giúp Google biết đâu là bản chính khi cùng nội dung xuất hiện ở nhiều địa chỉ.
- **robots**: chỉ dẫn cho bot tìm kiếm, ví dụ `noindex` để không đưa trang vào kết quả tìm kiếm.
- **viewport**: thẻ bắt buộc để trang hiển thị đúng trên điện thoại.
- **og:title, og:description, og:image**: các thẻ Open Graph quyết định thẻ chia sẻ trên Facebook, Zalo, LinkedIn.
- **twitter:card**: kiểu thẻ hiển thị khi chia sẻ lên X (Twitter).
- **h1**: tiêu đề chính hiển thị trên trang. Công cụ liệt kê tất cả thẻ H1 tìm thấy để bạn biết trang có đúng một tiêu đề chính hay không.
- **lang**: ngôn ngữ khai báo trong thẻ `html`, ví dụ `vi` cho tiếng Việt.

## Cách sửa các lỗi thẻ meta thường gặp

**Thiếu thẻ description.** Google sẽ tự lấy một đoạn chữ bất kỳ trong trang làm mô tả, thường không hấp dẫn. Hãy viết một câu từ 120 đến 160 ký tự, chứa từ khóa chính tự nhiên và nêu rõ người đọc sẽ nhận được gì.

**Tiêu đề quá dài hoặc trùng lặp.** Đưa từ khóa quan trọng lên đầu, bỏ những từ thừa, và đảm bảo mỗi trang có một tiêu đề riêng. Một cấu trúc dễ dùng là "Nội dung chính | Tên thương hiệu".

**Không có hoặc có nhiều thẻ H1.** Mỗi trang nên có đúng một H1 mô tả nội dung chính. Các tiêu đề phụ dùng H2, H3.

**Thiếu canonical.** Nếu trang có thể truy cập bằng nhiều địa chỉ (có và không có dấu gạch chéo cuối, có tham số theo dõi), hãy khai báo canonical trỏ về một địa chỉ duy nhất.

**Vô tình để noindex.** Rất nhiều trang mới ra mắt quên gỡ thẻ `robots` có giá trị `noindex` từ giai đoạn thử nghiệm, khiến Google không lập chỉ mục. Đây là thẻ nên kiểm tra đầu tiên khi trang không xuất hiện trên Google.

**Thiếu ảnh Open Graph.** Hãy chuẩn bị ảnh 1200 × 630 và soạn thử thẻ bằng công cụ [xem trước Open Graph](/xem-truoc-open-graph/).

## Viết thẻ meta hiệu quả cho SEO

Thẻ meta không phải phép màu giúp trang lên top, nhưng chúng ảnh hưởng trực tiếp tới việc người dùng có bấm vào kết quả của bạn hay không. Hãy viết cho con người trước: tiêu đề rõ ràng, mô tả trả lời đúng điều người tìm kiếm muốn biết. Kiểm tra độ dài bằng công cụ [đếm từ](/dem-tu/), chọn đường dẫn ngắn gọn bằng công cụ [tạo slug](/tao-slug/), và xem từ khóa có bị nhồi nhét không bằng công cụ [mật độ từ khóa](/mat-do-tu-khoa/).

## Giới hạn của công cụ

Công cụ phân tích đoạn mã bạn dán vào chứ không tự truy cập đường dẫn, vì việc lấy trang từ một tên miền khác cần máy chủ trung gian. Điều này cũng có ưu điểm: bạn kiểm tra được trang chưa công khai và không ai biết bạn đang xem trang nào. Công cụ tập trung vào các thẻ phổ biến nhất, chưa kiểm tra dữ liệu có cấu trúc (JSON-LD), hreflang hay tốc độ tải trang.

## Câu hỏi thường gặp

### Tại sao Google hiển thị tiêu đề khác với thẻ title của tôi?

Google đôi khi tự viết lại tiêu đề nếu thấy thẻ title quá dài, nhồi từ khóa hoặc không khớp với nội dung. Viết tiêu đề ngắn gọn, đúng nội dung và khớp với thẻ H1 sẽ giảm khả năng bị viết lại.

### Thẻ meta keywords còn cần thiết không?

Không. Google đã bỏ qua thẻ meta keywords từ nhiều năm nay. Bạn không cần khai báo thẻ này, nên công cụ cũng không kiểm tra nó.

### Mô tả dài hơn 160 ký tự có bị phạt không?

Không bị phạt, nhưng phần dư thường bị cắt và thay bằng dấu ba chấm. Đặt thông tin quan trọng nhất ở đầu câu để người đọc luôn thấy.

### Mã nguồn tôi dán có bị lưu lại không?

Không. Mã nguồn được phân tích ngay trong trình duyệt của bạn và mất đi khi bạn đóng trang.

### Tôi kiểm tra trang trên điện thoại được không?

Được, nhưng việc xem và sao chép mã nguồn trên điện thoại hơi bất tiện. Trên Chrome Android, bạn có thể thêm `view-source:` vào trước đường dẫn để xem mã nguồn rồi sao chép.
