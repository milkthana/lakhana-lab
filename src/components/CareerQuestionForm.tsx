import { useState } from 'react';
import type { FormEvent } from 'react';
import { SoftCard } from './SoftCard';
import { PrimaryButton } from './PrimaryButton';
import type { Language } from '../types';

interface CareerQuestionFormProps {
  language: Language;
  onSubmit: (question: string) => void;
  onBack: () => void;
}

const EXAMPLE_QUESTIONS = [
  'What kind of work environment helps me grow?',
  'What strengths should I trust more in my career?',
  'Why do I feel stuck in my job search?',
  'How can I approach my next career step with more clarity?',
];

export function CareerQuestionForm({ language, onSubmit, onBack }: CareerQuestionFormProps) {
  const [question, setQuestion] = useState('');
  const [error, setError] = useState('');
  const isThai = language === 'th';

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!question.trim()) {
      setError(isThai ? 'โปรดพิมพ์คำถามเรื่องงานที่อยากสะท้อน' : 'Please share a work question you would like to reflect on.');
      return;
    }
    setError('');
    onSubmit(question.trim());
  }

  return (
    <div className="step">
      <button type="button" className="back-link" onClick={onBack}>
        {isThai ? 'ย้อนกลับ' : 'Back'}
      </button>
      <SoftCard accent="blue">
        <h2 className="step__title">{isThai ? 'คำถามเรื่องงานของคุณ' : 'Your Career Question'}</h2>
        <p className="step__subtitle">
          {isThai
            ? 'เวอร์ชันนี้เน้นเรื่องงาน ทิศทางอาชีพ การเติบโตของทักษะ และรูปแบบในที่ทำงาน'
            : 'Keep this version focused on work, career direction, skill growth, or workplace patterns.'}
        </p>

        <form className="form" onSubmit={handleSubmit}>
          <textarea
            className="form__textarea"
            placeholder={isThai ? 'ตอนนี้คุณอยากสะท้อนคำถามเรื่องงานอะไร?' : 'What work question are you reflecting on right now?'}
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            rows={4}
          />

          <div className="chip-row">
            {EXAMPLE_QUESTIONS.map((example) => (
              <button
                type="button"
                key={example}
                className={`chip ${question === example ? 'chip--active' : ''}`}
                onClick={() => {
                  setQuestion(example);
                  setError('');
                }}
              >
                {isThai ? translateExampleQuestion(example) : example}
              </button>
            ))}
          </div>

          {error && <p className="form__error">{error}</p>}

          <PrimaryButton type="submit">{isThai ? 'เริ่มสะท้อนคำถามนี้' : 'Reflect on This'}</PrimaryButton>
        </form>
      </SoftCard>
    </div>
  );
}

function translateExampleQuestion(question: string) {
  const translations: Record<string, string> = {
    'What kind of work environment helps me grow?': 'สภาพแวดล้อมการทำงานแบบไหนช่วยให้ฉันเติบโต?',
    'What strengths should I trust more in my career?': 'จุดแข็งอะไรที่ฉันควรเชื่อมั่นมากขึ้นในงาน?',
    'Why do I feel stuck in my job search?': 'ทำไมฉันถึงรู้สึกติดขัดในการหางาน?',
    'How can I approach my next career step with more clarity?': 'ฉันจะมองก้าวต่อไปในอาชีพให้ชัดขึ้นได้อย่างไร?',
  };
  return translations[question] ?? question;
}
