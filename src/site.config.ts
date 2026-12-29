// 網站基本資料：改這裡就會套用到全站
export const SITE = {
  name: '流浪涵的足跡',
  nameEn: "Han's Wanderlust",
  tagline: '只想用自己的眼睛看世界，分享各國最真實有趣的一面',
  author: '涵',
  authorFull: "流浪涵 Han",
  avatar: '/images/site/han-avatar.webp',
  authorIntro: '在工作、辭職、再工作之間來回的自助旅行者。走走停停去過幾十個國家，大多是一個人，最長的一趟走了 405 天。這裡寫真實的路線、花費、簽證，和旅途上遇到的人。',
  facebook: 'https://www.facebook.com/HansWanderlust0212/',
  instagram: 'https://www.instagram.com/han_s_wanderlust/',
  fbFollowers: '5.9 萬',
  googleTag: 'GTM-TJ4S6Q8J', // Google Analytics（GA4）的 Google 代碼
  donate: 'https://han.bobaboba.me', // 斗內：請我喝杯珍奶
  email: 'a22881912@outlook.com',
  lang: 'zh-Hant-TW',
};

// 地區分類：slug 會出現在網址，例如 /country/middle-east/
// 文章的 country 欄位填這裡的 slug
export const COUNTRIES: Record<string, string> = {
  // 依筆畫排序：中(4) 台(5) 東(8) 非(8) 南(9) 郵(11) 歐(15) 環(17)
  'central-asia': '中亞',
  'middle-east': '中東',
  'latin-america': '中南美洲',
  taiwan: '台灣',
  'east-asia': '東亞',
  'southeast-asia': '東南亞',
  africa: '非洲',
  'south-asia': '南亞',
  cruise: '郵輪',
  europe: '歐洲',
  world: '環遊世界',
};

// 地區代表照片（沒有照片的地區顯示文字）
export const REGION_IMAGES: Record<string, { src: string; alt: string }> = {
  'southeast-asia': { src: '/images/posts/phi-phi-viewpoint.webp', alt: '泰國皮皮島觀景台俯瞰葫蘆形海灣' },
  'latin-america': { src: '/images/posts/cusco-horse-riding-han.webp', alt: '涵在秘魯庫斯科騎馬' },
  cruise: { src: '/images/posts/cruise-ship-norway.webp', alt: '停靠在挪威峽灣的郵輪' },
  world: { src: '/images/site/region-world.webp', alt: '涵在埃及金字塔前' },
  europe: { src: '/images/posts/rila-lakes-view.webp', alt: '保加利亞里拉七湖' },
  taiwan: { src: '/images/posts/matsu-village-han.webp', alt: '涵在馬祖的石頭屋聚落' },
  'east-asia': { src: '/images/posts/mongolia-golden-eagle-festival.webp', alt: '蒙古金鷹節上騎馬的老鷹獵人' },
  'middle-east': { src: '/images/site/region-middle-east.webp', alt: '涵站在伊朗粉紅清真寺的彩色玻璃光影裡' },
  'central-asia': { src: '/images/site/region-central-asia.webp', alt: '涵和中亞的老鷹獵人' },
  africa: { src: '/images/site/region-africa.webp', alt: '非洲草原上的象群' },
  'south-asia': { src: '/images/site/region-south-asia.webp', alt: '涵在印度灑紅節滿身彩粉' },
};

// 主題分類：文章的 topics 欄位填這裡的 slug，網址是 /topic/budget/
export const TOPICS: Record<string, { name: string; title: string; intro: string; short?: string; icon?: string }> = {
  budget: { name: '旅費與花費', short: '各國真實花費、機票和住宿', icon: 'M3 7h15a3 3 0 0 1 3 3v7a3 3 0 0 1-3 3H3zM3 7V6a2 2 0 0 1 2-2h11M16.5 13.5h1.5', title: '自助旅行花費總整理：各國實際旅費、機票與預算', intro: '每個國家實際花了多少錢？機票、住宿、交通與簽證費用總整理，全部是長途自助旅行親身記帳的真實數字。' },
  visa: { name: '簽證攻略', short: '怎麼辦、要什麼文件、等多久', icon: 'M6 3h11a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H6zM15 9.5a3 3 0 1 1-6 0a3 3 0 1 1 6 0M9 16h6', title: '各國簽證攻略：怎麼辦、要準備什麼、要等多久', intro: '伊朗、阿富汗、印度、中亞與非洲各國簽證怎麼辦、要準備哪些文件、要等多久，親身辦過的第一手心得。' },
  safety: { name: '旅平險與安全', short: '旅平險、生病受傷、防偷防騙', icon: 'M12 3l8 3v6c0 4.5-3.4 8-8 9c-4.6-1-8-4.5-8-9V6zM9 12l2 2l4-4', title: '旅平險怎麼買？旅遊安全與國外出事處理指南', intro: '旅平險怎麼挑、SOS 救援與急難救助差在哪、在國外生病受傷該怎麼處理，自助旅行十幾年的安全經驗整理。' },
  'long-trip': { name: '長途旅行準備', short: '路線、預算、打包和交通', icon: 'M7 9a5 5 0 0 1 10 0v10a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2zM9.5 7V5.5a2.5 2.5 0 0 1 5 0V7M9 14h6', title: '長途旅行準備：環遊世界的路線、預算與行前規劃', intro: '一年以上的長途旅行要怎麼規劃路線、預算、行李和保險？405 天走過 40 國的真實經驗分享。' },
  hacks: { name: '窮遊小密技', short: '便宜機票、免費貴賓室、省錢工具', icon: 'M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z', title: '旅遊省錢小密技：便宜機票怎麼買、免費貴賓室、出國上網', intro: '便宜機票怎麼買、機場貴賓室怎麼免費進、轉機怎麼拿免費旅館、出國上網和打包怎麼省？全部是我長途旅行實測過的省錢方法。' },
  stories: { name: '旅途故事', short: '路上遇到的人和事', icon: 'M5 4h10a4 4 0 0 1 4 4v12H9a4 4 0 0 1-4-4zM9 9h6M9 13h4', title: '旅途故事：阿富汗、伊朗、非洲的真實見聞', intro: '一個人走過阿富汗、伊朗、非洲與中南美洲，旅途上遇到的人和事，那些攻略不會寫的真實面。' },
};

// 自己做的旅行工具（顯示在側邊欄）
export const TOOLS = [
  { name: '旅平險比較小工具', desc: '各家保費、SOS 救援、不便險一次比較', url: 'https://insurance.xiaodianup.com/' },
  { name: '插旗足跡', desc: '在世界地圖上插旗，做一張你的旅行足跡圖', url: 'https://flagfootprints.netlify.app/' },
  { name: '霸總教你背單字', desc: '看小說背雅思單字', url: 'https://en.bazonglearn.com/' },
];

// 分潤平台（換成申請到的專屬連結與折扣碼後才會顯示「前往」按鈕）
// 分潤連結：url 留空的不會顯示。group: book＝訂票平台、gear＝旅遊小物。泡泡按鈕和側欄都讀這裡
export const AFFILIATES = [
  { group: 'book', name: 'KKday', code: '機票、行程、車票、飯店', icon: 'bed', url: 'https://www.kkday.com/zh-tw?cid=23781' },
  { group: 'book', name: 'Trip.com', code: '買機票、訂飯店、訂車票和行程', icon: 'bed', url: 'https://www.trip.com/t/9dl9T9lobX2' },
  { group: 'book', name: 'Skyscanner', code: '比價找便宜機票', icon: 'plane', url: 'https://skyscanner.pxf.io/m477ND' },
  { group: 'book', name: 'ShopBack', code: '先從 ShopBack 進去再訂房、網購，拿回部分現金', icon: 'coin', url: 'https://app.shopback.com/zkaP6MsSZ8b' },
  { group: 'gear', name: 'KKday 網卡、WiFi 機', code: '各國 SIM 卡、eSIM、WiFi 分享器', icon: 'sim', url: 'https://www.kkday.com/zh-tw/portable-travel-wifi-sim-card?cid=23781' },
  { group: 'gear', name: '超迷你轉接頭', code: '出國充電用', icon: 'plug', url: 'https://s.shopee.tw/7KzOgH9BS8' },
  { group: 'gear', name: '廉航神器頸枕', code: '長途飛行、搭廉航用', icon: 'pillow', url: 'https://s.shopee.tw/1gL1vwOKxO' },
  { group: 'gear', name: '萬用薄紗巾', code: '保暖、包頭、當沙灘巾', icon: 'scarf', url: 'https://s.shopee.tw/BWE990slz' },
  { group: 'gear', name: 'eSIM 網卡', code: '出國上網用，KKday 各國方案', icon: 'sim', url: 'https://www.kkday.com/zh-tw/portable-travel-wifi-sim-card?cid=23781' },
];

// KKday 各國行程頁（分潤）：文章或國家頁的國家對到這裡，就會顯示「去這國玩」的連結
export const KKDAY_DEST: Record<string, string> = {
  日本: 'https://www.kkday.com/zh-tw/destination/jp-japan?cid=23781',
  韓國: 'https://www.kkday.com/zh-tw/destination/kr-south-korea?cid=23781',
  泰國: 'https://www.kkday.com/zh-tw/destination/th-thailand?cid=23781',
  埃及: 'https://www.kkday.com/zh-tw/destination/eg-egypt?cid=23781',
  秘魯: 'https://www.kkday.com/zh-tw/destination/pe-peru?cid=23781',
  越南: 'https://www.kkday.com/zh-tw/destination/vn-vietnam?cid=23781',
  美國: 'https://www.kkday.com/zh-tw/destination/us-united-states?cid=23781',
  澳洲: 'https://www.kkday.com/zh-tw/destination/au-australia?cid=23781',
  澳大利亞: 'https://www.kkday.com/zh-tw/destination/au-australia?cid=23781',
  冰島: 'https://www.kkday.com/zh-tw/destination/is-iceland?cid=23781',
};

// 首頁精選文章：第一篇是大卡，其餘依序。改這裡就能換
export const FEATURED = [
  { slug: '405-days-40-countries-travel-budget', label: '旅費總整理' },
  { slug: 'egypt-33-days-itinerary-budget', label: '路線抄作業' },
  { slug: 'africa-visa-guide-9-countries', label: '簽證攻略' },
  { slug: 'afghanistan-women-story', label: '路上的人' },
  { slug: 'travel-the-world-1800-a-day', label: '窮遊心法' },
];

// 主題頁分組：沒列到的文章會自動放在最後的「其他」
export const TOPIC_GROUPS: Record<string, { name: string; intro: string; slugs: string[] }[]> = {
  hacks: [
    { name: '便宜機票怎麼買', intro: '從找日期、比價到切換語言，買機票前先看這幾篇。', slugs: ['how-to-find-cheap-flights', 'trip-com-switch-language-cheaper-flights', 'when-to-buy-flights-airhint', 'flights-under-10000-from-taiwan', 'lunar-new-year-cheap-flights', 'uzbekistan-flights-and-cost'] },
    { name: '轉機和機場福利', intro: '免費貴賓室、免費過境旅館和免費市區觀光。', slugs: ['free-airport-lounge-guide', 'turkish-airlines-free-transit-hotel', 'free-transit-tour-incheon-taoyuan', 'geneva-layover-day-trip', 'hanoi-transit-to-delhi-vietjet'] },
    { name: '出國上網和保留門號', intro: 'SIM 卡、eSIM、VPN 和台灣門號怎麼處理。', slugs: ['visa-free-global-esim', 'travel-sim-esim-prices', 'almaty-airport-free-sim-card', 'keep-taiwan-phone-number-abroad', 'free-vpn-restricted-countries'] },
    { name: '便宜住宿和郵輪', intro: '訂房怎麼比價，郵輪怎麼買到低價。', slugs: ['how-to-find-cheap-accommodation', 'thailand-low-season-hotels', 'taipei-station-manga-cafe-overnight', 'how-to-book-cheap-cruise', 'cruise-repositioning-port-planning'] },
    { name: '換錢、刷卡和防偷', intro: '少付手續費，也把錢顧好。', slugs: ['credit-card-cash-advance-abroad', 'protect-money-while-traveling', 'backpacker-money-rideshare-apps'] },
    { name: '打包和長途飛行', intro: '背包怎麼帶、飛機上怎麼睡。', slugs: ['10kg-backpack-packing-list', 'backpack-vs-suitcase-travel', 'long-haul-flight-essentials', 'period-while-traveling-menstrual-disc'] },
    { name: '物價便宜的國家', intro: '花一樣的錢可以玩更久的地方。', slugs: ['best-value-countries', 'cheapest-countries-live-a-month', 'travel-the-world-1800-a-day', 'what-1-dollar-buys'] },
  ],
};
