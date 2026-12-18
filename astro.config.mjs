import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import fs from 'node:fs';
import path from 'node:path';

// SITE：網站正式網址；BASE：還沒接自訂網域時的子路徑。部署流程會自動帶入
const SITE = process.env.SITE || 'https://hanswanderlust.xiaodianup.com';
const BASE = process.env.BASE || '/';

// 讀文章資料，給 sitemap 用：跳過草稿、空的分類頁，並附上每頁最後更新日期
const dir = 'src/content/posts';
const posts = fs.readdirSync(dir).filter((f) => f.endsWith('.md')).map((f) => {
  const fm = (fs.readFileSync(path.join(dir, f), 'utf8').match(/^---\n([\s\S]*?)\n---/) || [])[1] || '';
  const get = (k) => (fm.match(new RegExp('^' + k + ':\\s*(.+)$', 'm')) || [])[1]?.trim();
  const list = (k) => (get(k) || '').replace(/[\[\]]/g, '').split(',').map((s) => s.trim()).filter(Boolean);
  return { slug: f.replace(/\.md$/, ''), draft: get('draft') === 'true', date: get('updated') || get('date'), country: get('country'), topics: list('topics') };
}).filter((p) => !p.draft);
const latest = (arr) => arr.map((p) => p.date).sort().at(-1);
const lastmodFor = (url) => {
  const p = new URL(url).pathname.replace(BASE === '/' ? '' : BASE, '');
  let m;
  if ((m = p.match(/^\/posts\/([^/]+)\/$/))) return posts.find((x) => x.slug === m[1])?.date;
  if ((m = p.match(/^\/country\/([^/]+)\/$/))) return latest(posts.filter((x) => x.country === m[1]));
  if ((m = p.match(/^\/topic\/([^/]+)\/$/))) return latest(posts.filter((x) => x.topics.includes(m[1])));
  if (p === '/') return latest(posts);
};

export default defineConfig({
  site: SITE,
  base: BASE,
  trailingSlash: 'always',
  integrations: [sitemap({
    filter: (url) => {
      const p = new URL(url).pathname;
      let m;
      if ((m = p.match(/\/country\/([^/]+)\/$/))) return posts.some((x) => x.country === m[1]);
      if ((m = p.match(/\/topic\/([^/]+)\/$/))) return posts.some((x) => x.topics.includes(m[1]));
      if ((m = p.match(/\/posts\/([^/]+)\/$/))) return posts.some((x) => x.slug === m[1]);
      return true;
    },
    serialize: (item) => {
      const d = lastmodFor(item.url);
      if (d) item.lastmod = new Date(d).toISOString();
      return item;
    },
  })],
});
