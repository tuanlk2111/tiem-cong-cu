// Tạo trang tĩnh cho mọi ngôn ngữ: node scripts/build.js  ->  thư mục public/
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const root = path.join(__dirname, '..');
const cfg = JSON.parse(fs.readFileSync(path.join(root, 'site.config.json'), 'utf8'));
const site = (process.env.SITE_URL || cfg.siteUrl).replace(/\/$/, '');
const noindex = process.env.NOINDEX ? process.env.NOINDEX === '1' : !!cfg.noindex;
const LANGS = ['vi', 'en'];
// Tên hiển thị của từng ngôn ngữ trong trình đơn (thêm ngôn ngữ mới ở đây và trong src/app.js)
const LANG_NAMES = { vi: 'Tiếng Việt', en: 'English' };
const prefix = l => (l === 'vi' ? '' : '/' + l);

const out = path.join(root, 'public');
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(path.join(out, 'assets/vendor'), { recursive: true });
const js = fs.readFileSync(path.join(root, 'src/app.js'), 'utf8');
const css = fs.readFileSync(path.join(root, 'src/app.css'), 'utf8');
fs.writeFileSync(path.join(out, 'assets/app.js'), js);
fs.writeFileSync(path.join(out, 'assets/app.css'), css);
for (const f of fs.readdirSync(path.join(root, 'src/vendor'))) fs.copyFileSync(path.join(root, 'src/vendor', f), path.join(out, 'assets/vendor', f));
fs.copyFileSync(path.join(root, 'src/favicon.svg'), path.join(out, 'favicon.svg'));
const v = crypto.createHash('md5').update(js + css).digest('hex').slice(0, 8);

// Load src/app.js once per language.
const appFor = lang => {
  globalThis.TCC_LANG = lang;
  delete require.cache[require.resolve(path.join(root, 'src/app.js'))];
  return require(path.join(root, 'src/app.js'));
};
const apps = Object.fromEntries(LANGS.map(l => [l, appFor(l)]));

// Every page, keyed so that the same page in each language can be linked (hreflang, language switch).
const pages = {}; // key -> {lang -> {url, title, desc, active, body, pageId}}
const put = (key, lang, p) => ((pages[key] ??= {})[lang] = p);
for (const lang of LANGS) {
  const A = apps[lang], P = prefix(lang), en = lang === 'en';
  put('home', lang, { url: `${P}/`, pageId: '', title: en ? `${A.BRAND}: free online tools` : `${A.BRAND}: công cụ web miễn phí trực tuyến`,
    desc: en ? `${A.T.length} free tools that run in your browser: PDF to text and Excel, word counter, password generator, QR codes, MD5 and more.`
             : `${A.T.length} công cụ web miễn phí chạy ngay trên trình duyệt: PDF sang văn bản và Excel, đếm từ, tạo mật khẩu, mã QR, MD5 và nhiều hơn nữa.`,
    body: A.homeHTML(null) });
  for (const c of A.CATS) put('cat-' + c.id, lang, { url: A.catUrl(c), pageId: 'cat-' + c.id, active: c.id, title: `${c.name} | ${A.BRAND}`, desc: c.desc + '.', body: A.homeHTML(c.id) });
  for (const t of A.T) put(t.id, lang, { url: A.url(t), pageId: t.id, active: t.cat, title: en ? `${t.name}: free online | ${A.BRAND}` : `${t.name} trực tuyến miễn phí | ${A.BRAND}`, desc: t.desc, body: A.toolHTML(t) });
  put('about', lang, { url: `${P}/${en ? 'about' : 'gioi-thieu'}/`, pageId: 'about', title: `${en ? 'About' : 'Giới thiệu'} | ${A.BRAND}`, desc: en ? `About ${A.BRAND} and privacy.` : `Về ${A.BRAND} và quyền riêng tư.`, body: A.aboutHTML() });
}

const render = (lang, p, alts) => {
  const A = apps[lang], e = A.esc;
  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${e(p.title)}</title>
<meta name="description" content="${e(p.desc)}">
${noindex ? '<meta name="robots" content="noindex, nofollow">\n' : ''}<link rel="canonical" href="${site}${p.url}">
${Object.entries(alts).map(([l, a]) => `<link rel="alternate" hreflang="${l}" href="${site}${a.url}">`).join('\n')}
${alts.vi ? `<link rel="alternate" hreflang="x-default" href="${site}${alts.vi.url}">` : ''}
<meta property="og:type" content="website">
<meta property="og:site_name" content="${e(A.BRAND)}">
<meta property="og:locale" content="${lang === 'vi' ? 'vi_VN' : 'en_US'}">
<meta property="og:url" content="${site}${p.url}">
<meta property="og:title" content="${e(p.title)}">
<meta property="og:description" content="${e(p.desc)}">
<meta name="twitter:card" content="summary">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/assets/app.css?v=${v}">
</head>
<body data-page="${p.pageId}">
${A.header(p.active, LANGS.map(l => ({ lang: l, label: LANG_NAMES[l], url: (alts[l] || pages.home[l]).url })))}
<main>${p.body}</main>
${A.footer()}
<script src="/assets/app.js?v=${v}"></script>
</body>
</html>
`;
};

const urls = [];
for (const key in pages) for (const lang in pages[key]) {
  const p = pages[key][lang], dir = path.join(out, p.url);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), render(lang, p, pages[key]));
  urls.push([p.url, pages[key]]);
}
const nf = { url: '/404', pageId: '404', active: null, title: 'Không tìm thấy trang · Page not found', desc: '',
  body: `<section class="tool-head" style="--k:#e8452c"><div class="wrap"><h1>Không tìm thấy trang</h1><p>Page not found. <a href="/">Về trang chủ</a> · <a href="/en/">Go home</a></p></div></section>` };
fs.writeFileSync(path.join(out, '404.html'), render('vi', nf, {}).replace(/<link rel="canonical"[^>]*>\n/, ''));

const today = new Date().toLocaleDateString('sv');
fs.writeFileSync(path.join(out, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.map(([u, alts]) => `  <url><loc>${site}${u}</loc><lastmod>${today}</lastmod>${Object.entries(alts).map(([l, a]) => `<xhtml:link rel="alternate" hreflang="${l}" href="${site}${a.url}"/>`).join('')}</url>`).join('\n')}
</urlset>
`);
fs.writeFileSync(path.join(out, 'robots.txt'), noindex
  ? `# Tạm thời chặn lập chỉ mục. Đổi "noindex" thành false trong site.config.json để mở.\nUser-agent: *\nDisallow: /\n`
  : `User-agent: *\nAllow: /\nSitemap: ${site}/sitemap.xml\n`);
console.log(`Đã tạo ${urls.length} trang (${LANGS.join(', ')}) vào public/ · site: ${site} · noindex: ${noindex}`);
