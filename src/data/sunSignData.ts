import type { AscendantSign } from '../types';

export interface SunSignInfo {
  sign: AscendantSign;
  title: string;
  workStyle: string;
  strengths: [string, string];
  blindSpots: [string, string];
}

export const sunSignData: Record<AscendantSign, SunSignInfo> = {
  Aries: {
    sign: 'Aries',
    title: 'Initiating Fire',
    workStyle:
      'Your Sun sign points to an inner drive to begin, decide, and move energy forward when a work situation needs momentum.',
    strengths: [
      'Sun-sign strength: starting before everything is perfect, especially when a project needs courage.',
      'Sun-sign strength: bringing directness and urgency to stalled decisions.',
    ],
    blindSpots: [
      'Sun-sign blind spot: moving so quickly that quieter signals or collaborators get missed.',
      'Sun-sign blind spot: treating delay as failure instead of useful information.',
    ],
  },
  Taurus: {
    sign: 'Taurus',
    title: 'Steady Builder',
    workStyle:
      'Your Sun sign points to an inner drive to make work tangible, stable, and worth sustaining over time.',
    strengths: [
      'Sun-sign strength: protecting quality and continuity when work becomes rushed.',
      'Sun-sign strength: building trust through consistency rather than performance.',
    ],
    blindSpots: [
      'Sun-sign blind spot: staying with a familiar approach after it has stopped serving the work.',
      'Sun-sign blind spot: needing too much certainty before making a useful adjustment.',
    ],
  },
  Gemini: {
    sign: 'Gemini',
    title: 'Curious Interpreter',
    workStyle:
      'Your Sun sign points to an inner drive to learn, connect ideas, and translate information between people.',
    strengths: [
      'Sun-sign strength: noticing useful patterns across conversations, tools, and moving parts.',
      'Sun-sign strength: making complex ideas easier to talk about.',
    ],
    blindSpots: [
      'Sun-sign blind spot: scattering attention across too many possibilities at once.',
      'Sun-sign blind spot: thinking around a feeling instead of naming it plainly.',
    ],
  },
  Cancer: {
    sign: 'Cancer',
    title: 'Protective Cultivator',
    workStyle:
      'Your Sun sign points to an inner drive to create belonging, continuity, and emotionally intelligent support.',
    strengths: [
      'Sun-sign strength: sensing what a team needs before it becomes obvious.',
      'Sun-sign strength: remembering the human context behind tasks and deadlines.',
    ],
    blindSpots: [
      'Sun-sign blind spot: carrying workplace moods as if they are yours to solve alone.',
      'Sun-sign blind spot: retreating when direct advocacy would protect your needs.',
    ],
  },
  Leo: {
    sign: 'Leo',
    title: 'Generous Creator',
    workStyle:
      'Your Sun sign points to an inner drive to express, lead warmly, and make work feel meaningful and alive.',
    strengths: [
      'Sun-sign strength: helping people care about the work through confidence and presence.',
      'Sun-sign strength: taking creative ownership when something needs a clear voice.',
    ],
    blindSpots: [
      'Sun-sign blind spot: linking confidence too closely to applause or visible approval.',
      'Sun-sign blind spot: feeling overlooked when quieter forms of influence are still working.',
    ],
  },
  Virgo: {
    sign: 'Virgo',
    title: 'Practical Refiner',
    workStyle:
      'Your Sun sign points to an inner drive to improve systems, solve practical problems, and make work more useful.',
    strengths: [
      'Sun-sign strength: catching details that protect quality and reduce future friction.',
      'Sun-sign strength: turning care into concrete improvements.',
    ],
    blindSpots: [
      'Sun-sign blind spot: confusing usefulness with constant self-correction.',
      'Sun-sign blind spot: delaying visibility until every piece feels flawless.',
    ],
  },
  Libra: {
    sign: 'Libra',
    title: 'Relational Strategist',
    workStyle:
      'Your Sun sign points to an inner drive to create balance, thoughtful collaboration, and fair agreements.',
    strengths: [
      'Sun-sign strength: finding language that keeps dignity intact during hard conversations.',
      'Sun-sign strength: seeing multiple sides before choosing a direction.',
    ],
    blindSpots: [
      'Sun-sign blind spot: smoothing tension before the real issue is named.',
      'Sun-sign blind spot: waiting for perfect agreement when a clear next step is enough.',
    ],
  },
  Scorpio: {
    sign: 'Scorpio',
    title: 'Deep Transformer',
    workStyle:
      'Your Sun sign points to an inner drive to understand what is underneath the surface and transform what is not honest.',
    strengths: [
      'Sun-sign strength: perceiving hidden dynamics that shape a project or relationship.',
      'Sun-sign strength: staying with complex work that requires focus and emotional courage.',
    ],
    blindSpots: [
      'Sun-sign blind spot: protecting yourself so strongly that useful allies cannot get close.',
      'Sun-sign blind spot: reading intensity into a situation before checking the facts.',
    ],
  },
  Sagittarius: {
    sign: 'Sagittarius',
    title: 'Meaning-Seeking Explorer',
    workStyle:
      'Your Sun sign points to an inner drive to grow, teach, explore, and connect work to a larger horizon.',
    strengths: [
      'Sun-sign strength: lifting people out of narrow thinking and back into possibility.',
      'Sun-sign strength: bringing honesty and perspective when a team gets stuck in details.',
    ],
    blindSpots: [
      'Sun-sign blind spot: moving toward the next horizon before finishing the current commitment.',
      'Sun-sign blind spot: using optimism to skip over practical constraints.',
    ],
  },
  Capricorn: {
    sign: 'Capricorn',
    title: 'Purposeful Architect',
    workStyle:
      'Your Sun sign points to an inner drive to build credibility, structure, and long-term contribution.',
    strengths: [
      'Sun-sign strength: thinking in timelines, responsibilities, and durable results.',
      'Sun-sign strength: staying composed when the work asks for maturity.',
    ],
    blindSpots: [
      'Sun-sign blind spot: measuring yourself only by output, status, or external progress.',
      'Sun-sign blind spot: postponing rest until it feels fully earned.',
    ],
  },
  Aquarius: {
    sign: 'Aquarius',
    title: 'Future-Minded Systems Thinker',
    workStyle:
      'Your Sun sign points to an inner drive to question assumptions, improve systems, and protect space for originality.',
    strengths: [
      'Sun-sign strength: seeing how a system could work differently and more intelligently.',
      'Sun-sign strength: holding a principled point of view even when the room is conventional.',
    ],
    blindSpots: [
      'Sun-sign blind spot: becoming detached when a situation asks for emotional presence.',
      'Sun-sign blind spot: resisting ordinary process because it feels too restrictive.',
    ],
  },
  Pisces: {
    sign: 'Pisces',
    title: 'Intuitive Synthesizer',
    workStyle:
      'Your Sun sign points to an inner drive to sense atmosphere, imagine possibilities, and bring compassion into the work.',
    strengths: [
      'Sun-sign strength: noticing subtle emotional and creative signals that others miss.',
      'Sun-sign strength: adapting gracefully when the path is not fully defined.',
    ],
    blindSpots: [
      'Sun-sign blind spot: blurring your own needs with the mood or urgency around you.',
      'Sun-sign blind spot: avoiding structure until a gentle idea becomes hard to act on.',
    ],
  },
};
