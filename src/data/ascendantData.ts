import type { AscendantSign } from '../types';

export const ASCENDANT_SIGNS: AscendantSign[] = [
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

export interface AscendantInfo {
  sign: AscendantSign;
  title: string;
  description: string;
}

export const ascendantData: Record<AscendantSign, AscendantInfo> = {
  Aries: {
    sign: 'Aries',
    title: 'the Direct Starter',
    description:
      'You may come across at work as fast-moving and direct, often the one who initiates rather than waits for permission.',
  },
  Taurus: {
    sign: 'Taurus',
    title: 'the Grounded Presence',
    description:
      'You may come across at work as calm and steady, preferring proven methods and valuing comfort and quality over speed.',
  },
  Gemini: {
    sign: 'Gemini',
    title: 'the Curious Connector',
    description:
      'You may come across at work as communicative and quick, enjoying variety and the exchange of ideas with others.',
  },
  Cancer: {
    sign: 'Cancer',
    title: 'the Caretaking Presence',
    description:
      'You may come across at work as protective and attuned to team mood, valuing a sense of belonging in your workplace.',
  },
  Leo: {
    sign: 'Leo',
    title: 'the Warm Spotlight',
    description:
      'You may come across at work with a confident presence, comfortable with visibility and often a natural presenter.',
  },
  Virgo: {
    sign: 'Virgo',
    title: 'the Careful Craftsperson',
    description:
      'You may come across at work as detail-focused and modest, wanting to do things correctly and helpfully.',
  },
  Libra: {
    sign: 'Libra',
    title: 'the Diplomatic Presence',
    description:
      'You may come across at work as relationship-oriented, seeking fairness and balance, and preferring to avoid overt conflict.',
  },
  Scorpio: {
    sign: 'Scorpio',
    title: 'the Intense Observer',
    description:
      'You may come across at work as perceptive and a little guarded at first, but you commit deeply once trust is built.',
  },
  Sagittarius: {
    sign: 'Sagittarius',
    title: 'the Optimistic Explorer',
    description:
      'You may come across at work as big-picture and enthusiastic, and you may dislike feeling boxed in by rigid structure.',
  },
  Capricorn: {
    sign: 'Capricorn',
    title: 'the Composed Achiever',
    description:
      'You may come across at work as disciplined and status-aware, comfortable carrying responsibility over long timelines.',
  },
  Aquarius: {
    sign: 'Aquarius',
    title: 'the Independent Thinker',
    description:
      'You may come across at work as original and autonomy-driven, and you may resist conventional expectations that feel arbitrary.',
  },
  Pisces: {
    sign: 'Pisces',
    title: 'the Intuitive Adapter',
    description:
      'You may come across at work as sensitive to atmosphere and imaginative, staying flexible in how you approach tasks.',
  },
};
