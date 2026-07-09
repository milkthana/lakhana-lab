export interface BirthPlaceSearchResult {
  id: string;
  label: string;
}

export interface BirthPlaceDetails extends BirthPlaceSearchResult {
  thaiLabel: string;
  aliases: string[];
  timezone: string;
  latitude: number;
  longitude: number;
  defaultUtcOffsetHours?: number;
  offsetRule: 'fixed' | 'date-aware';
}

const PRESET_PLACES: BirthPlaceDetails[] = [
  {
    id: 'bangkok-th',
    label: 'Bangkok, Thailand',
    thaiLabel: 'กรุงเทพฯ, ประเทศไทย',
    aliases: ['bangkok', 'krung thep', 'กรุงเทพ', 'กรุงเทพฯ', 'กทม', 'ประเทศไทย'],
    timezone: 'Asia/Bangkok',
    latitude: 13.7563,
    longitude: 100.5018,
    defaultUtcOffsetHours: 7,
    offsetRule: 'fixed',
  },
  {
    id: 'chiang-mai-th',
    label: 'Chiang Mai, Thailand',
    thaiLabel: 'เชียงใหม่, ประเทศไทย',
    aliases: ['chiang mai', 'เชียงใหม่', 'เชียงใหม่ ประเทศไทย'],
    timezone: 'Asia/Bangkok',
    latitude: 18.7883,
    longitude: 98.9853,
    defaultUtcOffsetHours: 7,
    offsetRule: 'fixed',
  },
  {
    id: 'phuket-th',
    label: 'Phuket, Thailand',
    thaiLabel: 'ภูเก็ต, ประเทศไทย',
    aliases: ['phuket', 'ภูเก็ต', 'ภูเก็ต ประเทศไทย'],
    timezone: 'Asia/Bangkok',
    latitude: 7.8804,
    longitude: 98.3923,
    defaultUtcOffsetHours: 7,
    offsetRule: 'fixed',
  },
  {
    id: 'tokyo-jp',
    label: 'Tokyo, Japan',
    thaiLabel: 'โตเกียว, ญี่ปุ่น',
    aliases: ['tokyo', 'โตเกียว', 'ญี่ปุ่น', 'japan'],
    timezone: 'Asia/Tokyo',
    latitude: 35.6762,
    longitude: 139.6503,
    defaultUtcOffsetHours: 9,
    offsetRule: 'fixed',
  },
  {
    id: 'london-uk',
    label: 'London, UK',
    thaiLabel: 'ลอนดอน, สหราชอาณาจักร',
    aliases: ['london', 'uk', 'united kingdom', 'ลอนดอน', 'อังกฤษ', 'สหราชอาณาจักร'],
    timezone: 'Europe/London',
    latitude: 51.5072,
    longitude: -0.1276,
    offsetRule: 'date-aware',
  },
  {
    id: 'new-york-us',
    label: 'New York, USA',
    thaiLabel: 'นิวยอร์ก, สหรัฐอเมริกา',
    aliases: ['new york', 'nyc', 'usa', 'นิวยอร์ก', 'นิวหยอร์ก', 'สหรัฐ', 'อเมริกา'],
    timezone: 'America/New_York',
    latitude: 40.7128,
    longitude: -74.006,
    offsetRule: 'date-aware',
  },
  {
    id: 'los-angeles-us',
    label: 'Los Angeles, USA',
    thaiLabel: 'ลอสแอนเจลิส, สหรัฐอเมริกา',
    aliases: ['los angeles', 'la', 'usa', 'ลอสแอนเจลิส', 'แอลเอ', 'สหรัฐ', 'อเมริกา'],
    timezone: 'America/Los_Angeles',
    latitude: 34.0522,
    longitude: -118.2437,
    offsetRule: 'date-aware',
  },
  {
    id: 'sydney-au',
    label: 'Sydney, Australia',
    thaiLabel: 'ซิดนีย์, ออสเตรเลีย',
    aliases: ['sydney', 'australia', 'ซิดนีย์', 'ออสเตรเลีย'],
    timezone: 'Australia/Sydney',
    latitude: -33.8688,
    longitude: 151.2093,
    offsetRule: 'date-aware',
  },
];

export const locationService = {
  searchBirthPlace(query: string, language: 'en' | 'th' = 'en'): BirthPlaceSearchResult[] {
    const normalized = normalizeSearchText(query);
    if (!normalized) return PRESET_PLACES.map((place) => toSearchResult(place, language));

    return PRESET_PLACES.filter((place) => matchesPlace(place, normalized)).map((place) =>
      toSearchResult(place, language),
    );
  },

  getLocationDetails(placeId: string): BirthPlaceDetails | null {
    return PRESET_PLACES.find((place) => place.id === placeId) ?? null;
  },

  findByExactLabel(label: string): BirthPlaceDetails | null {
    const normalized = normalizeSearchText(label);
    return (
      PRESET_PLACES.find((place) =>
        [place.label, place.thaiLabel, ...place.aliases].some((candidate) => normalizeSearchText(candidate) === normalized),
      ) ?? null
    );
  },
};

function toSearchResult(place: BirthPlaceDetails, language: 'en' | 'th'): BirthPlaceSearchResult {
  return { id: place.id, label: language === 'th' ? place.thaiLabel : place.label };
}

function matchesPlace(place: BirthPlaceDetails, normalizedQuery: string) {
  return [place.label, place.thaiLabel, ...place.aliases].some((candidate) =>
    normalizeSearchText(candidate).includes(normalizedQuery),
  );
}

function normalizeSearchText(value: string) {
  return value.trim().toLowerCase().replace(/\s+/g, ' ');
}
