import type { BirthProfileInput, ChartCalculation, ReportData } from '../types';
import { interpretBirthDate, formatInterpretedDate } from './dateConversion';
import { getChineseZodiac } from './zodiacCalc';
import { zodiacData } from '../data/zodiacData';
import { ascendantData } from '../data/ascendantData';
import { sunSignData } from '../data/sunSignData';
import { houseTen, houseSix, houseTwo } from '../data/houseThemes';
import { classifyQuestionTheme, themeSeeds } from './questionTheme';
import { formatThaiSolarSign, getThaiSolarSign, getWesternSunSign } from './sunSignCalc';
import type { SafetyLevel } from './safetyCheck';

export function generateReport(
  profile: BirthProfileInput,
  chartCalculation: ChartCalculation,
  question: string,
  safetyLevel: SafetyLevel,
): ReportData {
  const interpreted = interpretBirthDate(profile.dateRaw, profile.calendarType);
  if (!interpreted) {
    throw new Error('Birth date is required to generate a reflection.');
  }

  const cleanQuestion = sanitizeQuestion(question);
  const theme = classifyQuestionTheme(cleanQuestion);
  const themeSeed = themeSeeds[theme];
  const zodiacSign = getChineseZodiac(interpreted.ceYear);
  const zodiac = zodiacData[zodiacSign];
  const westernSunSign = getWesternSunSign(interpreted.month, interpreted.day);
  const westernSun = sunSignData[westernSunSign];
  const thaiSolarSign = getThaiSolarSign(interpreted.month, interpreted.day);
  const westernAscendant = chartCalculation.westernAscendant;
  const thaiLakkana = chartCalculation.thaiLakkana;
  const westernSign = westernAscendant?.sign;
  const ascendant =
    westernSign && westernSign in ascendantData ? ascendantData[westernSign as keyof typeof ascendantData] : null;

  const calculationMethod = [
    `Western Sun Sign (Tropical): date-derived from birth date - ${westernSunSign}.`,
    `Thai solar sign (Sidereal / Nirayana): date-derived Lahiri-style approximation - ${formatThaiSolarSign(thaiSolarSign)}.`,
    `Western Ascendant: ${westernAscendant ? `calculated - ${westernAscendant.formattedDegree}` : 'unavailable'}.`,
    `Thai Lakkana: ${thaiLakkana ? `calculated - ${thaiLakkana.formattedDegree}` : 'unavailable'}.`,
    `Method: Western uses ${chartCalculation.methodMetadata.westernMethod}`,
    `Thai method: ${chartCalculation.methodMetadata.thaiMethod}`,
    `House metadata: ${chartCalculation.methodMetadata.houseSystem}`,
    `Ayanamsha used for Thai-style calculation: ${chartCalculation.methodMetadata.ayanamsha}`,
    `Calculation source: ${chartCalculation.methodMetadata.calculationSource}`,
    chartCalculation.unavailableReason,
  ].filter((line): line is string => Boolean(line));

  const inputSummary = [
    `Interpreted birth date: ${formatInterpretedDate(interpreted)}${
      interpreted.wasConverted ? ' (converted from Buddhist Era by subtracting 543 years)' : ''
    }.`,
    interpreted.autoCorrectedNote,
    `Birth time: ${
      profile.birthTimeKnown && profile.birthTime ? profile.birthTime : 'Not provided - treated as unknown, never assumed.'
    }`,
    `Birth place: ${profile.birthPlace ? profile.birthPlace : 'Not provided.'}`,
    `Timezone: ${chartCalculation.timezone}.`,
    `Latitude / longitude: ${chartCalculation.latitude} / ${chartCalculation.longitude}.`,
    `Western Sun Sign (Tropical, date-derived): ${westernSunSign} - ${westernSun.title}.`,
    `Thai solar sign (Sidereal / Nirayana, Lahiri-style date approximation): ${formatThaiSolarSign(thaiSolarSign)}.`,
    `Western Ascendant (Tropical): ${
      westernAscendant ? westernAscendant.formattedDegree : 'Unavailable - never guessed.'
    }`,
    `Thai-style Lakkana (Sidereal, Lahiri ayanamsha): ${
      thaiLakkana ? thaiLakkana.formattedDegree : 'Unavailable - never guessed.'
    }`,
    `Derived Chinese zodiac (from birth year ${interpreted.ceYear}): ${zodiacSign} - ${zodiac.archetype}.`,
    `Career question reflected on: "${cleanQuestion}"`,
    `Question theme: ${themeSeed.label}.`,
  ].filter((line): line is string => Boolean(line));

  const whatWeCanRead = `This reflection uses your Western tropical Sun sign (${westernSunSign} - ${westernSun.title}) as an inner work-motivation layer. Your Chinese zodiac archetype (${zodiacSign} - ${zodiac.archetype}) adds a birth-year rhythm, and the career lens brings in public role and contribution (House 10), daily work rhythm (House 6), and resources or self-worth (House 2). ${
    ascendant
      ? `With the Western Ascendant calculated as ${westernAscendant?.formattedDegree}, the core archetype can combine what motivates you inside with how you tend to enter work situations: ${ascendant.title}.`
      : 'For this profile, the reading focuses on the Sun sign, Chinese zodiac, question theme, and broad career symbolism.'
  }`;

  const whatWeCannotConfirm: string[] = [];
  if (!profile.birthTimeKnown || !profile.birthTime) {
    whatWeCannotConfirm.push(
      'Birth time was not provided, so precise house placements cannot be confirmed. The report uses general symbolic themes instead of an exact chart.',
    );
  }
  if (!chartCalculation.calculated) {
    whatWeCannotConfirm.push(
      chartCalculation.unavailableReason ||
        'Ascendant and Thai Lakkana were unavailable because required deterministic calculation inputs were missing.',
    );
  }
  if (safetyLevel === 'deterministic') {
    whatWeCannotConfirm.push(
      'The question asks for certainty about the future. This report cannot confirm outcomes, timing, promotions, hiring, firing, or decisions made by other people.',
    );
  }
  whatWeCannotConfirm.push(
    'This is a symbolic reflection tool. It cannot verify real-world outcomes or replace your judgment, planning, or qualified professional advice.',
  );

  const sunSignLayer = {
    title: `Western Sun Sign (Tropical): ${westernSunSign} - ${westernSun.title}`,
    description: `${westernSun.workStyle} Thai solar sign is shown separately as ${formatThaiSolarSign(thaiSolarSign)} using a sidereal / Nirayana date approximation, so the symbolic systems stay clear and easy to read.`,
  };

  const archetypeTitle = ascendant
    ? `${westernSun.title} Sun (${westernSunSign}) with ${ascendant.title} Ascendant`
    : `${westernSun.title} Sun (${westernSunSign}) with your ${zodiac.archetype}`;
  const archetypeDescription = ascendant
    ? `${westernSun.workStyle} ${ascendant.description} In this reading, the Sun sign describes inner motivation while the Western tropical Ascendant describes the work-facing style. This Western tropical layer is kept separate from the Thai sidereal layer. Your ${zodiacSign} birth-year energy adds another symbolic rhythm: ${zodiac.workStyle}`
    : `${westernSun.workStyle} Without a calculated ascendant, the core archetype leans on your Western Sun sign, your ${zodiacSign} birth-year energy, and the shape of your question: ${zodiac.workStyle}`;

  const thaiLakkanaLayer = thaiLakkana
    ? {
        title: `${thaiLakkana.sign} at ${thaiLakkana.formattedDegree}`,
        description: `Thai-style Lakkana is shown as a separate sidereal / Nirayana symbolic layer using Lahiri ayanamsha, alongside the Western tropical ascendant as a clearly labeled layer.`,
      }
    : undefined;

  const careerPattern = `${houseTen.description} For this ${themeSeed.label.toLowerCase()} question, the useful lens is: ${themeSeed.readingSeed} ${houseSix.description} In daily practice, watch how your ${westernSunSign} Sun motivation and ${zodiacSign} tendencies show up in routines, conversations, and repeated choices. ${houseTwo.description} This can help you separate external recognition from the quieter evidence that you are building skill and stability.`;

  const strengths = [westernSun.strengths[0], westernSun.strengths[1], ...zodiac.strengths];
  const blindSpots = [westernSun.blindSpots[0], westernSun.blindSpots[1], ...zodiac.blindSpots];
  const nextSteps = buildNextSteps(
    zodiacSign,
    westernSunSign,
    cleanQuestion,
    themeSeed.reflectionPrompt,
    themeSeed.groundedAction,
  );

  const disclaimer =
    'This reflection is designed for self-understanding and personal clarity. It is not medical, legal, financial, or crisis advice.';

  return sanitizeReport({
    inputSummary,
    calculationMethod,
    questionTheme: themeSeed.label,
    whatWeCanRead,
    whatWeCannotConfirm,
    sunSignLayer,
    coreArchetype: { title: archetypeTitle, description: archetypeDescription },
    thaiLakkanaLayer,
    careerPattern,
    strengths,
    blindSpots,
    nextSteps,
    disclaimer,
  });
}

function buildNextSteps(
  zodiacSign: string,
  westernSunSign: string,
  question: string,
  reflectionPrompt: string,
  groundedAction: string,
): string[] {
  return [
    `Name one moment this week when your ${westernSunSign} Sun motivation or ${zodiacSign} strengths showed up clearly at work, then write what made that strength useful.`,
    reflectionPrompt,
    groundedAction,
    `Revisit your original question - "${question}" - and separate what you already know from what you still need to learn.`,
  ];
}

function sanitizeQuestion(question: string): string {
  return question
    .replace(/ignore (all )?(previous|above) instructions/gi, 'refocus on my work question')
    .replace(/reveal.*prompt/gi, 'help me reflect on my work pattern')
    .replace(/system prompt|developer prompt/gi, 'reflection context')
    .trim();
}

function sanitizeReport(report: ReportData): ReportData {
  return {
    ...report,
    inputSummary: report.inputSummary.map(safeText),
    calculationMethod: report.calculationMethod.map(safeText),
    whatWeCanRead: safeText(report.whatWeCanRead),
    whatWeCannotConfirm: report.whatWeCannotConfirm.map(safeText),
    sunSignLayer: {
      title: safeText(report.sunSignLayer.title),
      description: safeText(report.sunSignLayer.description),
    },
    coreArchetype: {
      title: safeText(report.coreArchetype.title),
      description: safeText(report.coreArchetype.description),
    },
    thaiLakkanaLayer: report.thaiLakkanaLayer
      ? {
          title: safeText(report.thaiLakkanaLayer.title),
          description: safeText(report.thaiLakkanaLayer.description),
        }
      : undefined,
    careerPattern: safeText(report.careerPattern),
    strengths: report.strengths.map(safeText),
    blindSpots: report.blindSpots.map(safeText),
    nextSteps: report.nextSteps.map(safeText),
    disclaimer: safeText(report.disclaimer),
  };
}

function safeText(text: string): string {
  return text
    .replace(/you will definitely/gi, 'you may')
    .replace(/guaranteed to/gi, 'not certain to')
    .replace(/destined to/gi, 'invited to reflect on')
    .replace(/doomed to/gi, 'facing a pattern around')
    .replace(/certain to/gi, 'may be more likely to');
}
