import type { CalendarType } from '../types';

export interface InterpretedDate {
  ceYear: number;
  month: number;
  day: number;
  wasConverted: boolean;
  autoCorrectedNote?: string;
}

const MONTH_NAMES = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

/**
 * Interprets a raw yyyy-mm-dd date string against the selected calendar type.
 * Buddhist Era years are converted to Common Era by subtracting 543.
 * A year above the current CE year is treated as Buddhist Era when it is plausible.
 * A low year entered with the BE toggle is treated as CE, because browser date
 * pickers and many users still enter CE years.
 */
export function interpretBirthDate(dateStr: string, calendarType: CalendarType): InterpretedDate | null {
  const match = /^(\d{1,4})-(\d{2})-(\d{2})$/.exec(dateStr ?? '');
  if (!match) return null;

  const rawYear = parseInt(match[1], 10);
  const month = parseInt(match[2], 10);
  const day = parseInt(match[3], 10);

  let ceYear = rawYear;
  let wasConverted = false;
  let autoCorrectedNote: string | undefined;
  const currentYear = new Date().getFullYear();

  if (calendarType === 'BE' && rawYear >= 2200) {
    ceYear = rawYear - 543;
    wasConverted = true;
  } else if (calendarType === 'BE' && rawYear < 2200) {
    autoCorrectedNote = `The year ${rawYear} looks like a Common Era year, so it was kept as ${ceYear} for this reflection.`;
  } else if (calendarType === 'CE' && rawYear > currentYear) {
    ceYear = rawYear - 543;
    wasConverted = true;
    autoCorrectedNote = `The year ${rawYear} looks like a Buddhist Era year, so it was converted to ${ceYear} (Common Era) for this reflection.`;
  }

  if (month < 1 || month > 12 || day < 1 || day > 31 || ceYear < 1900 || ceYear > currentYear) {
    return null;
  }

  return { ceYear, month, day, wasConverted, autoCorrectedNote };
}

export function formatInterpretedDate(interpreted: InterpretedDate): string {
  const monthName = MONTH_NAMES[interpreted.month - 1] ?? '';
  return `${interpreted.day} ${monthName} ${interpreted.ceYear} (Common Era)`;
}
