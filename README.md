# 流浪涵的足跡 Han's Wanderlust：個人旅遊部落格

用 Astro 做的靜態網站，放在 GitHub Pages，免費。推送到 `main` 分支後，網站會自動重新建置並上線。

## 怎麼新增文章

在 `src/content/posts/` 新增一個 `.md` 檔，檔名就是網址（只能用小寫英文、數字和 `-`，例如 `iran-1-week-budget.md`）。格式照 `sample-iran.md`。

- `draft: true`：不上線，只在本機看得到
- 圖片放在 `public/images/文章檔名/`，用 WebP 格式，每張都要寫替代文字

## 網站設定

- 網站名稱、作者介紹、粉專網址、聯絡信箱、地區與主題分類、自己的工具、分潤平台：`src/site.config.ts`
- 每篇文章要填 `country`（地區 slug）、`countryName`（實際國家）和 `topics`（主題 slug）
- 網址：https://hanswanderlust.xiaodianup.com（`public/CNAME`，DNS 在 Cloudflare，CNAME 指向 `rcitest123.github.io`，DNS only）

## 粉專文章搬運規則

1. 只搬版主自己的粉專貼文和自己拍的照片。
2. 粉專短文要擴寫成完整文章：加 `##` 小標題、行程、交通、花費、常見問題。保留版主的第一人稱語氣與真實經歷，不捏造沒去過的內容。
3. 原貼文網址寫在 `source` 欄位。
4. 價格一律寫查價當日的含稅總價，附查價日期與來源，不寫估價。
5. 分潤連結加 `rel="sponsored noopener"`，文章設 `affiliate: true`。
6. 新文章先推到 `drafts` 分支，版主確認後才合併到 `main` 上線。

## SEO 規則（`npm run seo` 會自動檢查）

- 標題 15～45 字，主要關鍵字放前面，例如「伊朗自由行 簽證 花費」
- description 50～130 字，寫清楚這篇能幫讀者解決什麼
- 內文不用 `#` 一級標題，從 `##` 開始
- 攻略文建議 1500 字以上，開頭放 `summary` 懶人包，結尾放 `faq`
- 每張圖片都要有替代文字
- 新文章至少連到 2 篇同國家的舊文章，也回頭在舊文章加上新文章的連結
- 網站會自動產生：canonical、Open Graph、文章與麵包屑與常見問題的結構化資料、sitemap、robots.txt

## 本機開發

```
npm install
npm run dev
```
