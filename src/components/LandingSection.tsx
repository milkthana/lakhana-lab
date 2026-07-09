import { PrimaryButton } from './PrimaryButton';
import type { Language } from '../types';

interface LandingSectionProps {
  language: Language;
  onStart: () => void;
}

export function LandingSection({ language, onStart }: LandingSectionProps) {
  const isThai = language === 'th';

  return (
    <section className="landing">
      <div className="landing__hero">
        <div className="landing__symbol" aria-hidden="true">
          *
        </div>
        <h1 className="landing__title">Lakhana Lab</h1>
        <p className="landing__tagline">
          {isThai
            ? 'พื้นที่สะท้อนตนเองอย่างอ่อนโยน ผ่านแรงบันดาลใจจากโหราศาสตร์ เพื่อการงาน การเติบโต และความเข้าใจตนเอง'
            : 'A gentle astrology-inspired reflection space for work, growth, and self-understanding.'}
        </p>
        <p className="landing__promise">
          {isThai
            ? 'Lakhana Lab ช่วยให้คุณสะท้อนรูปแบบการทำงาน จุดแข็ง จุดที่ควรระวัง และก้าวเล็ก ๆ ถัดไป ผ่านภาษาสัญลักษณ์ที่ได้รับแรงบันดาลใจจากโหราศาสตร์ เพื่อให้คุณมองตนเองและทางเลือกตรงหน้าชัดขึ้น'
            : 'Lakhana Lab helps you reflect on your work patterns, strengths, blind spots, and next gentle steps through symbolic astrology-inspired language, so you can understand yourself and your options with more clarity.'}
        </p>

        <div className="landing__features" aria-label={isThai ? 'คุณลักษณะของ Lakhana Lab' : 'Lakhana Lab qualities'}>
          <article className="feature-card feature-card--pink">
            <span className="feature-card__icon" aria-hidden="true">
              +
            </span>
            <h2>{isThai ? 'ปลอดภัยต่อความรู้สึก' : 'Emotionally Safe'}</h2>
            <p>
              {isThai
                ? 'ใช้ภาษาที่อ่อนโยน มีขอบเขตชัดเจน และให้พื้นที่กับประสบการณ์จริงของคุณ'
                : 'Built around gentle language, clear boundaries, and space for your lived experience.'}
            </p>
          </article>
          <article className="feature-card feature-card--sage">
            <span className="feature-card__icon" aria-hidden="true">
              *
            </span>
            <h2>{isThai ? 'ปัญญาเชิงสัญลักษณ์' : 'Symbolic Wisdom'}</h2>
            <p>
              {isThai
                ? 'ใช้ชั้นข้อมูลที่คำนวณได้เป็นคำชวนสะท้อน ไม่ใช่คำตัดสินชีวิต'
                : 'Uses calculated symbolic layers as prompts for reflection, not as verdicts.'}
            </p>
          </article>
        </div>

        <PrimaryButton className="landing__cta" onClick={onStart}>
          {isThai ? 'เริ่มสะท้อนเรื่องงาน' : 'Start a Career Reflection'}
        </PrimaryButton>
      </div>
    </section>
  );
}
