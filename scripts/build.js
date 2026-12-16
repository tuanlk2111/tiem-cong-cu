// Tạo trang tĩnh: node scripts/build.js  ->  thư mục public/
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const cfg = JSON.parse(fs.readFileSync(path.join(root, 'site.config.json'), 'utf8'));
const site = (process.env.SITE_URL || cfg.siteUrl).replace(/\/$/, '');
global.TextEncoder ??= require('util').TextEncoder;
const { T, CATS, byId, header, footer, homeHTML, aboutHTML, toolHTML, esc } = require(path.join(root, 'src/app.js'));
const out = path.join(root, 'public');
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(path.join(out, 'assets'), { recursive: true });

const hash = s => require('crypto').createHash('md5').update(s).digest('hex').slice(0, 8);
const js = fs.readFileSync(path.join(root, 'src/app.js'), 'utf8');
const css = fs.readFileSync(path.join(root, 'src/app.css'), 'utf8');
fs.writeFileSync(path.join(out, 'assets/app.js'), js);
fs.writeFileSync(path.join(out, 'assets/app.css'), css);
fs.copyFileSync(path.join(root, 'src/favicon.svg'), path.join(out, 'favicon.svg'));
const v = hash(js + css);

const page = ({ url, title, desc, active, body, pageId, qr }) => `<!DOCTYPE html>
<html lang="${cfg.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${site}${url}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(cfg.siteName)}">
<meta property="og:url" content="${site}${url}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta name="twitter:card" content="summary">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Red+Hat+Display:wght@600;800&family=Red+Hat+Text:wght@400;500;700&family=Red+Hat+Mono&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/assets/app.css?v=${v}">
</head>
<body data-page="${pageId}">
${header(active)}
<main>${body}</main>
${footer()}
${qr ? '<script src="https://cdnjs.cloudflare.com/ajax/libs/qrcode-generator/1.4.4/qrcode.min.js"></script>\n' : ''}<script src="/assets/app.js?v=${v}"></script>
</body>
</html>
`;
const write = (url, html) => {
  const dir = path.join(out, url);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), html);
};
const urls = [];
const add = (o) => { write(o.url, page(o)); urls.push(o.url); };

add({ url: '/', pageId: '', title: `${cfg.siteName}: công cụ web miễn phí trực tuyến`, desc: `${T.length} công cụ web miễn phí chạy ngay trên trình duyệt: đếm từ, tạo mật khẩu, mã QR, MD5, kiểm tra thẻ meta và nhiều hơn nữa.`, body: homeHTML(null) });
for (const c of CATS) add({ url: `/${c.slug}/`, pageId: 'cat-' + c.id, active: c.id, title: `${c.name}: công cụ miễn phí | ${cfg.siteName}`, desc: c.desc + '.', body: homeHTML(c.id) });
for (const t of T) add({ url: `/${t.id}/`, pageId: t.id, active: t.cat, title: `${t.name} trực tuyến miễn phí | ${cfg.siteName}`, desc: t.desc, body: toolHTML(t), qr: t.id === 'tao-ma-qr' });
add({ url: '/gioi-thieu/', pageId: 'about', title: `Giới thiệu | ${cfg.siteName}`, desc: `Về ${cfg.siteName} và quyền riêng tư.`, body: aboutHTML() });

fs.writeFileSync(path.join(out, '404.html'), page({ url: '/404', pageId: '404', title: `Không tìm thấy trang | ${cfg.siteName}`, desc: 'Trang không tồn tại.', body: `<section class="tool-head" style="--k:#e8452c"><div class="wrap"><h1>Không tìm thấy trang</h1><p>Thử tìm công cụ ở ô tìm kiếm phía trên hoặc <a href="/">về trang chủ</a>.</p></div></section>` }));
const today = new Date().toLocaleDateString('sv');
fs.writeFileSync(path.join(out, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(u => `  <url><loc>${site}${u}</loc><lastmod>${today}</lastmod></url>`).join('\n')}\n</urlset>\n`);
fs.writeFileSync(path.join(out, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${site}/sitemap.xml\n`);
console.log(`Đã tạo ${urls.length} trang vào public/ (site: ${site})`);
