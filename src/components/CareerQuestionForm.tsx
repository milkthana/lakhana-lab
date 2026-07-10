import { useEffect, useState } from 'react';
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
  {
    en: 'What kind of work environment helps me grow?',
    th: 'สภาพแวดล้อมการทำงานแบบไหนช่วยให้ฉันเติบโต?',
  },
  {
    en: 'What strengths should I trust more in my career?',
    th: 'จุดแข็งอะไรที่ฉันควรเชื่อมั่นมากขึ้นในงาน?',
  },
  {
    en: 'Why do I feel stuck in my job search?',
    th: 'ทำไมฉันถึงรู้สึกติดขัดในการหางาน?',
  },
  {
    en: 'How can I approach my next career step with more clarity?',
    th: 'ฉันควรวางแผนก้าวต่อไปในอาชีพอย่างไรให้ชัดเจนขึ้น?',
  },
];

export function CareerQuestionForm({ language, onSubmit, onBack }: CareerQuestionFormProps) {
  const [question, setQuestion] = useState('');
  const [selectedExampleEn, setSelectedExampleEn] = useState<string | null>(null);
  const [error, setError] = useState('');
  const isThai = language === 'th';

  useEffect(() => {
    if (!selectedExampleEn) return;

    const selectedExample = EXAMPLE_QUESTIONS.find((example) => example.en === selectedExampleEn);
    if (selectedExample) {
      setQuestion(isThai ? selectedExample.th : selectedExample.en);
    }
  }, [isThai, selectedExampleEn]);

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
            onChange={(e) => {
              setQuestion(e.target.value);
              setSelectedExampleEn(null);
            }}
            rows={4}
          />

          <div className="chip-row">
            {EXAMPLE_QUESTIONS.map((example) => {
              const displayedQuestion = isThai ? example.th : example.en;

              return (
                <button
                  type="button"
                  key={example.en}
                  className={`chip ${question === displayedQuestion ? 'chip--active' : ''}`}
                  onClick={() => {
                    setQuestion(displayedQuestion);
                    setSelectedExampleEn(example.en);
                    setError('');
                  }}
                >
                  {displayedQuestion}
                </button>
              );
            })}
          </div>

          {error && <p className="form__error">{error}</p>}

          <PrimaryButton type="submit">{isThai ? 'เริ่มสะท้อนคำถามนี้' : 'Reflect on This'}</PrimaryButton>
        </form>
      </SoftCard>
    </div>
  );
}
