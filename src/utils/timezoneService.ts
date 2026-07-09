import type { CalendarType } from '../types';
import { interpretBirthDate } from './dateConversion';

export interface TimezoneOffsetResult {
  offsetHours: number;
  label: string;
}

export const timezoneService = {
  getOffsetForDateTime(
    timezone: string,
    dateRaw: string,
    calendarType: CalendarType,
    birthTime: string,
  ): TimezoneOffsetResult | null {
    const interpreted = interpretBirthDate(dateRaw, calendarType);
    const timeMatch = /^(\d{1,2}):(\d{2})$/.exec(birthTime.trim());
    if (!interpreted || !timeMatch || !timezone.trim()) return null;

    const hour = Number(timeMatch[1]);
    const minute = Number(timeMatch[2]);
    if (hour < 0 || hour > 23 || minute < 0 || minute > 59) return null;

    const localAsUtc = Date.UTC(interpreted.ceYear, interpreted.month - 1, interpreted.day, hour, minute);
    const firstOffset = getOffsetAtInstant(timezone, new Date(localAsUtc));
    if (firstOffset == null) return null;

    const likelyUtcInstant = new Date(localAsUtc - firstOffset * 60 * 60 * 1000);
    const secondOffset = getOffsetAtInstant(timezone, likelyUtcInstant);
    if (secondOffset == null) return null;

    return {
      offsetHours: secondOffset,
      label: formatOffset(secondOffset),
    };
  },
};

function getOffsetAtInstant(timezone: string, instant: Date): number | null {
  try {
    const formatter = new Intl.DateTimeFormat('en-US', {
      timeZone: timezone,
      timeZoneName: 'shortOffset',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23',
    });
    const offsetPart = formatter.formatToParts(instant).find((part) => part.type === 'timeZoneName')?.value;
    if (!offsetPart) return null;
    return parseOffsetLabel(offsetPart);
  } catch {
    return null;
  }
}

function parseOffsetLabel(label: string): number | null {
  if (label === 'GMT' || label === 'UTC') return 0;
  const match = /(?:GMT|UTC)([+-])(\d{1,2})(?::?(\d{2}))?/.exec(label);
  if (!match) return null;
  const sign = match[1] === '-' ? -1 : 1;
  const hours = Number(match[2]);
  const minutes = match[3] ? Number(match[3]) : 0;
  return sign * (hours + minutes / 60);
}

export function formatOffset(offsetHours: number): string {
  const sign = offsetHours < 0 ? '-' : '+';
  const abs = Math.abs(offsetHours);
  const hours = Math.floor(abs);
  const minutes = Math.round((abs - hours) * 60);
  return minutes === 0 ? `UTC${sign}${hours}` : `UTC${sign}${hours}:${String(minutes).padStart(2, '0')}`;
}
