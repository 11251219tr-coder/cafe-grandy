/**
 * 検索エンジン向けの構造化データ（schema.org の Restaurant）。
 * 内容は src/config/site.ts の店舗情報から作るので、画面の表示と常に一致します。
 *
 * 公開URLが決まったら、url・image（お店の写真の絶対URL）・menu などを追加できます。
 */
import { shop, site, social } from '@/config/site';

const DAYS: Record<string, string> = {
  月: 'Monday',
  火: 'Tuesday',
  水: 'Wednesday',
  木: 'Thursday',
  金: 'Friday',
  土: 'Saturday',
  日: 'Sunday',
};

/** '11:00〜14:00' → ['11:00', '14:00'] */
function parseHours(hours: string): [string, string] {
  const [opens, closes] = hours.split(/[〜~-]/).map((s) => s.trim());
  return [opens, closes];
}

/** '愛知県一宮市三条字郷西25-1' → 都道府県・市区町村・それ以降 */
function parseAddress(address: string) {
  const m = address.match(/^(.+?[都道府県])(.+?[市区町村])(.+)$/);
  return m
    ? { addressRegion: m[1], addressLocality: m[2], streetAddress: m[3] }
    : { streetAddress: address };
}

export function restaurantJsonLd() {
  // 定休日（例: '火曜日・水曜日'）以外の曜日を営業日とする
  const closed = Object.keys(DAYS).filter((d) => shop.closed.includes(`${d}曜`));
  const openDays = Object.entries(DAYS)
    .filter(([d]) => !closed.includes(d))
    .map(([, en]) => en);

  const openingHoursSpecification = [shop.hours.lunch, shop.hours.dinner].map((h) => {
    const [opens, closes] = parseHours(h);
    return { '@type': 'OpeningHoursSpecification', dayOfWeek: openDays, opens, closes };
  });

  const sameAs = social.map((s) => s.href).filter(Boolean);

  return {
    '@context': 'https://schema.org',
    '@type': 'Restaurant',
    name: site.name,
    alternateName: site.nameJa,
    description: site.description,
    telephone: shop.tel,
    address: {
      '@type': 'PostalAddress',
      postalCode: shop.postalCode.replace('〒', ''),
      ...parseAddress(shop.address),
      addressCountry: 'JP',
    },
    openingHoursSpecification,
    hasMap: shop.mapUrl || undefined,
    sameAs: sameAs.length > 0 ? sameAs : undefined,
  };
}
