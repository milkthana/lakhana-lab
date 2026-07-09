import { SoftCard } from './SoftCard';
import type { Language } from '../types';

export function GeneratingState({ language }: { language: Language }) {
  const isThai = language === 'th';

  return (
    <div className="step">
      <SoftCard accent="sage" className="generating">
        <div className="generating__pulse" aria-hidden="true" />
        <h2 className="step__title">{isThai ? 'กำลังเรียบเรียงการสะท้อนของคุณ' : 'Composing Your Reflection'}</h2>
        <p className="step__subtitle">
          {isThai
            ? 'Lakhana Lab กำลังเชื่อมข้อมูลเกิด ธีมคำถาม และขอบเขตความปลอดภัย ก่อนแสดงรายงาน'
            : 'Lakhana Lab is matching your birth profile, question theme, and safety boundaries before showing the report.'}
        </p>
      </SoftCard>
    </div>
  );
}
