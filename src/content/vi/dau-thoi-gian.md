---
description: Chuyển đổi dấu thời gian Unix (epoch) sang ngày giờ và ngược lại, xem timestamp hiện tại theo giây, hiển thị giờ Việt Nam, UTC, ISO 8601. Tự nhận giây hoặc mili giây.
---
## Dấu thời gian Unix là gì?

**Dấu thời gian Unix** (Unix timestamp, còn gọi là epoch time) là số giây đã trôi qua kể từ **0 giờ 0 phút 0 giây ngày 1 tháng 1 năm 1970 theo giờ UTC**. Ví dụ, con số `1767225600` tương ứng với 0 giờ ngày 1 tháng 1 năm 2026 theo giờ UTC, tức 7 giờ sáng cùng ngày theo giờ Việt Nam.

Cách biểu diễn thời gian bằng một con số duy nhất rất tiện cho máy tính: dễ lưu trữ, dễ so sánh trước sau, dễ tính khoảng cách giữa hai thời điểm, và không phụ thuộc múi giờ hay định dạng ngày tháng của từng quốc gia. Vì vậy timestamp có mặt ở khắp nơi: cơ sở dữ liệu, nhật ký máy chủ, API, mã thông báo đăng nhập, tệp tin.

Công cụ **dấu thời gian Unix** của Tiệm Công Cụ giúp bạn xem timestamp hiện tại và chuyển đổi qua lại giữa timestamp và ngày giờ dễ đọc.

## Cách sử dụng

**Xem timestamp hiện tại:** ô trên cùng hiển thị số giây hiện tại, tự cập nhật mỗi giây, kèm giờ địa phương. Bấm **Sao chép timestamp** để lấy con số.

**Chuyển timestamp sang ngày giờ:**

1. Dán con số vào ô **Timestamp sang ngày giờ**.
2. Kết quả hiện ngay bên dưới với năm dạng: giờ địa phương, giờ UTC, chuẩn ISO 8601, số giây và số mili giây.

Công cụ tự nhận biết đơn vị: con số nhỏ hơn 100 tỉ được hiểu là **giây**, lớn hơn được hiểu là **mili giây**. Nhờ vậy bạn dán timestamp 10 chữ số từ PHP, Python hay timestamp 13 chữ số từ JavaScript, Java đều ra kết quả đúng.

**Chuyển ngày giờ sang timestamp:**

1. Chọn ngày và giờ ở ô **Ngày giờ sang timestamp**.
2. Kết quả hiện đủ các dạng, trong đó dòng **Giây** là timestamp Unix bạn cần.

Ngày giờ bạn chọn được hiểu theo **múi giờ của máy bạn**. Nếu máy đặt giờ Việt Nam, đó là giờ UTC+7.

## Giây hay mili giây?

Đây là nguồn gây nhầm lẫn phổ biến nhất khi làm việc với timestamp:

- **Giây (10 chữ số)**: dùng trong Unix, Linux, PHP (`time()`), Python (`time.time()` lấy phần nguyên), MySQL (`UNIX_TIMESTAMP()`), nhiều API web.
- **Mili giây (13 chữ số)**: dùng trong JavaScript (`Date.now()`), Java (`System.currentTimeMillis()`), nhiều hệ thống ghi nhật ký.

Nếu bạn đưa timestamp mili giây vào hàm chờ giây, ngày tháng sẽ rơi vào hàng chục nghìn năm sau; ngược lại thì ra một ngày tháng 1 năm 1970. Thấy kết quả kỳ lạ như vậy, hãy kiểm tra lại đơn vị.

## Múi giờ và dấu thời gian

Một timestamp luôn chỉ **một thời điểm duy nhất trên toàn thế giới**. Cùng con số đó, ở Hà Nội hiển thị 14 giờ thì ở Luân Đôn mùa đông là 7 giờ sáng. Múi giờ chỉ ảnh hưởng đến cách hiển thị, không làm thay đổi con số. Đây là lý do các hệ thống nên lưu thời gian dạng timestamp hoặc UTC, và chỉ đổi sang giờ địa phương khi hiển thị cho người dùng.

Việt Nam dùng múi giờ **UTC+7** quanh năm, không có giờ mùa hè, nên việc quy đổi khá đơn giản: lấy giờ UTC cộng thêm 7 tiếng.

## Định dạng ISO 8601

Bên cạnh timestamp, ISO 8601 là chuẩn quốc tế để viết ngày giờ dạng chữ, ví dụ `2026-01-01T00:00:00.000Z`. Chữ `T` ngăn cách ngày và giờ, chữ `Z` cho biết giờ UTC. Định dạng này được dùng rộng rãi trong JSON, API, sơ đồ trang web (sitemap) và dữ liệu có cấu trúc. Công cụ hiển thị sẵn dạng ISO để bạn sao chép.

## Ứng dụng thực tế

- **Gỡ lỗi**: đọc cột thời gian trong cơ sở dữ liệu, nhật ký lỗi, dữ liệu JSON từ API. Nếu dữ liệu JSON khó đọc, hãy làm đẹp trước bằng công cụ [định dạng JSON](/dinh-dang-json/).
- **Kiểm tra hạn dùng**: mã thông báo đăng nhập (JWT) có trường `exp` là timestamp hết hạn. Đổi sang ngày giờ để biết còn hiệu lực không.
- **Lên lịch**: tạo timestamp cho một thời điểm trong tương lai để đặt lịch gửi thông báo, mở bán, hẹn giờ.
- **Tính khoảng thời gian**: trừ hai timestamp cho nhau rồi chia cho 86.400 để ra số ngày.
- **Đặt tên tệp duy nhất**: thêm timestamp vào tên tệp sao lưu để không bị trùng.

## Sự cố năm 2038

Nhiều hệ thống cũ lưu timestamp dưới dạng số nguyên có dấu 32 bit, giá trị tối đa là 2.147.483.647, tương ứng với ngày 19 tháng 1 năm 2038. Sau thời điểm đó, con số sẽ tràn và quay về năm 1901. Hầu hết hệ thống hiện đại đã chuyển sang số 64 bit, nhưng đây vẫn là điểm cần lưu ý với thiết bị nhúng và phần mềm cũ.

## Câu hỏi thường gặp

### Timestamp có tính giây nhuận không?

Không. Thời gian Unix bỏ qua giây nhuận, mỗi ngày luôn được tính đúng 86.400 giây.

### Timestamp âm có ý nghĩa gì?

Timestamp âm biểu diễn thời điểm trước năm 1970. Ví dụ `-86400` là ngày 31 tháng 12 năm 1969 theo giờ UTC.

### Vì sao kết quả giờ địa phương khác với giờ đồng nghiệp ở nước ngoài?

Vì công cụ hiển thị theo múi giờ của từng máy. Hãy so sánh dòng UTC hoặc ISO 8601, hai dòng này giống nhau ở mọi nơi.

### Đồng hồ trên công cụ có chính xác không?

Công cụ dùng đồng hồ của máy bạn. Nếu đồng hồ máy chạy sai, timestamp hiện tại cũng sai theo. Hầu hết thiết bị tự đồng bộ giờ qua Internet nên sai số rất nhỏ.
