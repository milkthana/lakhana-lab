import { useState } from 'react';
import { SoftCard } from './SoftCard';
import { PrimaryButton } from './PrimaryButton';
import { logEvent } from '../utils/session';
import type { FeedbackRating, Language } from '../types';

const RATINGS: FeedbackRating[] = [1, 2, 3, 4, 5];
const APP_VERSION = '0.0.0';
const LOCAL_FEEDBACK_KEY = 'lakhana-feedback-demo';

interface FeedbackSectionProps {
  language: Language;
  reportType: string;
  questionTheme: string;
}

export function FeedbackSection({ language, reportType, questionTheme }: FeedbackSectionProps) {
  const [rating, setRating] = useState<FeedbackRating | null>(null);
  const [notes, setNotes] = useState('');
  const [submitState, setSubmitState] = useState<'idle' | 'submitting' | 'remote' | 'local'>('idle');
  const isThai = language === 'th';
  const endpoint = import.meta.env.VITE_FEEDBACK_ENDPOINT?.trim();

  async function handleSubmit() {
    if (!rating) return;
    setSubmitState('submitting');

    const payload: FeedbackPayload = {
      rating,
      feedbackText: notes.trim(),
      language,
      reportType,
      questionTheme,
      appVersion: APP_VERSION,
      source: 'lakhana-lab',
      consent: true,
      pageUrl: window.location.href,
      createdAt: new Date().toISOString(),
    };

    logEvent('feedback_given', { usefulRating: rating, hasComment: payload.feedbackText.length > 0 });

    if (!endpoint) {
      saveLocalFeedback(payload);
      setSubmitState('local');
      return;
    }

    try {
      await fetch(endpoint, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'text/plain;charset=utf-8',
        },
        body: JSON.stringify(payload),
      });
      setSubmitState('remote');
    } catch {
      saveLocalFeedback(payload);
      setSubmitState('local');
    }
  }

  if (submitState === 'remote' || submitState === 'local') {
    return (
      <SoftCard accent="sage" className="feedback">
        <p className="feedback__thanks">
          {submitState === 'local'
            ? isThai
              ? 'บันทึกฟีดแบคไว้ในเครื่องนี้แล้วสำหรับโหมดทดลอง'
              : 'Feedback saved locally for demo mode.'
            : isThai
              ? 'ขอบคุณค่ะ ฟีดแบคของคุณช่วยให้ Lakhana Lab ดีขึ้น'
              : 'Thank you — your feedback helps improve Lakhana Lab.'}
        </p>
      </SoftCard>
    );
  }

  return (
    <SoftCard accent="sage" className="feedback">
      <h3 className="step__title step__title--small">
        {isThai ? 'การสะท้อนนี้มีประโยชน์ไหม?' : 'Did this reflection feel useful?'}
      </h3>
      <div className="rating-row" aria-label={isThai ? 'คะแนนความมีประโยชน์ 1 ถึง 5' : 'Usefulness rating from 1 to 5'}>
        {RATINGS.map((value) => (
          <button
            type="button"
            key={value}
            className={`rating-button ${rating === value ? 'rating-button--active' : ''}`}
            onClick={() => setRating(value)}
            aria-pressed={rating === value}
          >
            {value}
          </button>
        ))}
      </div>

      <label className="form__label" htmlFor="feedback-notes">
        {isThai ? 'บันทึกเพิ่มเติม (ไม่บังคับ)' : 'Optional note'}
      </label>
      <textarea
        id="feedback-notes"
        className="form__textarea"
        rows={3}
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        placeholder={isThai ? 'อะไรที่รู้สึกตรง ขาดหาย หรือไม่ชัดเจน?' : 'What felt accurate, missing, or unclear?'}
      />

      <PrimaryButton type="button" disabled={!rating || submitState === 'submitting'} onClick={handleSubmit}>
        {submitState === 'submitting' ? (isThai ? 'กำลังส่ง...' : 'Sending...') : isThai ? 'ส่งความคิดเห็น' : 'Submit Feedback'}
      </PrimaryButton>
    </SoftCard>
  );
}

type FeedbackPayload = {
  rating: FeedbackRating;
  feedbackText: string;
  language: Language;
  reportType: string;
  questionTheme: string;
  appVersion: string;
  source: 'lakhana-lab';
  consent: true;
  pageUrl: string;
  createdAt: string;
};

function saveLocalFeedback(payload: FeedbackPayload) {
  const existing = window.localStorage.getItem(LOCAL_FEEDBACK_KEY);
  const entries = existing ? (JSON.parse(existing) as FeedbackPayload[]) : [];
  entries.push(payload);
  window.localStorage.setItem(LOCAL_FEEDBACK_KEY, JSON.stringify(entries.slice(-20)));
}
