export type QuestionTheme = 'direction' | 'confidence' | 'conflict' | 'change' | 'growth' | 'timing';

export interface ThemeSeed {
  label: string;
  readingSeed: string;
  reflectionPrompt: string;
  groundedAction: string;
}

const THEME_PATTERNS: { theme: QuestionTheme; patterns: RegExp[] }[] = [
  {
    theme: 'timing',
    patterns: [/when\b/i, /right time/i, /too late/i, /too soon/i, /this year/i, /next month/i],
  },
  {
    theme: 'change',
    patterns: [/change/i, /switch/i, /quit/i, /resign/i, /new job/i, /career shift/i, /transition/i],
  },
  {
    theme: 'conflict',
    patterns: [/conflict/i, /boss/i, /manager/i, /colleague/i, /coworker/i, /team/i, /misunderstanding/i],
  },
  {
    theme: 'confidence',
    patterns: [/confidence/i, /imposter/i, /trust myself/i, /not good enough/i, /recognition/i, /visible/i],
  },
  {
    theme: 'growth',
    patterns: [/grow/i, /learn/i, /skill/i, /promotion/i, /leadership/i, /potential/i, /strength/i],
  },
];

export const themeSeeds: Record<QuestionTheme, ThemeSeed> = {
  direction: {
    label: 'Direction and fit',
    readingSeed:
      'The question is asking for orientation: what kind of work path, role, or environment feels aligned enough to explore next.',
    reflectionPrompt: 'Where do you feel quietly pulled toward more responsibility, and where do you feel your energy closing down?',
    groundedAction: 'Write two columns: work that gives you energy, and work that drains it. Circle one pattern that appears in both.',
  },
  confidence: {
    label: 'Confidence and visibility',
    readingSeed:
      'The question is asking how the person claims space, trusts their competence, and lets their work be seen without forcing certainty.',
    reflectionPrompt: 'What evidence already exists that you can handle more than your inner critic admits?',
    groundedAction: 'Choose one low-risk way to make your work visible this week: share a draft, ask for feedback, or name a recent win.',
  },
  conflict: {
    label: 'Workplace tension',
    readingSeed:
      'The question is asking about pressure, communication, boundaries, and how to stay steady when the work environment feels charged.',
    reflectionPrompt: 'What part of this tension is yours to clarify, and what part belongs to the wider system around you?',
    groundedAction: 'Before the next difficult conversation, write the one outcome you want and the one boundary you need to protect.',
  },
  change: {
    label: 'Transition and choice',
    readingSeed:
      'The question is asking about a threshold moment: whether to stay, shift, prepare, or make a career move with more care.',
    reflectionPrompt: 'What would need to be true for a change to feel grounded rather than reactive?',
    groundedAction: 'Map one reversible next step, one support person, and one practical risk to check before making a bigger move.',
  },
  growth: {
    label: 'Growth and mastery',
    readingSeed:
      'The question is asking how the person builds skill, handles ambition, and turns potential into repeatable practice.',
    reflectionPrompt: 'Which skill would most change your confidence if you practiced it consistently for the next month?',
    groundedAction: 'Pick one skill and schedule two small practice blocks this week, each short enough that you will actually do it.',
  },
  timing: {
    label: 'Timing and readiness',
    readingSeed:
      'The question is asking about timing and readiness: what can be prepared now, and what should be observed.',
    reflectionPrompt: 'What signs of readiness can you watch for in your behavior, resources, energy, and current opportunities?',
    groundedAction: 'Set a review date and define three readiness signals you can check honestly before taking action.',
  },
};

export function classifyQuestionTheme(question: string): QuestionTheme {
  for (const item of THEME_PATTERNS) {
    if (item.patterns.some((pattern) => pattern.test(question))) {
      return item.theme;
    }
  }
  return 'direction';
}
