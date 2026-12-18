import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// SITE：網站正式網址（接上子網域後改成例如 https://blog.xiaodianup.com）
// BASE：還沒接子網域時，GitHub Pages 網址會是 https://帳號.github.io/travel-blog，BASE 要設成 /travel-blog
// 部署流程會自動帶入這兩個值，本機開發不用管
export default defineConfig({
  site: process.env.SITE || 'https://example.com',
  base: process.env.BASE || '/',
  trailingSlash: 'always',
  integrations: [sitemap()],
});
