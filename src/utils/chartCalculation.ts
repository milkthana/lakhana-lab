import type { AscendantSign, BirthProfileInput, CalculatedPoint, ChartCalculation } from '../types';
import { formatInterpretedDate, interpretBirthDate } from './dateConversion';

const WESTERN_SIGNS: AscendantSign[] = [
  'Aries',
  'Taurus',
  'Gemini',
  'Cancer',
  'Leo',
  'Virgo',
  'Libra',
  'Scorpio',
  'Sagittarius',
  'Capricorn',
  'Aquarius',
  'Pisces',
];

const THAI_SIGNS = [
  'Mesha',
  'Vrishabha',
  'Mithuna',
  'Karka',
  'Simha',
  'Kanya',
  'Tula',
  'Vrischika',
  'Dhanu',
  'Makara',
  'Kumbha',
  'Meena',
];

const WESTERN_METHOD =
  'Deterministic ascendant calculation from UTC Julian Day, local sidereal time, mean obliquity, and ecliptic-horizon intersection.';
const THAI_METHOD =
  'Deterministic sidereal Lakkana from tropical ascendant minus Lahiri ayanamsha approximation for MVP.';
const HOUSE_SYSTEM = 'Swiss Ephemeris-compatible ascendant cusp logic; full house cusps are not calculated in this MVP.';
const AYANAMSHA = 'Lahiri ayanamsha, deterministic MVP approximation.';

export async function calculateChart(profile: BirthProfileInput): Promise<ChartCalculation> {
  try {
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 700);
    const response = await fetch('/api/calculate-chart', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(profile),
      signal: controller.signal,
    });
    window.clearTimeout(timeout);

    if (response.ok) {
      return response.json() as Promise<ChartCalculation>;
    }
  } catch {
    // The static Vite prototype has no backend route. Fall through to the deterministic local service.
  }

  return calculateChartLocally(profile);
}

export function calculateChartLocally(profile: BirthProfileInput): ChartCalculation {
  const interpreted = interpretBirthDate(profile.dateRaw, profile.calendarType);
  const birthDateLabel = interpreted ? formatInterpretedDate(interpreted) : 'Unavailable';
  const base = buildBaseResult(profile, birthDateLabel);

  if (!interpreted) {
    return { ...base, calculated: false, unavailableReason: 'Ascendant cannot be calculated because birth date is invalid.' };
  }

  if (!profile.birthTimeKnown || !profile.birthTime || !profile.birthPlace.trim()) {
    return {
      ...base,
      calculated: false,
      unavailableReason: 'Ascendant cannot be calculated because birth time or birth place is missing.',
    };
  }

  const timezoneOffset = parseNumber(profile.timezoneOffsetHours);
  const latitude = parseNumber(profile.latitude);
  const longitude = parseNumber(profile.longitude);

  if (timezoneOffset == null || latitude == null || longitude == null) {
    return {
      ...base,
      calculated: false,
      unavailableReason:
        'Ascendant cannot be calculated because timezone, latitude, or longitude is missing or invalid.',
    };
  }

  const timeParts = /^(\d{1,2}):(\d{2})$/.exec(profile.birthTime.trim());
  if (!timeParts) {
    return {
      ...base,
      calculated: false,
      unavailableReason: 'Ascendant cannot be calculated because birth time is not in HH:MM format.',
    };
  }

  const hour = Number(timeParts[1]);
  const minute = Number(timeParts[2]);
  if (hour < 0 || hour > 23 || minute < 0 || minute > 59) {
    return {
      ...base,
      calculated: false,
      unavailableReason: 'Ascendant cannot be calculated because birth time is outside a valid 24-hour range.',
    };
  }

  const utcHour = hour + minute / 60 - timezoneOffset;
  const jd = julianDay(interpreted.ceYear, interpreted.month, interpreted.day, utcHour);
  const tropicalLongitude = calculateTropicalAscendant(jd, latitude, longitude);
  const ayanamsha = lahiriAyanamsha(jd);
  const siderealLongitude = normalizeDegrees(tropicalLongitude - ayanamsha);

  return {
    ...base,
    calculated: true,
    westernAscendant: buildPoint({
      label: 'Western Ascendant (Tropical)',
      longitude: tropicalLongitude,
      signs: WESTERN_SIGNS,
      zodiacSystem: 'Tropical',
      method: WESTERN_METHOD,
      metadata: {
        houseSystem: HOUSE_SYSTEM,
        longitude: `${tropicalLongitude.toFixed(4)} deg tropical`,
      },
    }),
    thaiLakkana: buildPoint({
      label: 'Thai-style Lakkana (Sidereal, Lahiri ayanamsha)',
      longitude: siderealLongitude,
      signs: THAI_SIGNS,
      zodiacSystem: 'Sidereal / Nirayana',
      method: THAI_METHOD,
      metadata: {
        ayanamsha: `${ayanamsha.toFixed(4)} deg Lahiri`,
        tropicalReference: `${tropicalLongitude.toFixed(4)} deg tropical`,
        siderealLongitude: `${siderealLongitude.toFixed(4)} deg sidereal`,
      },
    }),
  };
}

function buildBaseResult(profile: BirthProfileInput, interpretedBirthDate: string): ChartCalculation {
  return {
    calculated: false,
    interpretedBirthDate,
    localBirthTime: profile.birthTimeKnown && profile.birthTime ? profile.birthTime : 'Unavailable',
    timezone: profile.timezone || 'Unavailable',
    latitude: profile.latitude || 'Unavailable',
    longitude: profile.longitude || 'Unavailable',
    methodMetadata: {
      westernMethod: WESTERN_METHOD,
      thaiMethod: THAI_METHOD,
      houseSystem: HOUSE_SYSTEM,
      ayanamsha: AYANAMSHA,
      calculationSource: 'Frontend deterministic service. POST /api/calculate-chart is supported by interface and falls back locally in this static MVP.',
    },
  };
}

function buildPoint({
  label,
  longitude,
  signs,
  zodiacSystem,
  method,
  metadata,
}: {
  label: string;
  longitude: number;
  signs: string[];
  zodiacSystem: string;
  method: string;
  metadata: Record<string, string>;
}): CalculatedPoint {
  const signIndex = Math.floor(normalizeDegrees(longitude) / 30);
  const degree = normalizeDegrees(longitude) % 30;
  return {
    label,
    sign: signs[signIndex],
    degree,
    formattedDegree: `${degree.toFixed(2)} deg ${signs[signIndex]}`,
    zodiacSystem,
    method,
    metadata,
  };
}

function parseNumber(value: string): number | null {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
}

function julianDay(year: number, month: number, day: number, utcHour: number): number {
  let y = year;
  let m = month;
  if (m <= 2) {
    y -= 1;
    m += 12;
  }
  const a = Math.floor(y / 100);
  const b = 2 - a + Math.floor(a / 4);
  return Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + day + b - 1524.5 + utcHour / 24;
}

function calculateTropicalAscendant(jd: number, latitude: number, longitude: number): number {
  const theta = toRadians(normalizeDegrees(greenwichMeanSiderealTime(jd) + longitude));
  const phi = toRadians(latitude);
  const epsilon = toRadians(meanObliquity(jd));

  const a = Math.cos(phi) * Math.cos(theta);
  const b = Math.cos(phi) * Math.sin(theta) * Math.cos(epsilon) + Math.sin(phi) * Math.sin(epsilon);
  const lambda1 = normalizeDegrees(toDegrees(Math.atan2(-a, b)));
  const lambda2 = normalizeDegrees(lambda1 + 180);

  return eastComponent(lambda1, theta, epsilon) > eastComponent(lambda2, theta, epsilon) ? lambda1 : lambda2;
}

function eastComponent(longitude: number, theta: number, epsilon: number): number {
  const lambda = toRadians(longitude);
  return Math.cos(lambda) * -Math.sin(theta) + Math.sin(lambda) * Math.cos(epsilon) * Math.cos(theta);
}

function greenwichMeanSiderealTime(jd: number): number {
  const t = (jd - 2451545.0) / 36525;
  return normalizeDegrees(
    280.46061837 + 360.98564736629 * (jd - 2451545.0) + 0.000387933 * t * t - (t * t * t) / 38710000,
  );
}

function meanObliquity(jd: number): number {
  const t = (jd - 2451545.0) / 36525;
  return 23.439291111 - 0.013004167 * t - 0.0000001639 * t * t + 0.0000005036 * t * t * t;
}

function lahiriAyanamsha(jd: number): number {
  const yearsSinceJ2000 = (jd - 2451545.0) / 365.2425;
  return 23.8531 + (50.290966 / 3600) * yearsSinceJ2000;
}

function normalizeDegrees(value: number): number {
  return ((value % 360) + 360) % 360;
}

function toRadians(degrees: number): number {
  return (degrees * Math.PI) / 180;
}

function toDegrees(radians: number): number {
  return (radians * 180) / Math.PI;
}
