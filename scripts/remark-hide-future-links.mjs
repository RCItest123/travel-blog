// 連到「還沒上線」（日期在未來或草稿）的文章時，先只留文字、不放連結；
// 每天重建時，對方上線後連結就會自動出現。
import fs from 'node:fs';
import path from 'node:path';
import { visit, SKIP } from 'unist-util-visit';

const dir = 'src/content/posts';
let cache;
function unpublished() {
  if (cache) return cache;
  const today = new Date().toISOString().slice(0, 10);
  cache = new Set();
  for (const f of fs.readdirSync(dir)) {
    if (!f.endsWith('.md')) continue;
    const fm = fs.readFileSync(path.join(dir, f), 'utf8').split('---')[1] || '';
    const date = (fm.match(/^date:\s*(\S+)/m) || [])[1] || '';
    const draft = /^draft:\s*true/m.test(fm);
    if (draft || date > today) cache.add(f.replace(/\.md$/, ''));
  }
  return cache;
}

export default function remarkHideFutureLinks() {
  return (tree) => {
    if (process.env.NODE_ENV === 'development') return;
    const hidden = unpublished();
    visit(tree, 'link', (node, index, parent) => {
      const m = /^\/posts\/([^/]+)\/?$/.exec(node.url || '');
      if (!m || !hidden.has(m[1]) || !parent) return;
      parent.children.splice(index, 1, ...node.children);
      return [SKIP, index];
    });
  };
}
