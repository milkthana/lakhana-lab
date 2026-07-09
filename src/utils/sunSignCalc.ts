import type { AscendantSign } from '../types';

export interface ThaiSolarSign {
  sign: string;
  thaiName: string;
}

const THAI_SOLAR_SIGNS = {
  Mesha: 'เมษ',
  Vrishabha: 'พฤษภ',
  Mithuna: 'มิถุน',
  Karka: 'กรกฎ',
  Simha: 'สิงห์',
  Kanya: 'กันย์',
  Tula: 'ตุล',
  Vrischika: 'พิจิก',
  Dhanu: 'ธนู',
  Makara: 'มังกร',
  Kumbha: 'กุมภ์',
  Meena: 'มีน',
} as const;

export function getWesternSunSign(month: number, day: number): AscendantSign {
  const value = month * 100 + day;

  if (value >= 321 && value <= 419) return 'Aries';
  if (value >= 420 && value <= 520) return 'Taurus';
  if (value >= 521 && value <= 620) return 'Gemini';
  if (value >= 621 && value <= 722) return 'Cancer';
  if (value >= 723 && value <= 822) return 'Leo';
  if (value >= 823 && value <= 922) return 'Virgo';
  if (value >= 923 && value <= 1022) return 'Libra';
  if (value >= 1023 && value <= 1121) return 'Scorpio';
  if (value >= 1122 && value <= 1221) return 'Sagittarius';
  if (value >= 1222 || value <= 119) return 'Capricorn';
  if (value >= 120 && value <= 218) return 'Aquarius';
  return 'Pisces';
}

export function getThaiSolarSign(month: number, day: number): ThaiSolarSign {
  const value = month * 100 + day;
  let sign: keyof typeof THAI_SOLAR_SIGNS = 'Meena';

  if (value >= 414 && value <= 514) sign = 'Mesha';
  else if (value >= 515 && value <= 614) sign = 'Vrishabha';
  else if (value >= 615 && value <= 716) sign = 'Mithuna';
  else if (value >= 717 && value <= 816) sign = 'Karka';
  else if (value >= 817 && value <= 916) sign = 'Simha';
  else if (value >= 917 && value <= 1017) sign = 'Kanya';
  else if (value >= 1018 && value <= 1116) sign = 'Tula';
  else if (value >= 1117 && value <= 1215) sign = 'Vrischika';
  else if (value >= 1216 || value <= 114) sign = 'Dhanu';
  else if (value >= 115 && value <= 212) sign = 'Makara';
  else if (value >= 213 && value <= 314) sign = 'Kumbha';

  return { sign, thaiName: THAI_SOLAR_SIGNS[sign] };
}

export function formatThaiSolarSign(sign: ThaiSolarSign): string {
  return `${sign.sign} / ${sign.thaiName}`;
}
