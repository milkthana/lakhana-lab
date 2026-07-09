export interface HouseTheme {
  number: number;
  label: string;
  keywords: string[];
  description: string;
}

export const houseTen: HouseTheme = {
  number: 10,
  label: 'Public Role and Long-Term Direction',
  keywords: ['public role', 'responsibility', 'ambition', 'long-term growth', 'reputation', 'contribution'],
  description:
    'House 10 speaks to how you show up in the wider world through work - your sense of responsibility, ambition, and the long-term contribution you want to be known for.',
};

export const houseSix: HouseTheme = {
  number: 6,
  label: 'Daily Work Rhythm',
  keywords: ['daily work', 'habits', 'service', 'routines', 'skill-building'],
  description:
    'House 6 speaks to your daily work rhythm - habits, routines, service to others, and the ongoing practice of building skill.',
};

export const houseTwo: HouseTheme = {
  number: 2,
  label: 'Resources and Self-Worth',
  keywords: ['value', 'confidence', 'stability', 'self-worth', 'material resources'],
  description:
    'House 2 speaks to your sense of value - confidence, stability, and how connected your self-worth feels to what you produce or earn.',
};
