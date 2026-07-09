import { useMemo } from 'react';
import { SoftCard } from './SoftCard';
import { PrimaryButton } from './PrimaryButton';
import { FeedbackSection } from './FeedbackSection';
import { generateReport } from '../utils/reportGenerator';
import { interpretBirthDate } from '../utils/dateConversion';
import { getChineseZodiac } from '../utils/zodiacCalc';
import { formatThaiSolarSign, getThaiSolarSign, getWesternSunSign } from '../utils/sunSignCalc';
import { houseTen } from '../data/houseThemes';
import type { BirthProfileInput, ChartCalculation, Language, ReportData } from '../types';
import type { SafetyLevel } from '../utils/safetyCheck';

interface ReflectionReportProps {
  language: Language;
  profile: BirthProfileInput;
  chartCalculation: ChartCalculation;
  question: string;
  safetyLevel: SafetyLevel;
  onAskAnother: () => void;
  onStartOver: () => void;
}

export function ReflectionReport({
  language,
  profile,
  chartCalculation,
  question,
  safetyLevel,
  onAskAnother,
  onStartOver,
}: ReflectionReportProps) {
  const isThai = language === 'th';
  const report = useMemo(
    () => generateReport(profile, chartCalculation, question, safetyLevel),
    [profile, chartCalculation, question, safetyLevel],
  );
  const displayReport = useMemo(
    () => (isThai ? buildThaiReportView(report, profile, chartCalculation, question) : report),
    [isThai, report, profile, chartCalculation, question],
  );
  const symbolic = useMemo(
    () => buildSymbolicDisplay(profile, chartCalculation, language),
    [profile, chartCalculation, language],
  );

  return (
    <div className="step report">
      <div className="report__header report__hero">
        <div>
          <p className="report__eyebrow">{isThai ? 'การสะท้อนเรื่องงาน' : 'Career Reflection'}</p>
          <h2 className="report__title">{isThai ? 'การสะท้อนเรื่องงานของคุณ' : 'Your Career Reflection'}</h2>
        </div>
        <p className="report__theme">{displayReport.questionTheme}</p>
      </div>

      <SoftCard accent="blue" className="calculation-card">
        <div className="calculation-card__header">
          <div>
            <p className="report__eyebrow">{isThai ? 'วิธีคำนวณ' : 'Calculation Method'}</p>
            <h3 className="report__section-title">{isThai ? 'ชั้นสัญลักษณ์ที่คำนวณได้' : 'Calculated Symbolic Layers'}</h3>
          </div>
          <span className={`status-pill ${chartCalculation.calculated ? 'status-pill--ready' : 'status-pill--muted'}`}>
            {chartCalculation.calculated ? (isThai ? 'คำนวณแล้ว' : 'Calculated') : isThai ? 'ไม่พร้อมใช้งาน' : 'Unavailable'}
          </span>
        </div>

        <div className="calculation-summary-grid">
          <MetricCard label={isThai ? 'ราศีอาทิตย์ตะวันตก' : 'Western Sun Sign'} value={symbolic.westernSunSign} detail={isThai ? 'Tropical จากวันเกิด' : 'Tropical, date-derived'} />
          <MetricCard label={isThai ? 'ราศีอาทิตย์ไทย' : 'Thai Solar Sign'} value={symbolic.thaiSolarSign} detail={isThai ? 'Sidereal แบบ Lahiri' : 'Sidereal, Lahiri-style'} />
          <MetricCard label={isThai ? 'ลัคนาตะวันตก' : 'Western Ascendant'} value={symbolic.westernAscendant} detail="Tropical" />
          <MetricCard label={isThai ? 'ลัคนาแบบไทย' : 'Thai-style Lakkana'} value={symbolic.thaiLakkana} detail="Sidereal, Lahiri" />
          <MetricCard label={isThai ? 'ปีนักษัตรจีน' : 'Chinese Zodiac Year'} value={symbolic.chineseZodiac} detail={isThai ? 'ชั้นปีเกิด' : 'Birth year layer'} />
        </div>

        <details className="report-details">
          <summary>{isThai ? 'ดูรายละเอียดการคำนวณ' : 'View calculation details'}</summary>
          <dl className="metadata-grid">
            <MetaItem label={isThai ? 'วันเกิด' : 'Birth date'} value={isThai ? displayReport.inputSummary[0] : chartCalculation.interpretedBirthDate} />
            <MetaItem label={isThai ? 'เวลาเกิดตามท้องถิ่น' : 'Local birth time'} value={chartCalculation.localBirthTime} />
            <MetaItem label={isThai ? 'เขตเวลา' : 'Timezone'} value={chartCalculation.timezone} />
            <MetaItem label={isThai ? 'การแปลงเป็น UTC' : 'UTC conversion'} value={symbolic.utcConversion} />
            <MetaItem label={isThai ? 'ละติจูด / ลองจิจูด' : 'Latitude / longitude'} value={`${chartCalculation.latitude} / ${chartCalculation.longitude}`} />
            <MetaItem
              label={isThai ? 'วิธีราศีอาทิตย์ตะวันตก' : 'Western Sun method'}
              value={
                isThai
                  ? 'คำนวณราศีอาทิตย์แบบ Tropical จากวันเกิด โดยวันที่ภายในยังเป็น CE YYYY-MM-DD'
                  : 'Tropical Sun sign derived deterministically from birth date.'
              }
            />
            <MetaItem
              label={isThai ? 'วิธีราศีอาทิตย์ไทย' : 'Thai solar method'}
              value={
                isThai
                  ? 'แสดงเป็นชั้น Sidereal / Nirayana แบบประมาณตาม Lahiri เพื่อการสะท้อน'
                  : 'Sidereal / Nirayana solar sign shown as a Lahiri-style date approximation for reflection.'
              }
            />
            <MetaItem label={isThai ? 'วิธี Western Ascendant' : 'Western method'} value={chartCalculation.methodMetadata.westernMethod} />
            <MetaItem label={isThai ? 'วิธีลัคนาไทย' : 'Thai method'} value={chartCalculation.methodMetadata.thaiMethod} />
            <MetaItem
              label={isThai ? 'Tropical กับ Sidereal' : 'Tropical vs sidereal'}
              value={
                isThai
                  ? 'Western Sun และ Western Ascendant เป็น Tropical ส่วนราศีอาทิตย์ไทยและลัคนาไทยเป็น Sidereal / Nirayana'
                  : 'Western Sun and Western Ascendant are tropical. Thai solar sign and Thai Lakkana are sidereal / Nirayana layers.'
              }
            />
            <MetaItem label={isThai ? 'Lahiri ayanamsha' : 'Lahiri ayanamsha'} value={chartCalculation.methodMetadata.ayanamsha} />
            <MetaItem
              label={isThai ? 'สถานะผลลัพธ์' : 'Result status'}
              value={
                chartCalculation.calculated
                  ? isThai
                    ? `คำนวณด้วยโค้ดแบบกำหนดแน่นอน ${chartCalculation.methodMetadata.calculationSource}`
                    : `Deterministic calculation. ${chartCalculation.methodMetadata.calculationSource}`
                  : isThai
                    ? 'ไม่พร้อมใช้งานสำหรับข้อมูลนี้'
                    : chartCalculation.unavailableReason || 'Unavailable for this profile.'
              }
            />
          </dl>
        </details>
      </SoftCard>

      <SoftCard accent="lavender" className="report-card report-card--input">
        <h3 className="report__section-title">{isThai ? '1. สรุปข้อมูลที่ใช้' : '1. Input Summary'}</h3>
        <ul className="report__list">
          {displayReport.inputSummary.map((line, i) => (
            <li key={i}>{line}</li>
          ))}
        </ul>
      </SoftCard>

      <SoftCard accent="cream" className="report-card report-card--read">
        <h3 className="report__section-title">{isThai ? '2. ชั้นสัญลักษณ์ที่ใช้' : '2. Symbolic Layers'}</h3>
        <div className="reflection-chip-row reflection-chip-row--section">
          <span className="reflection-chip">{isThai ? 'ราศีอาทิตย์ตะวันตก' : 'Western Sun'}: {symbolic.westernSunSign} - Tropical</span>
          <span className="reflection-chip">{isThai ? 'ราศีอาทิตย์ไทย' : 'Thai Solar Sign'}: {symbolic.thaiSolarSign} - Sidereal, Lahiri-style</span>
          <span className="reflection-chip">{isThai ? 'ลัคนาตะวันตก' : 'Western Ascendant'}: {symbolic.westernAscendant} - Tropical</span>
          <span className="reflection-chip">{isThai ? 'ลัคนาไทย' : 'Thai Lakkana'}: {symbolic.thaiLakkana} - Sidereal, Lahiri</span>
          <span className="reflection-chip">{isThai ? 'ปีนักษัตรจีน' : 'Chinese Zodiac Year'}: {symbolic.chineseZodiac}</span>
          <span className="reflection-chip">
            {isThai ? 'เลนส์อาชีพ: ภพที่ 10' : 'Career Lens'} - {isThai ? 'บทบาทสาธารณะและทิศทางระยะยาว' : houseTen.label}
          </span>
        </div>
        <p>{displayReport.whatWeCanRead}</p>
        <p>{displayReport.sunSignLayer.description}</p>
        {displayReport.thaiLakkanaLayer && <p>{displayReport.thaiLakkanaLayer.description}</p>}
      </SoftCard>

      <SoftCard accent="sage" className="report-card report-card--archetype">
        <h3 className="report__section-title">{isThai ? '3. รูปแบบพลังงานหลักในการทำงาน' : '3. Core Work Archetype'}</h3>
        <p className="report__archetype-title">{displayReport.coreArchetype.title}</p>
        <p>{displayReport.coreArchetype.description}</p>
      </SoftCard>

      <SoftCard accent="blue" className="report-card report-card--pattern">
        <h3 className="report__section-title">{isThai ? '4. การสะท้อนรูปแบบอาชีพ' : '4. Career Pattern Reflection'}</h3>
        <p>{displayReport.careerPattern}</p>
      </SoftCard>

      <SoftCard accent="cream" className="report-card report-card--strengths">
        <h3 className="report__section-title">{isThai ? '5. จุดแข็งและจุดที่ควรระวัง' : '5. Strengths and Blind Spots'}</h3>
        <div className="report__two-col">
          <div>
            <h4 className="report__subheading">{isThai ? 'จุดแข็ง' : 'Strengths'}</h4>
            <ul className="report__list">
              {displayReport.strengths.map((s, i) => (
                <li key={i}>{s}</li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="report__subheading">{isThai ? 'จุดที่ควรระวัง' : 'Blind Spots'}</h4>
            <ul className="report__list">
              {displayReport.blindSpots.map((b, i) => (
                <li key={i}>{b}</li>
              ))}
            </ul>
          </div>
        </div>
      </SoftCard>

      <SoftCard accent="sage" className="report-card report-card--steps">
        <h3 className="report__section-title">{isThai ? '6. ก้าวต่อไปอย่างอ่อนโยน' : '6. Gentle Next Steps'}</h3>
        <ul className="report__list">
          {displayReport.nextSteps.map((step, i) => (
            <li key={i}>{step}</li>
          ))}
        </ul>
      </SoftCard>

      <SoftCard accent="beige" className="report-card report-card--closing">
        <h3 className="report__section-title">{isThai ? '7. ข้อความปิดท้าย' : '7. Closing Reflection'}</h3>
        <p className="report__disclaimer">{displayReport.disclaimer}</p>
      </SoftCard>

      <div className="report__actions">
        <PrimaryButton variant="secondary" onClick={onAskAnother}>
          {isThai ? 'ถามอีกคำถาม' : 'Ask Another Question'}
        </PrimaryButton>
        <PrimaryButton variant="ghost" onClick={onStartOver}>
          {isThai ? 'เริ่มใหม่' : 'Start Over'}
        </PrimaryButton>
      </div>

      <FeedbackSection language={language} reportType="career-reflection" questionTheme={displayReport.questionTheme} />
    </div>
  );
}

function buildThaiReportView(
  report: ReportData,
  profile: BirthProfileInput,
  chartCalculation: ChartCalculation,
  question: string,
): ReportData {
  const interpreted = interpretBirthDate(profile.dateRaw, profile.calendarType);
  if (!interpreted) return report;

  const westernSunSign = getWesternSunSign(interpreted.month, interpreted.day);
  const thaiSolarSign = getThaiSolarSign(interpreted.month, interpreted.day);
  const chineseZodiac = getChineseZodiac(interpreted.ceYear);
  const westernAscendant = chartCalculation.westernAscendant;
  const thaiLakkana = chartCalculation.thaiLakkana;
  const westernSunName = translateWesternSign(westernSunSign);
  const ascendantName = westernAscendant ? translateWesternSign(westernAscendant.sign) : 'ยังไม่พร้อมใช้งาน';
  const chineseName = translateChineseZodiac(chineseZodiac);
  const originalQuestion = question.trim() || 'ไม่ได้ระบุคำถาม';

  const inputSummary = [
    `วันเกิดที่ใช้คำนวณ: ${formatThaiBirthDate(interpreted)} (${interpreted.ceYear} CE).`,
    `วันที่ภายในระบบ: ${profile.dateRaw} (รูปแบบ CE YYYY-MM-DD).`,
    `เวลาเกิด: ${profile.birthTimeKnown && profile.birthTime ? profile.birthTime : 'ไม่ได้ระบุ - ระบบไม่เดาเวลาเกิด'}.`,
    `สถานที่เกิด: ${profile.birthPlace || 'ไม่ได้ระบุ'}.`,
    `เขตเวลา: ${chartCalculation.timezone}.`,
    `ละติจูด / ลองจิจูด: ${chartCalculation.latitude} / ${chartCalculation.longitude}.`,
    `ราศีอาทิตย์ตะวันตก (Tropical): ${westernSunName}.`,
    `ราศีอาทิตย์ไทย (Sidereal / Nirayana): ${formatThaiSolarSign(thaiSolarSign)}.`,
    `ลัคนาตะวันตก (Western Ascendant, Tropical): ${westernAscendant ? formatPoint(translateWesternSign(westernAscendant.sign), westernAscendant.degree) : 'ไม่พร้อมใช้งาน - ระบบไม่เดา'}.`,
    `ลัคนาไทย (Sidereal, Lahiri): ${
      thaiLakkana ? `${formatThaiSign(thaiLakkana.sign)} ${formatDegree(thaiLakkana.degree)}` : 'ไม่พร้อมใช้งาน - ระบบไม่เดา'
    }.`,
    `ปีนักษัตรจีน: ${chineseName}.`,
    `คำถามเรื่องงานที่สะท้อน: "${originalQuestion}".`,
    `ธีมคำถาม: ${translateTheme(report.questionTheme)}.`,
  ];

  const whatWeCanRead = westernAscendant
    ? `บทสะท้อนนี้ใช้ราศีอาทิตย์ตะวันตก ${westernSunName} เพื่อมองแรงขับภายในในการทำงาน\n\nปีนักษัตรจีน ${chineseName} ช่วยเพิ่มชั้นเรื่องจังหวะและวิธีรับมือกับสถานการณ์ ส่วนลัคนาตะวันตก ${ascendantName} ช่วยสะท้อนสไตล์ที่คุณมักนำเข้าสู่พื้นที่งาน\n\nเมื่อนำชั้นเหล่านี้มาวางร่วมกัน คุณจะเห็นรูปแบบการทำงาน จุดแข็ง และก้าวต่อไปที่อาจเหมาะกับคุณมากขึ้น`
    : `บทสะท้อนนี้ใช้ราศีอาทิตย์ตะวันตก ${westernSunName} และปีนักษัตรจีน ${chineseName} เพื่อมองแรงขับ รูปแบบการทำงาน และคำถามเรื่องงานของคุณ\n\nสิ่งที่ควรใช้ร่วมกับบทสะท้อนนี้ คือประสบการณ์จริง ความรู้สึกของคุณ และข้อมูลจากสถานการณ์ปัจจุบัน`;

  const sunSignLayer = {
    title: `ราศีอาทิตย์ตะวันตก (Tropical): ${westernSunName}`,
    description: `${describeSunSignThai(westernSunSign)}\n\nราศีอาทิตย์ไทยแสดงแยกเป็น ${formatThaiSolarSign(thaiSolarSign)} ในระบบ Sidereal / Nirayana เพื่อให้เห็นความต่างของแต่ละชั้นอย่างชัดเจน`,
  };

  const coreArchetype = westernAscendant
    ? {
        title: `${translateSunTitle(westernSunSign)} กับลัคนา ${ascendantName}`,
        description: `${describeSunSignThai(westernSunSign)}\n\n${describeAscendantThai(westernAscendant.sign)}\n\nในรายงานนี้ ราศีอาทิตย์สะท้อนแรงขับภายใน ส่วนลัคนาตะวันตกสะท้อนสไตล์ที่คุณมักนำเข้าสู่สถานการณ์งาน`,
      }
    : {
        title: `${translateSunTitle(westernSunSign)} กับปีนักษัตร ${chineseName}`,
        description: `${describeSunSignThai(westernSunSign)}\n\nเพราะยังคำนวณลัคนาไม่ได้ แกนการอ่านจึงอิงราศีอาทิตย์ ปีนักษัตรจีน และธีมคำถามเรื่องงานแทน`,
      };

  const thaiLakkanaLayer = thaiLakkana
    ? {
        title: `${formatThaiSign(thaiLakkana.sign)} ${formatDegree(thaiLakkana.degree)}`,
        description:
          'ลัคนาไทยเป็นชั้นสัญลักษณ์แบบ Sidereal / Nirayana โดยใช้ Lahiri ayanamsha\n\nชั้นนี้แสดงแยกจากลัคนาตะวันตกแบบ Tropical เพื่อให้การอ่านชัดและไม่ปะปนกัน',
      }
    : undefined;

  const careerPattern = `เลนส์ภพที่ 10 ชวนให้คุณมองเรื่องบทบาทในงาน ความรับผิดชอบ และทิศทางระยะยาวของตัวเอง คำถามนี้อาจไม่ได้ชวนให้หาคำตอบทันที แต่อาจชวนให้ค่อย ๆ ดูว่างานแบบไหนทำให้คุณรู้สึกมีความหมายมากขึ้น\n\nราศีอาทิตย์ตะวันตก ${westernSunName} สะท้อนแรงขับภายในที่อยากนำมาใช้กับงาน ส่วน${
    westernAscendant
      ? `ลัคนาตะวันตก ${ascendantName} ช่วยให้เห็นสไตล์ที่คุณมักใช้เมื่อต้องเข้าไปอยู่ในสถานการณ์งานจริง`
      : `ในครั้งนี้แกนการอ่านจะเน้นราศีอาทิตย์ ปีนักษัตร และธีมคำถามเรื่องงานของคุณ`
  }\n\nก้าวที่เหมาะในตอนนี้อาจไม่ใช่การโทษตัวเอง แต่คือการปรับวิธีมองงานให้ชัดขึ้นทีละนิด เช่น เลือกตำแหน่งที่สอดคล้องกับคุณค่าของคุณมากขึ้น ขอความคิดเห็นจากคนที่ไว้ใจได้ หรือทดลองสมัครงานในกลุ่มที่ต่างจากเดิมเล็กน้อย`;

  return {
    ...report,
    inputSummary,
    questionTheme: translateTheme(report.questionTheme),
    whatWeCanRead,
    whatWeCannotConfirm: [],
    sunSignLayer,
    coreArchetype,
    thaiLakkanaLayer,
    careerPattern,
    strengths: [
      describeSunStrengthThai(westernSunSign),
      `ใช้ประสบการณ์เดิม ความสัมพันธ์ และจังหวะการทำงานมาประคองสถานการณ์ได้ดี (${chineseName})`,
      'ค่อย ๆ สร้างทักษะ ความมั่นคง หรือความชัดเจนจากหลักฐานเล็ก ๆ ในชีวิตจริงได้',
    ],
    blindSpots: [
      describeSunBlindSpotThai(westernSunSign),
      'อาจเผลอใช้สัญลักษณ์เป็นคำตัดสินตัวเอง แทนที่จะใช้เป็นคำถามเพื่อสังเกตใจ',
      'เมื่อกังวลเรื่องงาน อาจลืมดูข้อมูลจริง เช่น เวลา พลังงาน การสนับสนุน หรือขอบเขตที่ต้องคุยให้ชัด',
    ],
    nextSteps: [
      `สัปดาห์นี้ลองจดหนึ่งเหตุการณ์ที่พลังแบบ ${westernSunName} ช่วยคุณในงานหรือการเรียนรู้`,
      'แยกคำถามเดิมออกเป็นสองช่อง: สิ่งที่รู้แล้ว และสิ่งที่ยังต้องหาข้อมูลเพิ่ม',
      'เลือกหนึ่งก้าวเล็กที่ควบคุมได้ เช่น ขอความคิดเห็น จัดพอร์ต ปรับเรซูเม่ หรือฝึกทักษะหนึ่งครั้ง',
      'กลับมาอ่านรายงานนี้เหมือนเพื่อนช่วยถาม แล้วเลือกก้าวที่เข้ากับชีวิตจริงของคุณที่สุด',
    ],
    disclaimer:
      'บทสะท้อนนี้ออกแบบมาเพื่อช่วยให้คุณเข้าใจตัวเองและมองทางเลือกได้ชัดขึ้น ไม่ใช่คำแนะนำทางการแพทย์ กฎหมาย การเงิน หรือการดูแลภาวะฉุกเฉิน',
  };
}

function MetricCard({ label, value, detail }: { label: string; value: string; detail: string }) {
  return (
    <div className="metric-card">
      <span>{label}</span>
      <strong>{value}</strong>
      <small>{detail}</small>
    </div>
  );
}

function MetaItem({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt>{label}</dt>
      <dd>{value}</dd>
    </div>
  );
}

function buildSymbolicDisplay(profile: BirthProfileInput, chartCalculation: ChartCalculation, language: Language) {
  const isThai = language === 'th';
  const interpreted = interpretBirthDate(profile.dateRaw, profile.calendarType);
  const zodiac = interpreted
    ? isThai
      ? `${translateChineseElement(getChineseElement(interpreted.ceYear))} ${translateChineseZodiac(getChineseZodiac(interpreted.ceYear))}`
      : `${getChineseElement(interpreted.ceYear)} ${getChineseZodiac(interpreted.ceYear)}`
    : isThai
      ? 'ยังไม่พร้อมใช้งาน'
      : 'Unavailable';
  const westernSunSign = interpreted
    ? isThai
      ? translateWesternSign(getWesternSunSign(interpreted.month, interpreted.day))
      : getWesternSunSign(interpreted.month, interpreted.day)
    : isThai
      ? 'ยังไม่พร้อมใช้งาน'
      : 'Unavailable';
  const thaiSolarSign = interpreted ? formatThaiSolarSign(getThaiSolarSign(interpreted.month, interpreted.day)) : 'Unavailable';
  const utcConversion =
    profile.birthTime && profile.timezoneOffsetHours
      ? `${profile.birthTime} ${chartCalculation.timezone} -> UTC${formatSignedOffset(Number(profile.timezoneOffsetHours))}`
      : 'Unavailable';

  return {
    westernSunSign,
    thaiSolarSign,
    westernAscendant: chartCalculation.westernAscendant
      ? isThai
        ? formatPoint(translateWesternSign(chartCalculation.westernAscendant.sign), chartCalculation.westernAscendant.degree)
        : formatPoint(chartCalculation.westernAscendant.sign, chartCalculation.westernAscendant.degree)
      : isThai
        ? 'ยังไม่พร้อมใช้งาน'
        : 'Unavailable',
    thaiLakkana: chartCalculation.thaiLakkana
      ? `${formatThaiSign(chartCalculation.thaiLakkana.sign)} ${formatDegree(chartCalculation.thaiLakkana.degree)}`
      : isThai
        ? 'ยังไม่พร้อมใช้งาน'
        : 'Unavailable',
    chineseZodiac: zodiac,
    utcConversion,
  };
}

function formatPoint(sign: string, degree: number) {
  return `${sign} ${formatDegree(degree)}`;
}

function formatDegree(degree: number) {
  return `${degree.toFixed(2)}°`;
}

function formatThaiSign(sign: string) {
  const thaiNames: Record<string, string> = {
    Mesha: 'เมษ',
    Vrishabha: 'พฤษภ',
    Mithuna: 'มิถุน',
    Karka: 'กรกฎ',
    Simha: 'สิงห์',
    Kanya: 'กันย์',
    Tula: 'ตุล',
    Vrischika: 'พิจิก',
    Dhanu: 'ธนู',
    Makara: 'มังกร',
    Kumbha: 'กุมภ์',
    Meena: 'มีน',
  };
  return thaiNames[sign] ? `${sign} / ${thaiNames[sign]}` : sign;
}

function formatThaiBirthDate(interpretedDate: NonNullable<ReturnType<typeof interpretBirthDate>>) {
  const thaiMonths = [
    'มกราคม',
    'กุมภาพันธ์',
    'มีนาคม',
    'เมษายน',
    'พฤษภาคม',
    'มิถุนายน',
    'กรกฎาคม',
    'สิงหาคม',
    'กันยายน',
    'ตุลาคม',
    'พฤศจิกายน',
    'ธันวาคม',
  ];
  return `${interpretedDate.day} ${thaiMonths[interpretedDate.month - 1]} ${interpretedDate.ceYear + 543}`;
}

function translateTheme(theme: string) {
  const themes: Record<string, string> = {
    'Direction and fit': 'ทิศทางและความเหมาะสม',
    'Confidence and visibility': 'ความมั่นใจและการถูกมองเห็น',
    'Workplace tension': 'ความตึงเครียดในที่ทำงาน',
    'Transition and choice': 'การเปลี่ยนผ่านและการเลือก',
    'Growth and mastery': 'การเติบโตและความชำนาญ',
    'Timing and readiness': 'จังหวะเวลาและความพร้อม',
  };
  return themes[theme] ?? theme;
}

function translateWesternSign(sign: string) {
  const signs: Record<string, string> = {
    Aries: 'เมษ / Aries',
    Taurus: 'พฤษภ / Taurus',
    Gemini: 'เมถุน / Gemini',
    Cancer: 'กรกฎ / Cancer',
    Leo: 'สิงห์ / Leo',
    Virgo: 'กันย์ / Virgo',
    Libra: 'ตุล / Libra',
    Scorpio: 'พิจิก / Scorpio',
    Sagittarius: 'ธนู / Sagittarius',
    Capricorn: 'มังกร / Capricorn',
    Aquarius: 'กุมภ์ / Aquarius',
    Pisces: 'มีน / Pisces',
  };
  return signs[sign] ?? sign;
}

function translateChineseZodiac(sign: string) {
  const animals: Record<string, string> = {
    Rat: 'ปีชวด / Rat',
    Ox: 'ปีฉลู / Ox',
    Tiger: 'ปีขาล / Tiger',
    Rabbit: 'ปีเถาะ / Rabbit',
    Dragon: 'ปีมะโรง / Dragon',
    Snake: 'ปีมะเส็ง / Snake',
    Horse: 'ปีมะเมีย / Horse',
    Goat: 'ปีมะแม / Goat',
    Monkey: 'ปีวอก / Monkey',
    Rooster: 'ปีระกา / Rooster',
    Dog: 'ปีจอ / Dog',
    Pig: 'ปีกุน / Pig',
  };
  return animals[sign] ?? sign;
}

function translateChineseElement(element: string) {
  const elements: Record<string, string> = {
    Wood: 'ธาตุไม้',
    Fire: 'ธาตุไฟ',
    Earth: 'ธาตุดิน',
    Metal: 'ธาตุทอง',
    Water: 'ธาตุน้ำ',
  };
  return elements[element] ?? element;
}

function translateSunTitle(sign: string) {
  const titles: Record<string, string> = {
    Aries: 'ผู้เริ่มต้นอย่างกล้าหาญ',
    Taurus: 'ผู้สร้างความมั่นคง',
    Gemini: 'ผู้เชื่อมโยงความคิด',
    Cancer: 'ผู้ดูแลพื้นที่ปลอดภัย',
    Leo: 'ผู้สร้างสรรค์ที่อบอุ่น',
    Virgo: 'ผู้ปรับปรุงอย่างเป็นระบบ',
    Libra: 'ผู้สร้างสมดุลในความสัมพันธ์',
    Scorpio: 'ผู้มองลึกและเปลี่ยนผ่าน',
    Sagittarius: 'ผู้แสวงหาความหมาย',
    Capricorn: 'ผู้สร้างโครงสร้างระยะยาว',
    Aquarius: 'ผู้คิดเชิงระบบเพื่ออนาคต',
    Pisces: 'ผู้สังเคราะห์ด้วยสัญชาตญาณ',
  };
  return titles[sign] ?? sign;
}

function describeSunSignThai(sign: string) {
  const descriptions: Record<string, string> = {
    Aries: 'ราศีอาทิตย์เมษชวนมองแรงขับในการเริ่ม ลงมือ และตัดสินใจเมื่อสถานการณ์งานต้องการพลัง',
    Taurus: 'ราศีอาทิตย์พฤษภชวนมองแรงขับในการสร้างสิ่งที่มั่นคง จับต้องได้ และรักษาคุณภาพระยะยาว',
    Gemini: 'ราศีอาทิตย์เมถุนชวนมองแรงขับในการเรียนรู้ เชื่อมโยงข้อมูล และทำให้ความคิดสื่อสารกันได้',
    Cancer: 'ราศีอาทิตย์กรกฎชวนมองแรงขับในการดูแลความรู้สึก ความต่อเนื่อง และพื้นที่ปลอดภัยในการทำงาน',
    Leo: 'ราศีอาทิตย์สิงห์ชวนมองแรงขับในการแสดงออก สร้างแรงบันดาลใจ และทำให้งานมีชีวิตชีวา',
    Virgo: 'ราศีอาทิตย์กันย์ชวนมองแรงขับในการปรับปรุงระบบ แก้ปัญหา และทำให้งานมีประโยชน์จริง',
    Libra: 'ราศีอาทิตย์ตุลชวนมองแรงขับในการสร้างสมดุล ความยุติธรรม และการร่วมมือที่เคารพกัน',
    Scorpio: 'ราศีอาทิตย์พิจิกชวนมองแรงขับในการเข้าใจสิ่งที่อยู่ใต้ผิวหน้าและเปลี่ยนสิ่งที่ไม่จริงใจ',
    Sagittarius: 'ราศีอาทิตย์ธนูชวนมองแรงขับในการเติบโต เรียนรู้ สอน และเชื่อมงานกับภาพใหญ่',
    Capricorn: 'ราศีอาทิตย์มังกรชวนมองแรงขับในการสร้างความน่าเชื่อถือ โครงสร้าง และผลงานระยะยาว',
    Aquarius: 'ราศีอาทิตย์กุมภ์ชวนมองแรงขับในการตั้งคำถามกับระบบเดิมและสร้างพื้นที่ให้ความคิดใหม่',
    Pisces: 'ราศีอาทิตย์มีนชวนมองแรงขับในการรับรู้บรรยากาศ จินตนาการ และนำความเมตตามาสู่งาน',
  };
  return descriptions[sign] ?? 'ราศีอาทิตย์ชวนมองแรงขับภายในที่ส่งผลต่อวิธีทำงานของคุณ';
}

function describeAscendantThai(sign: string) {
  const descriptions: Record<string, string> = {
    Aries: 'ลัคนาเมษสะท้อนสไตล์การเข้าสู่งานอย่างตรงและรวดเร็ว',
    Taurus: 'ลัคนาพฤษภสะท้อนสไตล์การเข้าสู่งานอย่างมั่นคงและเป็นรูปธรรม',
    Gemini: 'ลัคนาเมถุนสะท้อนสไตล์การเข้าสู่งานผ่านการสื่อสารและความอยากรู้อยากเห็น',
    Cancer: 'ลัคนากรกฎสะท้อนสไตล์การเข้าสู่งานด้วยความเอาใจใส่และการอ่านอารมณ์ทีม',
    Leo: 'ลัคนาสิงห์สะท้อนสไตล์การเข้าสู่งานด้วยความอบอุ่น ความมั่นใจ และการมองเห็นได้',
    Virgo: 'ลัคนากันย์สะท้อนสไตล์การเข้าสู่งานผ่านรายละเอียด ความรอบคอบ และการช่วยให้ดีขึ้น',
    Libra: 'ลัคนาตุลสะท้อนสไตล์การเข้าสู่งานผ่านความสัมพันธ์ ความสมดุล และการเจรจา',
    Scorpio: 'ลัคนาพิจิกสะท้อนสไตล์การเข้าสู่งานอย่างลึกซึ้ง ระวังตัว และจริงจังกับความไว้ใจ',
    Sagittarius: 'ลัคนาธนูสะท้อนสไตล์การเข้าสู่งานด้วยภาพใหญ่ ความหวัง และความต้องการพื้นที่',
    Capricorn: 'ลัคนามังกรสะท้อนสไตล์การเข้าสู่งานอย่างมีวินัย รับผิดชอบ และมองระยะยาว',
    Aquarius: 'ลัคนากุมภ์สะท้อนสไตล์การเข้าสู่งานอย่างเป็นอิสระ แปลกใหม่ และคิดเชิงระบบ',
    Pisces: 'ลัคนามีนสะท้อนสไตล์การเข้าสู่งานอย่างยืดหยุ่น อ่อนไหวต่อบรรยากาศ และมีจินตนาการ',
  };
  return descriptions[sign] ?? 'ลัคนาสะท้อนสไตล์ที่คุณนำเข้าสู่สถานการณ์งาน';
}

function describeSunStrengthThai(sign: string) {
  const strengths: Record<string, string> = {
    Aries: 'กล้าเริ่มก่อน และช่วยให้งานที่นิ่งอยู่กลับมาเคลื่อนไหว',
    Taurus: 'รักษาคุณภาพ ความสม่ำเสมอ และความน่าเชื่อถือได้ดี',
    Gemini: 'เชื่อมโยงข้อมูลเก่ง และทำให้เรื่องซับซ้อนคุยกันง่ายขึ้น',
    Cancer: 'อ่านความต้องการของทีมได้ไว และใส่ใจบริบทของคนรอบตัว',
    Leo: 'เติมพลัง ความอบอุ่น และความหมายให้กับงานที่ทำ',
    Virgo: 'มองเห็นรายละเอียดเล็ก ๆ ที่ช่วยลดปัญหาในอนาคต',
    Libra: 'สร้างบทสนทนาที่รักษาทั้งความสัมพันธ์และความยุติธรรม',
    Scorpio: 'มองเห็นสิ่งที่อยู่ใต้ผิวหน้า และอยู่กับงานซับซ้อนได้',
    Sagittarius: 'ช่วยยกมุมมองให้กว้างขึ้น และเชื่อมงานกับความหมายที่ใหญ่กว่า',
    Capricorn: 'วางโครงสร้าง รับผิดชอบ และค่อย ๆ สร้างผลลัพธ์ระยะยาว',
    Aquarius: 'เห็นระบบใหม่ ๆ และกล้าตั้งคำถามกับวิธีเดิมอย่างสร้างสรรค์',
    Pisces: 'รับรู้สัญญาณละเอียด และปรับตัวกับเส้นทางที่ยังไม่ชัดได้ดี',
  };
  return strengths[sign] ?? 'สังเกตแรงขับภายในที่ช่วยให้งานเดินหน้าได้';
}

function describeSunBlindSpotThai(sign: string) {
  const blindSpots: Record<string, string> = {
    Aries: 'อาจรีบไปข้างหน้าจนพลาดเสียงเบา ๆ หรือข้อมูลที่ต้องรอ',
    Taurus: 'อาจยึดวิธีเดิมนานเกินไป แม้สถานการณ์เริ่มเปลี่ยนแล้ว',
    Gemini: 'อาจกระจายความสนใจมากจนยากจะลงลึกกับเรื่องสำคัญ',
    Cancer: 'อาจแบกอารมณ์ของทีมเหมือนเป็นหน้าที่ของตัวเองคนเดียว',
    Leo: 'อาจผูกความมั่นใจไว้กับคำชม หรือการถูกมองเห็นมากเกินไป',
    Virgo: 'อาจแก้ไขตัวเองมากจนลืมเห็นคุณค่าที่มีอยู่แล้ว',
    Libra: 'อาจรีบทำให้บรรยากาศราบรื่น ก่อนพูดประเด็นจริงที่ควรถูกพูด',
    Scorpio: 'อาจปกป้องตัวเองมากจนพันธมิตรที่ดีเข้าใกล้ได้ยาก',
    Sagittarius: 'อาจมองภาพใหญ่จนข้ามรายละเอียดที่จำเป็นในตอนนี้',
    Capricorn: 'อาจวัดคุณค่าตัวเองจากผลลัพธ์ ตำแหน่ง หรือความก้าวหน้าเพียงอย่างเดียว',
    Aquarius: 'อาจถอยไปอยู่กับเหตุผลมากเกินไป เมื่อสถานการณ์ต้องการความรู้สึกด้วย',
    Pisces: 'อาจแยกขอบเขตความต้องการของตัวเองออกจากอารมณ์รอบตัวได้ยาก',
  };
  return blindSpots[sign] ?? 'อย่าให้สัญลักษณ์แทนที่ข้อมูลจริงและการเลือกของคุณ';
}

function getChineseElement(ceYear: number) {
  const elements = ['Wood', 'Fire', 'Earth', 'Metal', 'Water'];
  const stemIndex = ((ceYear - 4) % 10 + 10) % 10;
  return elements[Math.floor(stemIndex / 2)];
}

function formatSignedOffset(offset: number) {
  if (!Number.isFinite(offset)) return '';
  return offset >= 0 ? `+${offset}` : String(offset);
}
