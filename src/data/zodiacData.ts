export const ZODIAC_ORDER = [
  'Rat',
  'Ox',
  'Tiger',
  'Rabbit',
  'Dragon',
  'Snake',
  'Horse',
  'Goat',
  'Monkey',
  'Rooster',
  'Dog',
  'Pig',
] as const;

export type ZodiacSign = (typeof ZODIAC_ORDER)[number];

export interface ZodiacInfo {
  sign: ZodiacSign;
  archetype: string;
  workStyle: string;
  strengths: [string, string, string];
  blindSpots: [string, string, string];
}

export const zodiacData: Record<ZodiacSign, ZodiacInfo> = {
  Rat: {
    sign: 'Rat',
    archetype: 'Resourceful Strategist',
    workStyle:
      'you may approach work like a strategist, noticing patterns and finding smart ways around obstacles before others see them.',
    strengths: [
      'You may notice resourceful thinking — finding a workable path even when a situation feels boxed in.',
      'You may notice a sharp read on people and situations, which can help you sense what a room actually needs.',
      'You may notice quick adaptability when plans change suddenly.',
    ],
    blindSpots: [
      'One gentle blind spot might be over-analyzing a decision instead of trusting an early instinct.',
      'One gentle blind spot might be holding back your ideas until you feel fully certain, which can delay recognition.',
      'One gentle blind spot might be difficulty relaxing, since your mind may keep scanning for the next contingency.',
    ],
  },
  Ox: {
    sign: 'Ox',
    archetype: 'Steady Builder',
    workStyle:
      'you may approach work like a builder, valuing consistency, follow-through, and steady effort over flashy shortcuts.',
    strengths: [
      'You may notice reliability that others quietly lean on, especially under pressure.',
      'You may notice patience with long, unglamorous work that eventually pays off.',
      'You may notice a strong sense of responsibility toward commitments you have made.',
    ],
    blindSpots: [
      'One gentle blind spot might be resisting change even when the old way is no longer serving you.',
      "One gentle blind spot might be underselling your own contributions because steady effort can feel 'invisible.'",
      'One gentle blind spot might be pushing through exhaustion instead of pausing to rest.',
    ],
  },
  Tiger: {
    sign: 'Tiger',
    archetype: 'Courageous Initiator',
    workStyle:
      'you may approach work like an initiator, moving first, taking bold swings, and energizing situations that feel stagnant.',
    strengths: [
      'You may notice courage to start things other people hesitate to begin.',
      'You may notice a natural ability to energize a team or project that has lost momentum.',
      'You may notice confidence in voicing an unpopular but necessary opinion.',
    ],
    blindSpots: [
      'One gentle blind spot might be moving faster than the people or systems around you are ready for.',
      'One gentle blind spot might be impatience with slow processes or cautious colleagues.',
      'One gentle blind spot might be taking on too much at once, which can lead to burnout.',
    ],
  },
  Rabbit: {
    sign: 'Rabbit',
    archetype: 'Gentle Harmonizer',
    workStyle:
      'you may approach work like a harmonizer, softening tension, reading the emotional temperature of a room, and preferring cooperation over conflict.',
    strengths: [
      'You may notice a calming presence that helps teams work through disagreement.',
      'You may notice diplomacy — finding language that keeps a relationship intact even in a hard conversation.',
      'You may notice care in the details that make a workplace feel more humane.',
    ],
    blindSpots: [
      'One gentle blind spot might be avoiding necessary conflict to keep the peace.',
      'One gentle blind spot might be under-asking for what you actually need, like credit or compensation.',
      "One gentle blind spot might be absorbing other people's stress as if it were your own.",
    ],
  },
  Dragon: {
    sign: 'Dragon',
    archetype: 'Visionary Catalyst',
    workStyle:
      'you may approach work like a catalyst, thinking in big arcs, drawn to ambitious ideas, and comfortable being visible.',
    strengths: [
      'You may notice a natural pull toward big-picture vision that can rally people around a shared goal.',
      'You may notice confidence presenting ideas, even unfinished ones, in a way that inspires belief.',
      'You may notice an appetite for ambitious growth rather than staying comfortable.',
    ],
    blindSpots: [
      'One gentle blind spot might be underestimating the slow, detailed work required to execute a vision.',
      'One gentle blind spot might be impatience with people who need more reassurance or process.',
      'One gentle blind spot might be tying your self-worth too closely to recognition or title.',
    ],
  },
  Snake: {
    sign: 'Snake',
    archetype: 'Deep Analyst',
    workStyle:
      'you may approach work like an analyst, observing quietly, thinking deeply before speaking, and trusting careful judgment over noise.',
    strengths: [
      "You may notice sharp discernment — sensing what's really going on beneath a surface-level situation.",
      'You may notice composure under pressure, rarely reacting impulsively.',
      'You may notice a strategic patience that lets you wait for the right moment to act.',
    ],
    blindSpots: [
      'One gentle blind spot might be keeping thoughts so private that collaborators feel shut out.',
      'One gentle blind spot might be over-guarding trust, which can slow down teamwork.',
      'One gentle blind spot might be quiet self-doubt that rarely gets voiced or checked with others.',
    ],
  },
  Horse: {
    sign: 'Horse',
    archetype: 'Free-Moving Explorer',
    workStyle:
      'you may approach work like an explorer, energized by movement, variety, and the freedom to choose your own path.',
    strengths: [
      'You may notice adaptability that helps you thrive when circumstances shift quickly.',
      'You may notice genuine enthusiasm that can be contagious to a team.',
      'You may notice courage to leave a situation that no longer fits, rather than staying out of habit.',
    ],
    blindSpots: [
      'One gentle blind spot might be restlessness that makes long-term commitments feel confining.',
      'One gentle blind spot might be leaving projects before the harder, less exciting middle stretch.',
      'One gentle blind spot might be underestimating how much stability matters to people around you.',
    ],
  },
  Goat: {
    sign: 'Goat',
    archetype: 'Sensitive Creator',
    workStyle:
      'you may approach work like a creator, attuned to aesthetics, emotional nuance, and meaning, not just output.',
    strengths: [
      'You may notice genuine creativity and a gentle, original point of view.',
      'You may notice deep empathy that helps you understand what colleagues or clients actually need.',
      'You may notice care and thoroughness in work that matters personally to you.',
    ],
    blindSpots: [
      "One gentle blind spot might be self-doubt that surfaces when feedback feels harsh, even if it isn't.",
      'One gentle blind spot might be avoiding highly competitive or combative environments that drain you.',
      'One gentle blind spot might be needing more external reassurance than you let on.',
    ],
  },
  Monkey: {
    sign: 'Monkey',
    archetype: 'Adaptive Problem Solver',
    workStyle:
      'you may approach work like a problem solver, clever and quick-thinking, comfortable improvising when plans change.',
    strengths: [
      'You may notice cleverness in finding an unconventional solution others missed.',
      'You may notice adaptability across very different tasks or roles.',
      'You may notice a light, humor-forward energy that eases workplace tension.',
    ],
    blindSpots: [
      'One gentle blind spot might be losing interest once a challenge stops feeling novel.',
      'One gentle blind spot might be cutting corners on repetitive but necessary detail work.',
      'One gentle blind spot might be difficulty staying with one path long enough to see it fully through.',
    ],
  },
  Rooster: {
    sign: 'Rooster',
    archetype: 'Precise Refiner',
    workStyle:
      'you may approach work like a refiner, detail-oriented and organized, holding a high standard for quality.',
    strengths: [
      'You may notice precision and thoroughness that catches what others overlook.',
      'You may notice honesty, even when a direct observation is uncomfortable to share.',
      'You may notice strong organizational instincts that bring order to messy situations.',
    ],
    blindSpots: [
      'One gentle blind spot might be perfectionism that delays finishing or sharing work.',
      'One gentle blind spot might be blunt feedback landing harder than intended.',
      'One gentle blind spot might be difficulty delegating, since your standard feels hard to hand off.',
    ],
  },
  Dog: {
    sign: 'Dog',
    archetype: 'Loyal Guardian',
    workStyle:
      'you may approach work like a guardian, principled and dependable, protective of people and values you believe in.',
    strengths: [
      'You may notice a strong sense of fairness that others trust in tense situations.',
      'You may notice loyalty that shows up consistently, not just when convenient.',
      'You may notice courage to speak up when something feels ethically off.',
    ],
    blindSpots: [
      'One gentle blind spot might be worry or vigilance that runs a little high, even in calm periods.',
      "One gentle blind spot might be difficulty trusting a new environment before it's proven itself.",
      "One gentle blind spot might be taking on others' problems as personal responsibilities.",
    ],
  },
  Pig: {
    sign: 'Pig',
    archetype: 'Warm-Hearted Stabilizer',
    workStyle:
      'you may approach work like a stabilizer, generous and easygoing, focused on making the environment feel good for everyone.',
    strengths: [
      'You may notice genuine warmth that makes colleagues feel comfortable around you.',
      "You may notice generosity with time, credit, and support for others' success.",
      'You may notice a steady, non-reactive presence during stressful moments.',
    ],
    blindSpots: [
      'One gentle blind spot might be conflict-avoidance that lets small issues grow unaddressed.',
      "One gentle blind spot might be being taken advantage of by people who don't reciprocate your generosity.",
      'One gentle blind spot might be under-prioritizing your own ambitions in favor of keeping others comfortable.',
    ],
  },
};
