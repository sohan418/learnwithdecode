import { useLearning } from '../../context/learningStore';
import { LANGUAGE_OPTIONS } from '../../data/translations';

export function LanguageSelector() {
  const { language, setLanguage } = useLearning();

  return (
    <div className="dc-tabs" role="group" aria-label="Select learning language">
      {LANGUAGE_OPTIONS.map((opt) => (
        <button
          key={opt.id}
          type="button"
          className={`dc-tab ${language === opt.id ? 'active' : ''}`}
          onClick={() => setLanguage(opt.id)}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}
