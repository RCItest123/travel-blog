import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'posts'>;

// 加上 base 路徑（還沒接子網域時網站在 /travel-blog/ 底下）
export const u = (p: string) => {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return base + (p.startsWith('/') ? p : '/' + p);
};

export const postUrl = (p: Post) => u(`/posts/${p.id}/`);

export const fmt = (d: Date) =>
  `${d.getFullYear()}/${String(d.getMonth() + 1).padStart(2, '0')}/${String(d.getDate()).padStart(2, '0')}`;

// 上線的文章（草稿只在本機開發時顯示）
export async function livePosts() {
  // 草稿不上線；日期在未來的文章（排程）等到那天才出現，每天早上 08:15（台灣時間）自動重建
  const now = Date.now();
  const all = await getCollection('posts', (p) => import.meta.env.DEV || (!p.data.draft && +p.data.date <= now));
  return all.sort((a, b) => +(b.data.updated ?? b.data.date) - +(a.data.updated ?? a.data.date));
}

// 相關文章：同國家優先，再來同標籤
export function related(post: Post, all: Post[], n = 5) {
  const score = (p: Post) =>
    (p.data.countryName && p.data.countryName === post.data.countryName ? 4 : 0) +
    (p.data.country === post.data.country ? 2 : 0) +
    p.data.topics.filter((t) => post.data.topics.includes(t)).length * 2 +
    p.data.tags.filter((t) => post.data.tags.includes(t)).length;
  return all
    .filter((p) => p.id !== post.id)
    .map((p) => [score(p), p] as const)
    .sort((a, b) => b[0] - a[0])
    .slice(0, n)
    .map(([, p]) => p);
}

// 文章裡的國家（多國文章用「、」分開）。泛稱不當成國家
const NOT_COUNTRY = new Set(['環遊世界', '郵輪', '非洲', '中東', '中亞', '申根區', '非洲郵輪', '北歐郵輪', '巴爾幹半島']);
export const slugify = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export function postCountries(p: Post) {
  const names = (p.data.countryName ?? '').split('、').map((s) => s.trim()).filter(Boolean);
  const ens = (p.data.countryEn ?? '').split(/\s+and\s+|,\s*/).map((s) => s.trim());
  return names
    .map((name, i) => ({ name, en: ens[i] ?? ens[0] ?? name, region: p.data.country }))
    .filter((c) => !NOT_COUNTRY.has(c.name))
    .map((c) => ({ ...c, slug: slugify(c.en) || slugify(c.name) }));
}
// 每個地區底下的國家與篇數
export function countryIndex(all: Post[]) {
  const map = new Map<string, { name: string; en: string; slug: string; region: string; posts: Post[] }>();
  for (const p of all) for (const c of postCountries(p)) {
    const e = map.get(c.slug) ?? { ...c, posts: [] };
    e.posts.push(p); map.set(c.slug, e);
  }
  return [...map.values()].sort((a, b) => b.posts.length - a.posts.length);
}
