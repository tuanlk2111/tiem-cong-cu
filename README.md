# Tiệm Công Cụ

Bộ công cụ web miễn phí, giao diện tiếng Việt. Mọi công cụ chạy trên trình duyệt, không cần máy chủ.

## Cấu trúc

- `src/app.js`: định nghĩa từng công cụ (giao diện + xử lý), mẫu trang và tìm kiếm.
- `src/app.css`: giao diện.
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

## Thêm công cụ mới

Gọi `tool(id, nhóm, tên, mô tả, từ khóa, html, bind, các bước)` trong `src/app.js`, rồi chạy `npm run build`.

Nhóm: `web`, `txt`, `dev`, `calc`.
