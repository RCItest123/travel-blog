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
  const all = await getCollection('posts', (p) => import.meta.env.DEV || !p.data.draft);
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
