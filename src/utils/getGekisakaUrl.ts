/**
 * ゲキサカの検索URLを生成するユーティリティ
 * Google検索で「ゲキサカ {国名}代表」を検索するURLを生成
 */

interface CountrySearchInfo {
  countryId: string;
  countryName: string;
  searchQuery: string;
}

const countrySearchMap: Record<string, CountrySearchInfo> = {
  JPN: {
    countryId: "JPN",
    countryName: "日本",
    searchQuery: "ゲキサカ 日本代表 メンバーリスト"
  },
  NED: {
    countryId: "NED",
    countryName: "オランダ",
    searchQuery: "ゲキサカ オランダ代表 メンバーリスト"
  },
  TUN: {
    countryId: "TUN",
    countryName: "チュニジア",
    searchQuery: "ゲキサカ チュニジア代表 メンバーリスト"
  },
  BRA: {
    countryId: "BRA",
    countryName: "ブラジル",
    searchQuery: "ゲキサカ ブラジル代表 メンバーリスト"
  },
  ARG: {
    countryId: "ARG",
    countryName: "アルゼンチン",
    searchQuery: "ゲキサカ アルゼンチン代表 メンバーリスト"
  },
  FRA: {
    countryId: "FRA",
    countryName: "フランス",
    searchQuery: "ゲキサカ フランス代表 メンバーリスト"
  },
  ESP: {
    countryId: "ESP",
    countryName: "スペイン",
    searchQuery: "ゲキサカ スペイン代表 メンバーリスト"
  },
  GER: {
    countryId: "GER",
    countryName: "ドイツ",
    searchQuery: "ゲキサカ ドイツ代表 メンバーリスト"
  },
  ENG: {
    countryId: "ENG",
    countryName: "イングランド",
    searchQuery: "ゲキサカ イングランド代表 メンバーリスト"
  },
  USA: {
    countryId: "USA",
    countryName: "アメリカ",
    searchQuery: "ゲキサカ アメリカ代表 メンバーリスト"
  },
  MEX: {
    countryId: "MEX",
    countryName: "メキシコ",
    searchQuery: "ゲキサカ メキシコ代表 メンバーリスト"
  },
  KOR: {
    countryId: "KOR",
    countryName: "韓国",
    searchQuery: "ゲキサカ 韓国代表 メンバーリスト"
  },
};

/**
 * Google検索URLを生成
 * @param query 検索クエリ
 * @param site サイト指定（オプション）
 * @returns Google検索URL
 */
export const generateGoogleSearchUrl = (query: string, site?: string): string => {
  const encodedQuery = encodeURIComponent(query);
  const siteParam = site ? `+site:${site}` : "";
  return `https://www.google.com/search?q=${encodedQuery}${siteParam}`;
};

/**
 * ゲキサカの検索URLを生成
 * @param countryId 国ID
 * @returns ゲキサカ検索URL
 */
export const getGekisakaSearchUrl = (countryId: string): string | null => {
  const countryInfo = countrySearchMap[countryId];
  if (!countryInfo) {
    return null;
  }
  
  // ゲキサカのサイトを指定して検索
  return generateGoogleSearchUrl(countryInfo.searchQuery, "gekisaka.jp");
};

/**
 * ゲキサカの直接検索URL（サイト指定なし）
 * @param countryId 国ID
 * @returns Google検索URL
 */
export const getGekisakaDirectSearchUrl = (countryId: string): string | null => {
  const countryInfo = countrySearchMap[countryId];
  if (!countryInfo) {
    return null;
  }
  
  return generateGoogleSearchUrl(countryInfo.searchQuery);
};

/**
 * すべての国の検索URLを取得
 * @returns 国IDと検索URLのマップ
 */
export const getAllGekisakaSearchUrls = (): Record<string, string> => {
  const urls: Record<string, string> = {};
  
  Object.keys(countrySearchMap).forEach(countryId => {
    const url = getGekisakaSearchUrl(countryId);
    if (url) {
      urls[countryId] = url;
    }
  });
  
  return urls;
};

/**
 * 国情報を取得
 * @param countryId 国ID
 * @returns 国情報
 */
export const getCountrySearchInfo = (countryId: string): CountrySearchInfo | null => {
  return countrySearchMap[countryId] || null;
};

