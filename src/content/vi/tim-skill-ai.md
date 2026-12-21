---
description: Tìm skill, plugin và máy chủ MCP cho Claude, ChatGPT, Codex, Google Antigravity, Gemini theo việc bạn cần làm. Gõ tiếng Việt, lọc theo AI, chép lệnh cài ngay.
---
## Tìm đúng skill, plugin, MCP cho việc bạn cần

Các trợ lý AI như Claude, ChatGPT hay Gemini ngày càng làm được nhiều việc hơn nhờ **tiện ích mở rộng**: skill dạy AI cách làm một việc cụ thể, plugin gói sẵn nhiều tính năng, còn máy chủ **MCP** nối AI với ứng dụng bạn đang dùng như Gmail, Notion, GitHub hay Figma. Vấn đề là mỗi hãng có một chợ riêng, mỗi chợ có hàng trăm mục, tên gọi lại toàn tiếng Anh. Muốn biết "có gì giúp AI làm slide" hay "AI nào đọc được hóa đơn PDF", bạn phải mở từng trang, đọc từng mô tả.

Công cụ **Tìm skill, plugin, MCP cho AI** gom các chợ đó về một chỗ. Bạn chỉ cần gõ việc mình muốn làm bằng tiếng Việt bình thường, công cụ hiểu ý, đổi sang từ khóa tiếng Anh tương ứng rồi xếp hạng kết quả phù hợp nhất. Mỗi kết quả cho biết nó dùng được với AI nào, thuộc loại gì, ai phát triển, kèm **lệnh cài** để bạn chép ngay.

## Cách sử dụng

1. Gõ việc bạn muốn AI làm vào ô **Bạn muốn AI làm việc gì?**, ví dụ "làm slide thuyết trình", "gửi email", "cào dữ liệu web" hay "quản lý công việc". Bạn cũng có thể bấm một gợi ý có sẵn.
2. Chọn AI bạn dùng ở hàng **Dùng cho**: Claude, ChatGPT, Codex hoặc Antigravity / Gemini. Máy chủ MCP dùng được ở mọi nơi nên luôn hiện trong mọi bộ lọc.
3. Chọn **Loại** nếu bạn chỉ muốn xem skill, plugin hoặc MCP.
4. Bấm **Chép** để lấy lệnh cài hoặc địa chỉ máy chủ MCP, bấm **Chi tiết** để mở trang gốc và đọc hướng dẫn đầy đủ.
5. Kéo xuống cuối trang để xem thêm **kết quả trực tiếp từ MCP Registry chính thức** và đường dẫn sang các kho khác.

Dòng trạng thái dưới bộ lọc cho biết công cụ đã "hiểu" câu của bạn thành những từ khóa nào. Nếu kết quả chưa sát, hãy thử diễn đạt khác hoặc gõ thẳng tên ứng dụng như "Notion", "Shopify", "Figma".

## Skill, plugin và MCP khác nhau thế nào?

### Skill

**Skill** (Agent Skills) là một thư mục chứa hướng dẫn và có thể kèm đoạn mã, dạy AI cách làm một loại việc theo chuẩn riêng. Ví dụ skill `pptx` dạy Claude tạo và sửa tệp PowerPoint, skill `pdf` dạy cách đọc, gộp, tách và điền biểu mẫu PDF. Skill không kết nối ra ngoài, nó giống như cuốn sổ tay nghiệp vụ mà AI mở ra khi cần. Chuẩn Agent Skills hiện được Claude, Codex, Gemini CLI, Antigravity và nhiều công cụ lập trình khác hỗ trợ.

### MCP

**MCP** (Model Context Protocol) là giao thức mở để AI nói chuyện với phần mềm khác. Một **máy chủ MCP** cung cấp các "công cụ" như tìm email, tạo issue trên GitHub, đọc bảng Notion hay điều khiển trình duyệt. Vì là chuẩn chung, cùng một máy chủ MCP có thể dùng trong Claude, ChatGPT, Antigravity, Gemini CLI, Cursor, VS Code… Có hai kiểu: máy chủ **từ xa** (bạn chỉ cần dán một địa chỉ https) và máy chủ **chạy trên máy** (cài bằng lệnh `npx` hoặc `uvx`).

### Plugin

**Plugin** là gói cài một lần gồm nhiều thứ: vài skill, một hoặc nhiều máy chủ MCP, lệnh tắt và cấu hình. Claude Code, Codex và Antigravity đều có chợ plugin riêng. Với người không rành kỹ thuật, plugin thường là cách dễ nhất vì cài xong là dùng được ngay.

## Dữ liệu lấy từ đâu?

Danh mục hiện có hơn 500 mục, tổng hợp từ các nguồn chính thức:

- **Chợ plugin chính thức của Claude Code** do Anthropic duy trì, hơn 300 plugin của các hãng như Notion, Figma, Canva, GitHub, Stripe, Supabase, Sentry…
- **Kho skill của Anthropic**, gồm các skill xử lý Word, Excel, PowerPoint, PDF, thiết kế và tạo skill mới.
- **Chợ plugin của OpenAI** dùng cho ChatGPT và Codex, như Gmail, Google Drive, Canva, Figma, Slack, Notion.
- **Chợ plugin của Google Antigravity**, gồm plugin chính thức của Google (Gmail, Google Docs, Sheets, Slides, Firebase…) và plugin đối tác.
- **Các máy chủ MCP phổ biến** được chọn lọc thủ công, có mô tả tiếng Việt: GitHub, Playwright, Chrome DevTools, Context7, Notion, Firecrawl, Supabase…

Ngày cập nhật được ghi ngay dưới bộ lọc. Ngoài danh mục trên, mỗi lần bạn tìm, công cụ còn hỏi trực tiếp **MCP Registry chính thức** (registry.modelcontextprotocol.io) để lấy thêm máy chủ mới nhất.

## Cách cài cho từng AI

- **Claude Code**: gõ lệnh `/plugin install tên@claude-plugins-official` ngay trong Claude Code. Với skill của Anthropic, thêm kho trước bằng `/plugin marketplace add anthropics/skills`. Trên ứng dụng Claude, vào phần Kết nối (Connectors) để thêm máy chủ MCP từ xa bằng địa chỉ https.
- **ChatGPT**: mở phần Ứng dụng (Apps) trong cài đặt để tìm và bật ứng dụng. Máy chủ MCP tự thêm cần bật chế độ nhà phát triển.
- **Codex**: mở mục plugin trong Codex hoặc khai báo máy chủ MCP trong tệp cấu hình.
- **Google Antigravity**: vào Plugins > Marketplace và bấm Add, hoặc gõ `/plugin install tên@antigravity-plugins-official` (thay `official` bằng `partners` với plugin đối tác).
- **Gemini CLI, Cursor, VS Code**: thêm máy chủ MCP vào tệp cấu hình theo hướng dẫn ở trang Chi tiết.

Giao diện từng ứng dụng thay đổi khá nhanh, nên luôn xem trang Chi tiết để có hướng dẫn mới nhất.

## Lưu ý an toàn khi cài

Máy chủ MCP và plugin có thể **đọc dữ liệu và thực hiện hành động thay bạn**: gửi email, xóa tệp, chạy lệnh trên máy. Vì vậy:

- Ưu tiên bản chính thức do chính hãng phát hành, ví dụ máy chủ GitHub của GitHub, máy chủ Notion của Notion.
- Kết quả trực tiếp từ MCP Registry được đánh dấu **Chưa kiểm duyệt** vì do nhà phát triển tự đăng. Hãy đọc mã nguồn hoặc đánh giá trước khi dùng.
- Chỉ cấp quyền vừa đủ, dùng khóa API riêng có giới hạn, và đọc kỹ hộp thoại xác nhận trước khi cho AI làm việc quan trọng.

## Quyền riêng tư

Danh mục được tải về và lọc ngay trên trình duyệt của bạn. Riêng phần kết quả trực tiếp, công cụ gửi **một từ khóa tiếng Anh** (ví dụ "pdf" hay "email") đến MCP Registry chính thức để lấy danh sách máy chủ. Câu bạn gõ đầy đủ không được gửi đi đâu, và trang không lưu lại lịch sử tìm kiếm.

## Câu hỏi thường gặp

### Công cụ này có miễn phí không?

Có. Công cụ miễn phí, không cần đăng ký. Một số plugin hoặc máy chủ MCP trong danh mục có thể yêu cầu tài khoản hoặc gói trả phí của chính hãng đó.

### Tôi gõ tiếng Việt có tìm được không?

Được. Công cụ có bộ từ điển việc thường gặp (làm slide, gửi email, đăng bài, kế toán, quản lý dự án…) để đổi câu tiếng Việt sang từ khóa tiếng Anh. Bạn cũng có thể gõ tiếng Anh hoặc tên ứng dụng.

### Máy chủ MCP dùng được với ChatGPT không?

Được. MCP là chuẩn mở, ChatGPT hỗ trợ máy chủ MCP qua ứng dụng và chế độ nhà phát triển. Claude, Codex, Antigravity, Gemini CLI và Cursor cũng dùng được cùng máy chủ đó.

### Vì sao mô tả của nhiều mục là tiếng Anh?

Mô tả được lấy nguyên văn từ chợ plugin của từng hãng để đảm bảo chính xác. Các máy chủ MCP phổ biến nhất có thêm mô tả tiếng Việt.

### Không tìm thấy thứ tôi cần thì sao?

Hãy xem phần kết quả từ MCP Registry và bấm các đường dẫn ở mục **Tìm tiếp ở các kho khác** như Smithery, Glama, PulseMCP, skills.sh hay GitHub. Bạn cũng có thể nhờ chính AI tạo skill riêng bằng skill `skill-creator` hoặc dựng máy chủ MCP bằng `mcp-builder`.
