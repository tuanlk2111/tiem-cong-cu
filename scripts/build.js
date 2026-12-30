// Tạo trang tĩnh cho mọi ngôn ngữ: node scripts/build.js  ->  thư mục public/
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const root = path.join(__dirname, '..');
const cfg = JSON.parse(fs.readFileSync(path.join(root, 'site.config.json'), 'utf8'));
const site = (process.env.SITE_URL || cfg.siteUrl).replace(/\/$/, '');
const noindex = process.env.NOINDEX ? process.env.NOINDEX === '1' : !!cfg.noindex;
// Google Analytics: đổi mã ở "googleTagId" trong site.config.json, để trống thì không chèn.
const tagId = cfg.googleTagId || '';
if (tagId && !/^(G|GTM)-[A-Z0-9]+$/.test(tagId)) throw new Error(`googleTagId không hợp lệ: ${tagId}`);
const tagHead = tagId ? `<script async src="https://www.googletagmanager.com/gtm.js?id=${tagId}"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
</script>\n` : '';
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
const worker = fs.readFileSync(path.join(root, 'src/ai-worker.js'), 'utf8');
fs.writeFileSync(path.join(out, 'assets/ai-worker.js'), worker);
for (const f of fs.readdirSync(path.join(root, 'src/vendor'))) fs.copyFileSync(path.join(root, 'src/vendor', f), path.join(out, 'assets/vendor', f));
fs.copyFileSync(path.join(root, 'src/favicon.svg'), path.join(out, 'favicon.svg'));
// Danh mục cho công cụ Tìm skill, plugin, MCP (cập nhật bằng node scripts/ai-catalog.js)
const aiCatalog = fs.readFileSync(path.join(root, 'src/data/ai-catalog.json'), 'utf8');
fs.writeFileSync(path.join(out, 'assets/ai-catalog.json'), aiCatalog);
const v = crypto.createHash('md5').update(js + css + worker + aiCatalog).digest('hex').slice(0, 8);

// Load src/app.js once per language.
const appFor = lang => {
  globalThis.TCC_LANG = lang;
  delete require.cache[require.resolve(path.join(root, 'src/app.js'))];
  return require(path.join(root, 'src/app.js'));
};
const apps = Object.fromEntries(LANGS.map(l => [l, appFor(l)]));

// ---- SEO articles: src/content/<lang>/<key>.md (key = tool id, home, cat-<id>) ----
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const inline = s => esc(s).replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, '<a href="$2">$1</a>');
const slugify = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
// Dòng ":: a b c" hoặc ":: a | b" thành các nút bấm để sao chép. "Nhãn=>U+3164" sao chép kí tự đứng sau =>.
const copyRow = s => {
  const wide = s.includes(' | ');
  return `<div class="cp${wide ? ' wide' : ''}">${s.split(wide ? ' | ' : /\s+/).map(x => { const [lab, val = lab] = x.trim().split('=>'); return `<button type="button" data-copy="${esc(val.replace(/^U\+([0-9A-F]{4,6})$/, (_, h) => `&#x${h};`)).replace(/&amp;#x/g, '&#x')}">${esc(lab)}</button>`; }).join('')}</div>`;
};
const FAQ_RE = /^(câu hỏi thường gặp|frequently asked questions|faq)/i;
function article(lang, key) {
  const f = path.join(root, 'src/content', lang, key + '.md');
  if (!fs.existsSync(f)) return null;
  let src = fs.readFileSync(f, 'utf8').replace(/\r/g, '');
  const meta = {};
  src = src.replace(/^---\n([\s\S]*?)\n---\n/, (_, m) => { m.split('\n').forEach(l => { const i = l.indexOf(':'); if (i > 0) meta[l.slice(0, i).trim()] = l.slice(i + 1).trim(); }); return ''; });
  const html = [], toc = [], faq = [];
  let list = null, inFaq = false, q = null;
  const close = () => { if (list) { html.push(`</${list}>`); list = null; } };
  for (const raw of src.split('\n')) {
    const l = raw.trim();
    if (!l) { close(); continue; }
    let m;
    if ((m = l.match(/^:: (.+)/))) { close(); html.push(copyRow(m[1])); }
    else if ((m = l.match(/^## (.+)/))) { close(); const id = slugify(m[1]); toc.push([id, m[1]]); inFaq = FAQ_RE.test(m[1]); q = null; html.push(`<h2 id="${id}">${inline(m[1])}</h2>`); }
    else if ((m = l.match(/^### (.+)/))) { close(); if (inFaq) { q = { q: m[1], a: [] }; faq.push(q); } html.push(`<h3>${inline(m[1])}</h3>`); }
    else if ((m = l.match(/^- (.+)/))) { if (list !== 'ul') { close(); html.push('<ul>'); list = 'ul'; } html.push(`<li>${inline(m[1])}</li>`); if (q) q.a.push(m[1]); }
    else if ((m = l.match(/^(\d+)\. (.+)/))) { m = [m[0], m[2], m[1]]; if (list !== 'ol') { close(); html.push(m[2] === '1' ? '<ol>' : `<ol start="${m[2]}">`); list = 'ol'; } html.push(`<li>${inline(m[1])}</li>`); if (q) q.a.push(m[1]); }
    else { close(); html.push(`<p>${inline(l)}</p>`); if (q) q.a.push(l); }
  }
  close();
  const plain = src.replace(/^:: .*$/gm, '').replace(/[#*\-\[\]()]/g, ' ');
  const words = (plain.match(/\S+/g) || []).length;
  const tocTitle = lang === 'vi' ? 'Nội dung bài viết' : 'In this article';
  const body = `<section class="seo"><div class="wrap"><div class="seo-grid"><nav class="toc" aria-label="${tocTitle}"><b>${tocTitle}</b>${toc.map(([id, t]) => `<a href="#${id}">${esc(t)}</a>`).join('')}</nav><article>${html.join('\n')}</article></div></div></section>`;
  const faqLd = faq.length ? { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(x => ({ '@type': 'Question', name: x.q.replace(/\*\*|`/g, ''), acceptedAnswer: { '@type': 'Answer', text: x.a.join(' ').replace(/\*\*|`/g, '').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1') } })) } : null;
  return { body, meta, words, faqLd };
}
const wordReport = [];

// Every page, keyed so that the same page in each language can be linked (hreflang, language switch).
const pages = {}; // key -> {lang -> {url, title, desc, active, body, pageId}}
const put = (key, lang, p) => ((pages[key] ??= {})[lang] = p);
for (const lang of LANGS) {
  const A = apps[lang], P = prefix(lang), en = lang === 'en';
  put('home', lang, { url: `${P}/`, pageId: '', title: en ? `${A.BRAND} | Free Online Tools for PDF, Text and More` : `${A.BRAND} | Công cụ web miễn phí trực tuyến`,
    desc: en ? `${A.T.length} free tools that run in your browser: PDF to text and Excel, word counter, password generator, QR codes, MD5 and more.`
             : `${A.T.length} công cụ web miễn phí chạy ngay trên trình duyệt: PDF sang văn bản và Excel, đếm từ, tạo mật khẩu, mã QR, MD5 và nhiều hơn nữa.`,
    body: A.homeHTML(null) });
  for (const c of A.CATS) put('cat-' + c.id, lang, { url: A.catUrl(c), pageId: 'cat-' + c.id, active: c.id, title: `${c.name} | ${A.BRAND}`, desc: c.desc + '.', body: A.homeHTML(c.id) });
  for (const t of A.T) put(t.id, lang, { url: A.url(t), pageId: t.id, active: t.cat, title: en ? `${t.name} Online Free | ${A.BRAND}` : `${t.name} trực tuyến miễn phí | ${A.BRAND}`, desc: t.desc, body: A.toolHTML(t) });
  put('about', lang, { url: `${P}/${en ? 'about' : 'gioi-thieu'}/`, pageId: 'about', title: `${en ? 'About and contact' : 'Giới thiệu và liên hệ'} | ${A.BRAND}`, desc: en ? `About ${A.BRAND}, privacy, contact email and tool requests.` : `Về ${A.BRAND}, quyền riêng tư, email liên hệ và gửi yêu cầu công cụ mới.`, body: A.aboutHTML() });
}

for (const key in pages) for (const lang in pages[key]) {
  const p = pages[key][lang], a = article(lang, key);
  if (a) { p.body += a.body; p.ld = a.faqLd ? [a.faqLd] : []; if (a.meta.description) p.desc = a.meta.description; if (a.meta.title) p.title = a.meta.title; wordReport.push(`${lang}/${key}: ${a.words}`); }
  else p.ld = [];
  const A = apps[lang], home = pages.home[lang];
  const crumbs = [[A.BRAND, home.url]];
  if (key.startsWith('cat-')) crumbs.push([p.title.split(' | ')[0], p.url]);
  const t = A.byId[key];
  if (t) { const c = A.catOf(t.cat); crumbs.push([c.name, A.catUrl(c)], [t.name, p.url]);
    p.ld.push({ '@context': 'https://schema.org', '@type': 'WebApplication', name: t.name, url: site + p.url, description: p.desc, applicationCategory: 'UtilitiesApplication', operatingSystem: 'Any', browserRequirements: 'Requires JavaScript', inLanguage: lang, isAccessibleForFree: true, offers: { '@type': 'Offer', price: '0', priceCurrency: lang === 'vi' ? 'VND' : 'USD' } }); }
  if (key === 'about') p.ld.push({ '@context': 'https://schema.org', '@type': 'Organization', name: A.BRAND, url: site + home.url, email: A.EMAIL, contactPoint: { '@type': 'ContactPoint', contactType: 'customer support', email: A.EMAIL, availableLanguage: ['Vietnamese', 'English'] } });
  if (key === 'home') p.ld.push({ '@context': 'https://schema.org', '@type': 'WebSite', name: A.BRAND, url: site + p.url, inLanguage: lang });
  if (crumbs.length > 1) p.ld.push({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: crumbs.map(([n, u], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item: site + u })) });
}

const render = (lang, p, alts) => {
  const A = apps[lang], e = A.esc;
  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
${tagHead}<title>${e(p.title)}</title>
<meta name="description" content="${e(p.desc)}">
<meta name="robots" content="${noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large, max-snippet:-1'}">\n<link rel="canonical" href="${site}${p.url}">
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
${(p.ld || []).map(x => `<script type="application/ld+json">${JSON.stringify(x).replace(/</g, '\\u003c')}</script>`).join('\n')}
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
const nf = { url: '/404', pageId: '404', active: null, title: 'Không tìm thấy trang | Page not found', desc: '',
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
if (process.env.WORDS) console.log(wordReport.join('\n'));
console.log(`Bài viết: ${wordReport.length} | Đã tạo ${urls.length} trang (${LANGS.join(', ')}) vào public/ | site: ${site} | noindex: ${noindex}`);
