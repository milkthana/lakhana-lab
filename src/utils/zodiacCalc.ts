import { ZODIAC_ORDER, type ZodiacSign } from '../data/zodiacData';

export function getChineseZodiac(ceYear: number): ZodiacSign {
  const index = ((ceYear - 4) % 12 + 12) % 12;
  return ZODIAC_ORDER[index];
}
