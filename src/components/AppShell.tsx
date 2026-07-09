import type { ReactNode } from 'react';
import type { Language } from '../types';

interface AppShellProps {
  children: ReactNode;
  language: Language;
  onLanguageChange: (language: Language) => void;
}

export function AppShell({ children, language, onLanguageChange }: AppShellProps) {
  const isThai = language === 'th';

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="app-header__brand">
          <span className="app-header__mark" aria-hidden="true">
            *
          </span>
          <span className="app-header__name">Lakhana Lab</span>
        </div>
        <div className="app-header__right">
          <div className="language-switcher" aria-label={isThai ? 'เปลี่ยนภาษา' : 'Change language'}>
            <button
              type="button"
              className={`language-switcher__option ${language === 'en' ? 'language-switcher__option--active' : ''}`}
              onClick={() => onLanguageChange('en')}
              aria-pressed={language === 'en'}
            >
              EN
            </button>
            <button
              type="button"
              className={`language-switcher__option ${language === 'th' ? 'language-switcher__option--active' : ''}`}
              onClick={() => onLanguageChange('th')}
              aria-pressed={language === 'th'}
            >
              TH
            </button>
          </div>
          <p className="app-header__tagline">
            {isThai
              ? 'พื้นที่สะท้อนอาชีพอย่างสงบ ด้วยภาษาสัญลักษณ์โหราศาสตร์ที่ช่วยให้มองตนเองชัดขึ้น'
              : 'A calm career-reflection space using symbolic astrology language for clearer self-understanding.'}
          </p>
        </div>
      </header>

      <main className="app-main">{children}</main>

      <footer className="app-footer">
        <p>
          {isThai
            ? 'Lakhana Lab เป็นเครื่องมือสะท้อนตนเองเชิงสัญลักษณ์เพื่อความเข้าใจและความชัดเจนส่วนบุคคล'
            : 'Lakhana Lab offers symbolic self-reflection for self-understanding and personal clarity.'}
        </p>
      </footer>
    </div>
  );
}
