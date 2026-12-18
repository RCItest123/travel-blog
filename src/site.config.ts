// 網站基本資料：改這裡就會套用到全站
export const SITE = {
  name: '旅點 Travel Notes',
  tagline: '把每一趟旅行寫成完整的行程、花費和交通心得',
  author: '版主',
  authorIntro: '一個愛到處跑的人，用第一人稱寫真實走過的行程、踩過的雷和花了多少錢。',
  facebook: 'https://www.facebook.com/',
  email: 'hello@example.com',
  lang: 'zh-Hant-TW',
};

// 國家分類：slug 會出現在網址，例如 /country/japan/
export const COUNTRIES: Record<string, string> = {
  japan: '日本',
  korea: '韓國',
  thailand: '泰國',
  vietnam: '越南',
  europe: '歐洲',
  taiwan: '台灣',
};

// 分潤平台（換成你申請到的專屬連結與折扣碼）
export const AFFILIATES = [
  { name: 'Klook', code: '待申請', url: '' },
  { name: 'KKday', code: '待申請', url: '' },
  { name: 'Booking.com', code: '專屬連結', url: '' },
];
