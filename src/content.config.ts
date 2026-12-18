import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// 每篇文章 = src/content/posts/ 底下一個 .md 檔
const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),                       // 文章標題（建議 25～40 字，關鍵字放前面）
    description: z.string(),                 // 搜尋結果摘要（建議 70～120 字）
    date: z.coerce.date(),                   // 發布日期
    updated: z.coerce.date().optional(),     // 最後更新日期
    country: z.string(),                     // 地區，對應 site.config.ts 的 COUNTRIES
    countryName: z.string().optional(),      // 實際國家，例如 伊朗、玻利維亞
    countryEn: z.string().optional(),        // 國家英文名，例如 Iran（SEO：中英地名都對得到）
    cityEn: z.string().optional(),           // 城市英文名，例如 Isfahan
    topics: z.array(z.string()).default([]), // 主題，對應 site.config.ts 的 TOPICS
    city: z.string().optional(),
    tags: z.array(z.string()).default([]),
    cover: z.string().optional(),            // 封面圖路徑，例如 /images/osaka/cover.webp
    coverAlt: z.string().optional(),
    coverPosition: z.string().optional(),    // 封面裁切位置，例如 'center top'
    summary: z.array(z.string()).default([]),// 文章開頭的「30 秒懶人包」
    faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
    affiliate: z.boolean().default(false),   // 文章有分潤連結時設 true，會顯示揭露說明
    source: z.string().optional(),           // 原粉專貼文網址（內部紀錄用）
    draft: z.boolean().default(false),       // true = 不上線
  }),
});

export const collections = { posts };
