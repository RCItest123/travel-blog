import type { APIRoute } from 'astro';
import { TOPICS, COUNTRIES } from '../site.config';
import { livePosts, postUrl, u, fmt } from '../lib';
// 站內搜尋用的索引，只有打開搜尋頁時才會下載
const plain = (s: string) => s.replace(/<[^>]+>/g, ' ').replace(/!?\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/&\w+;/g, '').replace(/[#*|>`_]|-{3,}/g, ' ').replace(/\s+/g, ' ').trim();
export const GET: APIRoute = async () => {
  const posts = await livePosts();
  return new Response(JSON.stringify(posts.map((p) => {
    const d = p.data;
    return {
      u: postUrl(p), t: d.title, d: d.description, i: d.cover ? u(d.cover.replace(/\.webp$/, '-800.webp')) : '', n: fmt(d.updated ?? d.date),
      p: [d.countryName, d.countryEn, d.city, d.cityEn, COUNTRIES[d.country]].filter(Boolean).join('、'),
      g: [...d.tags, ...d.topics.map((t) => TOPICS[t]?.name ?? '')].filter(Boolean),
      b: plain(p.body ?? '') + ' ' + d.faq.map((f) => f.q + ' ' + f.a).join(' '),
    };
  })), { headers: { 'content-type': 'application/json; charset=utf-8' } });
};
