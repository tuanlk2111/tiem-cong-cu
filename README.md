# Tiệm Công Cụ / TiemTool

Bộ công cụ web miễn phí, tiếng Việt (`/`) và tiếng Anh (`/en/`). Mọi công cụ, kể cả chuyển đổi PDF, chạy trên trình duyệt, không cần máy chủ.

## Cấu trúc

- `src/app.js`: định nghĩa từng công cụ (giao diện + xử lý), mẫu trang và tìm kiếm.
- `src/app.css`: giao diện.
- `src/vendor/`: thư viện tự lưu trữ (pdf.js, SheetJS, jsPDF, jsPDF-AutoTable, qrcode-generator) và font Be Vietnam Pro (OFL) để PDF có tiếng Việt.
- Chữ hiển thị viết dạng `L('tiếng Việt','English')`; mỗi công cụ có slug tiếng Việt (id) và slug tiếng Anh.
- `scripts/build.js`: tạo trang tĩnh vào `public/`, mỗi công cụ một trang riêng (`/dem-tu/`, `/tao-mat-khau/`…) kèm title, description, canonical, Open Graph, `sitemap.xml` và `robots.txt`.
- `site.config.json`: tên miền và tên trang. Đổi `siteUrl` khi có tên miền thật.
- `public/`: kết quả build, đã được commit sẵn để đưa lên hosting không cần build.

## Chạy thử trên máy

```bash
npm run dev      # cần Node 18+, mở http://localhost:3000
```

## Đưa lên mạng

**Vercel**: Import kho này, giữ nguyên cài đặt (đã có `vercel.json`).

**Cloudflare Pages**: Build command `node scripts/build.js`, output directory `public`.

**GitHub Pages**: Settings → Pages, chọn GitHub Actions hoặc trỏ tới thư mục `public`.

## Chặn / mở cho Google lập chỉ mục

Đang **mở** cho Google lập chỉ mục từ 2026-12-18 (`"noindex": false`). Muốn chặn lại: đặt `"noindex": true` (tạo `robots.txt` Disallow và thẻ `noindex`), có thể thêm header `X-Robots-Tag: noindex, nofollow` trong `vercel.json`.


## Google Analytics

Mã Google Analytics 4 (`G-...`) nằm ở `googleTagId` trong `site.config.json`; `scripts/build.js` chèn vào `<head>` của mọi trang. Để trống (`""`) thì không chèn.

## Thêm công cụ mới

Gọi `tool(id, slugTiengAnh, nhóm, tên, mô tả, từ khóa, html, bind, các bước)` trong `src/app.js`, rồi chạy `npm run build`.

Nhóm: `pdf`, `web`, `txt`, `dev`, `calc`, `ai`.

## Danh mục cho công cụ Tìm skill, plugin, MCP

- `src/data/ai-curated.json`: phần viết tay (máy chủ MCP phổ biến có mô tả tiếng Việt, chợ plugin Google Antigravity).
- `npm run ai-catalog`: tải chợ plugin Claude Code, kho skill Anthropic, chợ plugin OpenAI, gộp với phần viết tay thành `src/data/ai-catalog.json`. Cần mạng. GitHub Actions (`.github/workflows/ai-catalog.yml`) tự chạy mỗi thứ Hai 8 giờ sáng giờ Việt Nam và commit vào `main` khi danh sách có thay đổi; cũng chạy tay được ở tab Actions.
- `npm run build` chép tệp đó sang `public/assets/ai-catalog.json`; trình duyệt tải và lọc tại chỗ, chỉ gửi một từ khóa tiếng Anh tới MCP Registry chính thức để lấy kết quả trực tiếp.

## Công cụ AI chạy trên trình duyệt

Xóa nền ảnh, Làm nét ảnh và Chuyển giọng nói thành chữ chạy mô hình trong `src/ai-worker.js`, không cần máy chủ hay khóa API.

- Mô hình lớn tải từ Hugging Face lúc chạy, khóa theo commit; mô hình làm nét ảnh (5 MB) nằm trong `src/vendor/`. Giấy phép: `src/vendor/LICENSES.md`.
- `vercel.json` đặt header COOP/COEP cho các trang này để chạy đa luồng. Thêm công cụ AI mới thì thêm slug vào đó; thiếu header vẫn chạy nhưng chậm hơn.
- `src/vendor/ai.min.mjs` là gói esbuild từ `export { pipeline, env } from '@huggingface/transformers'; export * as ort from 'onnxruntime-web/webgpu';` với `--bundle --format=esm --minify --conditions=onnxruntime-web-use-extern-wasm`. Nâng cấp thì chép cả hai cặp tệp `ort-wasm-simd-threaded` cùng phiên bản.

## Thêm ngôn ngữ mới

1. Thêm mã ngôn ngữ vào `LANGS` và tên hiển thị vào `LANG_NAMES` trong `scripts/build.js`.
2. Trong `src/app.js`, mở rộng hàm `L()` cho ngôn ngữ mới và thêm slug cho từng công cụ.
3. Trình đơn địa cầu ở đầu trang tự liệt kê mọi ngôn ngữ trong `LANGS`.
