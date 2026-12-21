// Cập nhật danh mục skill, plugin, MCP cho công cụ "Tìm skill, plugin, MCP cho AI".
// Chạy: node scripts/ai-catalog.js   (cần mạng, Node 18+)   ->  src/data/ai-catalog.json
// Nguồn tự động: chợ plugin chính thức của Claude Code, kho skill của Anthropic, chợ plugin của OpenAI (ChatGPT/Codex).
// Nguồn viết tay: src/data/ai-curated.json (máy chủ MCP phổ biến, chợ plugin Google Antigravity).
// build.js chỉ đọc tệp đã tạo, không gọi mạng, nên Vercel build luôn ổn định.
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const RAW = 'https://raw.githubusercontent.com/';
const get = async (u, json = true) => {
  for (let i = 0; i < 3; i++) {
    try { const r = await fetch(u); if (r.status === 404) return null; if (!r.ok) throw new Error(r.status + ' ' + u); return json ? r.json() : r.text(); }
    catch (e) { if (i === 2) throw e; await new Promise(ok => setTimeout(ok, 1000 * (i + 1))); }
  }
};
const clip = (s, n = 260) => { s = String(s || '').replace(/\s+/g, ' ').trim(); return s.length > n ? s.slice(0, s.lastIndexOf(' ', n - 1)) + '…' : s; };
const hasMcp = s => /\bMCP\b/i.test(s);
const hasSkill = s => /\bskills?\b/i.test(s);

// Gom danh mục của từng nguồn về một bộ chung (tên hiển thị nằm trong src/app.js)
const CAT = {
  development: 'dev', 'developer tools': 'dev', deployment: 'dev', migration: 'dev', testing: 'dev', automation: 'work',
  productivity: 'work', 'business & operations': 'work', communication: 'comm', database: 'data', 'data & analytics': 'data',
  monitoring: 'ops', security: 'security', design: 'design', creativity: 'design', learning: 'learn', 'education & research': 'learn',
  'scientific research': 'science', math: 'science', location: 'dev', finance: 'finance'
};
const cat = c => CAT[String(c || '').toLowerCase()] || 'other';

async function claudePlugins() {
  const m = await get(RAW + 'anthropics/claude-plugins-official/main/.claude-plugin/marketplace.json');
  return m.plugins.map(p => {
    const d = p.description || '', src = p.source || {};
    const repo = typeof src === 'string' ? 'https://github.com/anthropics/claude-plugins-official/tree/main/' + src.replace(/^\.\//, '')
      : src.url ? src.url.replace(/\.git$/, '') + (src.path ? '/tree/' + (src.ref || 'HEAD') + '/' + src.path : '') : '';
    const t = ['plugin']; if (hasMcp(d)) t.push('mcp'); if (hasSkill(d)) t.push('skill');
    return { n: p.name, d: clip(d), t, p: ['claude'], c: cat(p.category), by: (p.author && p.author.name) || '', u: p.homepage || repo,
      i: `/plugin install ${p.name}@claude-plugins-official`, s: 'claude-official' };
  });
}

async function anthropicSkills() {
  const m = await get(RAW + 'anthropics/skills/main/.claude-plugin/marketplace.json');
  const out = [];
  for (const pl of m.plugins) for (const sp of pl.skills || []) {
    const id = sp.split('/').pop();
    const md = await get(RAW + 'anthropics/skills/main/' + sp.replace(/^\.\//, '') + '/SKILL.md', false);
    if (!md) continue;
    const fm = (md.match(/^---\n([\s\S]*?)\n---/) || [, ''])[1];
    let d = (fm.match(/^description:\s*(.+)$/m) || [, ''])[1].trim().replace(/^["']|["']$/g, '').replace(/\\"/g, '"');
    out.push({ n: id, d: clip(d), t: ['skill'], p: ['claude'], c: /docx|xlsx|pptx|pdf/.test(id) ? 'docs' : /design|art|theme|gif|brand/.test(id) ? 'design' : 'dev', by: 'Anthropic',
      u: 'https://github.com/anthropics/skills/tree/main/skills/' + id, i: `/plugin marketplace add anthropics/skills  →  /plugin install ${pl.name}@anthropic-agent-skills`, s: 'anthropic-skills' });
  }
  return out;
}

async function openaiPlugins() {
  const m = await get(RAW + 'openai/plugins/main/.agents/plugins/marketplace.json');
  const out = [];
  for (const p of m.plugins) {
    const local = p.source && p.source.source === 'local';
    const j = local ? await get(RAW + 'openai/plugins/main/' + p.source.path.replace(/^\.\//, '') + '/.codex-plugin/plugin.json') : null;
    const f = j && j.interface || {};
    const d = f.shortDescription || (j && j.description) || '';
    const t = ['plugin']; if (j && j.mcpServers) t.push('mcp'); if (j && j.skills) t.push('skill');
    const codexOnly = (p.policy && p.policy.products || []).length && !(p.policy.products || []).includes('CHATGPT');
    out.push({ n: f.displayName || p.name, d: clip(d.split('\n')[0]), t, p: codexOnly ? ['codex'] : ['chatgpt', 'codex'], c: cat(p.category),
      by: f.developerName || (j && j.author && j.author.name) || '', k: (j && j.keywords || []).join(' '),
      u: local ? 'https://github.com/openai/plugins/tree/main/' + p.source.path.replace(/^\.\//, '') : (p.source.url || '').replace(/\.git$/, ''),
      i: '', s: 'openai' });
  }
  return out;
}

(async () => {
  const cur = JSON.parse(fs.readFileSync(path.join(root, 'src/data/ai-curated.json'), 'utf8'));
  const parts = await Promise.all([claudePlugins(), anthropicSkills(), openaiPlugins()]);
  const ag = cur.antigravity.map(([slug, n, d, c, partner]) => ({ n, d, t: ['plugin'], p: ['antigravity'], c, by: partner ? '' : 'Google',
    u: 'https://antigravity.google/docs/marketplace', i: `/plugin install ${slug}@antigravity-plugins-${partner ? 'partners' : 'official'}`, s: 'antigravity' }));
  const items = [...cur.mcp, ...parts[1], ...parts[0], ...parts[2], ...ag];
  const data = { updated: new Date().toISOString().slice(0, 10), count: items.length, items };
  fs.writeFileSync(path.join(root, 'src/data/ai-catalog.json'), JSON.stringify(data));
  console.log(`ai-catalog: ${items.length} mục (MCP tuyển chọn ${cur.mcp.length}, skill Anthropic ${parts[1].length}, plugin Claude ${parts[0].length}, plugin OpenAI ${parts[2].length}, Antigravity ${ag.length})`);
})().catch(e => { console.error(e); process.exit(1); });
