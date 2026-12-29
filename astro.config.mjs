import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import fs from 'node:fs';
import path from 'node:path';
import rehypeSrcset from './scripts/rehype-srcset.mjs';
import remarkHideFutureLinks from './scripts/remark-hide-future-links.mjs';

// SITE：網站正式網址；BASE：還沒接自訂網域時的子路徑。部署流程會自動帶入
const SITE = process.env.SITE || 'https://hanswanderlust.xiaodianup.com';
const BASE = process.env.BASE || '/';

// 讀文章資料，給 sitemap 用：跳過草稿、空的分類頁，並附上每頁最後更新日期
const dir = 'src/content/posts';
const posts = fs.readdirSync(dir).filter((f) => f.endsWith('.md')).map((f) => {
  const fm = (fs.readFileSync(path.join(dir, f), 'utf8').match(/^---\n([\s\S]*?)\n---/) || [])[1] || '';
  const get = (k) => (fm.match(new RegExp('^' + k + ':\\s*(.+)$', 'm')) || [])[1]?.trim();
  const list = (k) => (get(k) || '').replace(/[\[\]]/g, '').split(',').map((s) => s.trim()).filter(Boolean);
  return { slug: f.replace(/\.md$/, ''), draft: get('draft') === 'true', pub: get('date'), date: get('updated') || get('date'), country: get('country'), topics: list('topics'), places: (get('countryEn') || '').split(/\s+and\s+|,\s*/).map(slugify).filter(Boolean), names: (get('countryName') || '').split('、') };
}).filter((p) => !p.draft && p.pub <= new Date().toISOString().slice(0, 10));
// 跟 src/lib.ts 的 slugify 一樣，算國家頁網址
function slugify(s) { return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
const placePosts = (slug) => posts.filter((x) => x.places.includes(slug));
const latest = (arr) => arr.map((p) => p.date).sort().at(-1);
const lastmodFor = (url) => {
  const p = new URL(url).pathname.replace(BASE === '/' ? '' : BASE, '');
  let m;
  if ((m = p.match(/^\/posts\/([^/]+)\/$/))) return posts.find((x) => x.slug === m[1])?.date;
  if ((m = p.match(/^\/country\/([^/]+)\/$/))) return latest(posts.filter((x) => x.country === m[1]));
  if ((m = p.match(/^\/topic\/([^/]+)\/$/))) return latest(posts.filter((x) => x.topics.includes(m[1])));
  if ((m = p.match(/^\/place\/([^/]+)\/$/))) return latest(placePosts(m[1]));
  if (p === '/') return latest(posts);
};

export default defineConfig({
  site: SITE,
  base: BASE,
  trailingSlash: 'always',
  markdown: { remarkPlugins: [remarkHideFutureLinks], rehypePlugins: [rehypeSrcset] },
  integrations: [sitemap({
    filter: (url) => {
      const p = new URL(url).pathname;
      let m;
      if ((m = p.match(/\/country\/([^/]+)\/$/))) return posts.some((x) => x.country === m[1]);
      if ((m = p.match(/\/topic\/([^/]+)\/$/))) return posts.some((x) => x.topics.includes(m[1]));
      if ((m = p.match(/\/posts\/([^/]+)\/$/))) return posts.some((x) => x.slug === m[1]);
      // 只有 1 篇的國家頁設了 noindex，不放進 sitemap
      if ((m = p.match(/\/place\/([^/]+)\/$/))) return placePosts(m[1]).length >= 2;
      if (p.endsWith('/search/')) return false;
      return true;
    },
    serialize: (item) => {
      const d = lastmodFor(item.url);
      if (d) item.lastmod = new Date(d).toISOString();
      return item;
    },
  })],
});
