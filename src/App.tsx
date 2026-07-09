import { useEffect, useRef, useState } from 'react';
import { AppShell } from './components/AppShell';
import { LandingSection } from './components/LandingSection';
import { BirthProfileForm } from './components/BirthProfileForm';
import { CareerQuestionForm } from './components/CareerQuestionForm';
import { SafetyNotice } from './components/SafetyNotice';
import { ReflectionReport } from './components/ReflectionReport';
import { GeneratingState } from './components/GeneratingState';
import { calculateChart } from './utils/chartCalculation';
import { checkSafety } from './utils/safetyCheck';
import { getSessionId, logEvent } from './utils/session';
import type { BirthProfileInput, ChartCalculation, Language, Step } from './types';
import type { SafetyLevel } from './utils/safetyCheck';

function App() {
  const [step, setStep] = useState<Step>('landing');
  const [language, setLanguage] = useState<Language>(() => {
    const stored = window.localStorage.getItem('lakhana-language');
    return stored === 'th' ? 'th' : 'en';
  });
  const [profile, setProfile] = useState<BirthProfileInput | null>(null);
  const [chartCalculation, setChartCalculation] = useState<ChartCalculation | null>(null);
  const [question, setQuestion] = useState('');
  const [safetyLevel, setSafetyLevel] = useState<SafetyLevel>('ok');
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    getSessionId();
    logEvent('session_started');
  }, []);

  useEffect(() => {
    window.localStorage.setItem('lakhana-language', language);
    document.documentElement.lang = language === 'th' ? 'th' : 'en';
  }, [language]);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  function handleStartReflection() {
    logEvent('reflection_started');
    setStep('birth');
  }

  async function handleBirthSubmit(nextProfile: BirthProfileInput) {
    setProfile(nextProfile);
    const nextChartCalculation = await calculateChart(nextProfile);
    setChartCalculation(nextChartCalculation);
    logEvent('birth_profile_completed', {
      calendarType: nextProfile.calendarType,
      hasBirthTime: nextProfile.birthTimeKnown,
      hasBirthPlace: Boolean(nextProfile.birthPlace.trim()),
      chartCalculated: nextChartCalculation.calculated,
    });
    setStep('question');
  }

  function handleQuestionSubmit(nextQuestion: string) {
    setQuestion(nextQuestion);
    const result = checkSafety(nextQuestion);
    setSafetyLevel(result.level);
    logEvent('career_question_submitted', { safetyLevel: result.level });

    if (result.level === 'crisis') {
      setStep('crisis');
      return;
    }
    if (result.level === 'out_of_scope') {
      setStep('out_of_scope');
      return;
    }

    setStep('generating');
    timerRef.current = window.setTimeout(() => {
      logEvent('report_completed', { safetyLevel: result.level });
      setStep('report');
    }, 1200);
  }

  function handleAskAnother() {
    setQuestion('');
    setSafetyLevel('ok');
    setStep('question');
  }

  function handleStartOver() {
    setProfile(null);
    setChartCalculation(null);
    setQuestion('');
    setSafetyLevel('ok');
    setStep('landing');
  }

  return (
    <AppShell language={language} onLanguageChange={setLanguage}>
      {step === 'landing' && <LandingSection language={language} onStart={handleStartReflection} />}

      {step === 'birth' && (
        <BirthProfileForm language={language} onSubmit={handleBirthSubmit} onBack={() => setStep('landing')} />
      )}

      {step === 'question' && (
        <CareerQuestionForm language={language} onSubmit={handleQuestionSubmit} onBack={() => setStep('birth')} />
      )}

      {step === 'generating' && <GeneratingState language={language} />}

      {step === 'crisis' && <SafetyNotice language={language} variant="crisis" onStartOver={handleStartOver} />}

      {step === 'out_of_scope' && (
        <SafetyNotice
          language={language}
          variant="out_of_scope"
          onStartOver={handleStartOver}
          onBack={() => setStep('question')}
        />
      )}

      {step === 'report' && profile && chartCalculation && (
        <ReflectionReport
          language={language}
          profile={profile}
          chartCalculation={chartCalculation}
          question={question}
          safetyLevel={safetyLevel}
          onAskAnother={handleAskAnother}
          onStartOver={handleStartOver}
        />
      )}
    </AppShell>
  );
}

export default App;
