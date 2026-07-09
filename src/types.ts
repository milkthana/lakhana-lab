export type CalendarType = 'BE' | 'CE';

export type AscendantSign =
  | 'Aries'
  | 'Taurus'
  | 'Gemini'
  | 'Cancer'
  | 'Leo'
  | 'Virgo'
  | 'Libra'
  | 'Scorpio'
  | 'Sagittarius'
  | 'Capricorn'
  | 'Aquarius'
  | 'Pisces';

export interface BirthProfileInput {
  dateRaw: string;
  calendarType: CalendarType;
  birthTimeKnown: boolean;
  birthTime: string;
  birthPlace: string;
  timezone: string;
  timezoneOffsetHours: string;
  latitude: string;
  longitude: string;
}

export interface CalculatedPoint {
  label: string;
  sign: AscendantSign | string;
  degree: number;
  formattedDegree: string;
  zodiacSystem: string;
  method: string;
  metadata: Record<string, string>;
}

export interface ChartCalculation {
  calculated: boolean;
  unavailableReason?: string;
  interpretedBirthDate: string;
  localBirthTime: string;
  timezone: string;
  latitude: string;
  longitude: string;
  westernAscendant?: CalculatedPoint;
  thaiLakkana?: CalculatedPoint;
  methodMetadata: {
    westernMethod: string;
    thaiMethod: string;
    houseSystem: string;
    ayanamsha: string;
    calculationSource: string;
  };
}

export interface ReportData {
  inputSummary: string[];
  calculationMethod: string[];
  questionTheme: string;
  whatWeCanRead: string;
  whatWeCannotConfirm: string[];
  sunSignLayer: { title: string; description: string };
  coreArchetype: { title: string; description: string };
  thaiLakkanaLayer?: { title: string; description: string };
  careerPattern: string;
  strengths: string[];
  blindSpots: string[];
  nextSteps: string[];
  disclaimer: string;
}

export type Step = 'landing' | 'birth' | 'question' | 'generating' | 'crisis' | 'out_of_scope' | 'report';

export type FeedbackRating = 1 | 2 | 3 | 4 | 5;

export type Language = 'en' | 'th';
