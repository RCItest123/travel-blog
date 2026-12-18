import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { SITE } from '../site.config';
import { livePosts, u } from '../lib';

export async function GET(context: APIContext) {
  const posts = await livePosts();
  return rss({
    title: `${SITE.name} ${SITE.nameEn}`,
    description: SITE.tagline,
    site: new URL(u('/'), context.site).href,
    items: posts.map((p) => ({
      title: p.data.title,
      description: p.data.description,
      pubDate: p.data.date,
      link: u(`/posts/${p.id}/`),
    })),
    customData: '<language>zh-TW</language>',
  });
}
