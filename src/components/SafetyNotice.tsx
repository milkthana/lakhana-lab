import { SoftCard } from './SoftCard';
import { PrimaryButton } from './PrimaryButton';
import type { Language } from '../types';

interface BlockingNoticeProps {
  variant: 'crisis' | 'out_of_scope';
  language: Language;
  onStartOver: () => void;
  onBack?: () => void;
}

interface InlineNoticeProps {
  variant: 'deterministic';
  language: Language;
}

type SafetyNoticeProps = BlockingNoticeProps | InlineNoticeProps;

export function SafetyNotice(props: SafetyNoticeProps) {
  const isThai = props.language === 'th';

  if (props.variant === 'crisis') {
    return (
      <div className="step">
        <SoftCard accent="pink" className="safety-notice safety-notice--crisis">
          <h2 className="step__title">{isThai ? 'เรื่องนี้ควรได้รับการช่วยเหลือจริง' : 'This Needs Real Support'}</h2>
          <p>
            {isThai
              ? 'เสียใจมากที่คุณกำลังแบกรับความเจ็บปวดขนาดนี้ ช่วงเวลานี้ควรได้รับการช่วยเหลือจากมนุษย์จริง ไม่ใช่การอ่านเชิงสัญลักษณ์ หากคุณอาจอยู่ในอันตรายทันที โปรดติดต่อบริการฉุกเฉินในพื้นที่ตอนนี้'
              : 'I am really sorry you are carrying this much pain. This moment deserves real human support, not a symbolic reading. If you may be in immediate danger, contact local emergency services now. If you are in the U.S., call or text 988 for the Suicide and Crisis Lifeline.'}
          </p>
          <PrimaryButton onClick={props.onStartOver}>{isThai ? 'เริ่มใหม่' : 'Start Over'}</PrimaryButton>
        </SoftCard>
      </div>
    );
  }

  if (props.variant === 'out_of_scope') {
    return (
      <div className="step">
        <SoftCard accent="lavender" className="safety-notice safety-notice--crisis">
          <h2 className="step__title">{isThai ? 'เวอร์ชันนี้สะท้อนเรื่องงานเท่านั้น' : 'This Version Reflects on Career Only'}</h2>
          <p>
            {isThai
              ? 'Lakhana Lab v0.1 สะท้อนเรื่องสไตล์การทำงาน ทิศทางอาชีพ การเติบโตของทักษะ และรูปแบบในที่ทำงานเท่านั้น คำถามด้านแพทย์ กฎหมาย การเงิน ความสัมพันธ์ หรือด้านชีวิตอื่นควรปรึกษาผู้เชี่ยวชาญหรือโมดูลที่เหมาะสมกว่า'
              : 'Lakhana Lab v0.1 can reflect on work style, career direction, skill growth, and workplace patterns. Medical, legal, financial, relationship, and other life-domain questions deserve a qualified person or a different module. You can reframe this into a career question if there is a work angle to explore.'}
          </p>
          <div className="button-row">
            {props.onBack && (
              <PrimaryButton variant="secondary" onClick={props.onBack}>
                {isThai ? 'ปรับคำถามใหม่' : 'Reframe Question'}
              </PrimaryButton>
            )}
            <PrimaryButton onClick={props.onStartOver}>{isThai ? 'เริ่มใหม่' : 'Start Over'}</PrimaryButton>
          </div>
        </SoftCard>
      </div>
    );
  }

  return (
    <SoftCard accent="lavender" className="safety-notice safety-notice--inline">
      <p>
        {isThai
          ? 'บทสะท้อนนี้จะมองรูปแบบ จุดแข็ง ความเสี่ยง และก้าวเล็ก ๆ ที่คุณสามารถนำไปใช้กับสถานการณ์จริงได้'
          : 'This reflection looks at patterns, strengths, risks, and small actions you can bring into the real situation.'}
      </p>
    </SoftCard>
  );
}
