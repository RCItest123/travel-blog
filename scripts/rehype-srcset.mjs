// 文章內的圖片自動加上 800px 版本（手機只下載小圖）
import fs from 'node:fs';
import { visit } from 'unist-util-visit';
export default function rehypeSrcset() {
  return (tree) => {
    visit(tree, 'element', (node) => {
      if (node.tagName !== 'img') return;
      const src = node.properties?.src;
      if (typeof src !== 'string' || !/^\/images\/posts\/.+\.webp$/.test(src) || src.endsWith('-800.webp')) return;
      const small = src.replace(/\.webp$/, '-800.webp');
      if (!fs.existsSync('public' + small)) return;
      const w = Number(node.properties.width) || 1600;
      if (w <= 800) return;
      node.properties.srcset = `${small} 800w, ${src} ${w}w`;
      node.properties.sizes = '(max-width: 820px) 100vw, 760px';
      node.properties.decoding = 'async';
    });
  };
}
