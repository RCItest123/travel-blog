// SEO 檢查：每次建置前跑一次，找出標題、摘要、小標、圖片替代文字等問題
// 錯誤（error）會讓建置失敗，提醒（warn）只會列出來
import fs from 'node:fs';
import path from 'node:path';

const dir = 'src/content/posts';
const files = fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => f.endsWith('.md')) : [];
let errors = 0, warns = 0;
const titles = new Map();

for (const f of files) {
  const raw = fs.readFileSync(path.join(dir, f), 'utf8');
  const m = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  const out = [];
  const err = (s) => { out.push('  ✗ ' + s); errors++; };
  const warn = (s) => { out.push('  ! ' + s); warns++; };
  if (!m) { err('缺少開頭的 --- 文章資料區'); console.log(f + '\n' + out.join('\n')); continue; }
  const [, fm, body] = m;
  const get = (k) => (fm.match(new RegExp('^' + k + ':\\s*(.+)$', 'm')) || [])[1]?.replace(/^["']|["']$/g, '').trim();
  const draft = get('draft') === 'true';
  const title = get('title') || '';
  const desc = get('description') || '';
  if (!/^[a-z0-9-]+\.md$/.test(f)) err('檔名只能用小寫英文、數字和 -（會變成網址）');
  if (!title) err('沒有 title');
  else if (title.length < 15 || title.length > 45) warn(`標題 ${title.length} 字，建議 15～45 字`);
  if (!desc) err('沒有 description');
  else if (desc.length < 50 || desc.length > 130) warn(`description ${desc.length} 字，建議 50～130 字`);
  if (titles.has(title)) err('標題和 ' + titles.get(title) + ' 重複');
  titles.set(title, f);
  if (!/^\s*##\s/m.test(body)) warn('內文沒有任何 ## 小標題');
  if (/^#\s/m.test(body)) err('內文不要用 # 一級標題（標題已經是 H1）');
  const text = body.replace(/<[^>]+>|[#*|`\-\[\]()!]/g, '').replace(/\s+/g, '');
  if (!draft && text.length < 800) warn(`內文約 ${text.length} 字，攻略文建議 1500 字以上`);
  for (const [, alt] of body.matchAll(/!\[([^\]]*)\]\(/g)) if (!alt.trim()) err('有圖片沒寫替代文字 ![這裡要寫](…)');
  for (const [tag] of body.matchAll(/<img\b[^>]*>/g)) if (!/alt="[^"]+"/.test(tag)) err('有 <img> 沒寫 alt');
  for (const [tag] of body.matchAll(/<a\b[^>]*href="https?:[^"]*"[^>]*>/g))
    if (/klook|kkday|booking|agoda|trip\.com|skyscanner|tp\.media|travelpayouts/i.test(tag) && !/sponsored/.test(tag)) err('分潤連結要加 rel="sponsored noopener"');
  if (/(\]\(|href=")https?:[^)"]*(klook|kkday|booking\.com|agoda|trip\.com|skyscanner|pxf\.io|shopee)/i.test(body) && get('affiliate') !== 'true') warn('內文有分潤平台連結，affiliate 應設為 true');
  if (out.length) console.log(f + (draft ? '（草稿）' : '') + '\n' + out.join('\n'));
}
console.log(`\nSEO 檢查：${files.length} 篇，${errors} 個錯誤，${warns} 個提醒`);
if (errors) process.exit(1);
