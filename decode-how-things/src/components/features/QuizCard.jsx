import { useState } from 'react';
import { playSuccessChime } from '../../utils/soundEffects';
import { Badge, Button, Card, CardBody, CardHeader, Icon } from '../ui';

export function QuizCard({ quiz, onCorrect }) {
  const [selected, setSelected] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  const isCorrect = submitted && selected === quiz.correctIndex;

  const handleCheck = () => {
    if (selected === null) return;
    setSubmitted(true);
    if (selected === quiz.correctIndex) {
      playSuccessChime();
      if (onCorrect) onCorrect();
    }
  };

  return (
    <Card>
      <CardHeader>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
          <Badge variant="primary" size="sm" icon="checkCircle">
            Practice Question
          </Badge>
          {submitted && (
            <Badge variant={isCorrect ? 'success' : 'warning'} size="sm">
              {isCorrect ? 'Correct! +10 XP' : 'Try Again'}
            </Badge>
          )}
        </div>
        <h4 style={{ marginTop: '10px', fontSize: '0.98rem', fontWeight: 700, color: 'var(--text-primary)' }}>
          {quiz.question}
        </h4>
      </CardHeader>
      <CardBody>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {quiz.options.map((opt, idx) => {
            const isPicked = selected === idx;
            let border = isPicked ? 'var(--brand-primary)' : 'var(--border-subtle)';
            let bg = isPicked ? 'var(--brand-primary-soft)' : 'var(--bg-subtle)';

            if (submitted) {
              if (idx === quiz.correctIndex) {
                border = 'var(--status-success)';
                bg = 'var(--status-success-soft)';
              } else if (isPicked && idx !== quiz.correctIndex) {
                border = 'var(--status-danger)';
                bg = 'var(--status-danger-soft)';
              }
            }

            return (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  setSelected(idx);
                  if (submitted) setSubmitted(false);
                }}
                style={{
                  textAlign: 'left',
                  padding: '11px 14px',
                  borderRadius: 'var(--radius-md)',
                  border: `1px solid ${border}`,
                  background: bg,
                  color: 'var(--text-primary)',
                  fontSize: '0.875rem',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                }}
              >
                <span
                  style={{
                    width: '22px',
                    height: '22px',
                    borderRadius: 'var(--radius-full)',
                    border: '1px solid var(--border-strong)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    flexShrink: 0,
                  }}
                >
                  {String.fromCharCode(65 + idx)}
                </span>
                <span>{opt}</span>
              </button>
            );
          })}
        </div>

        <div style={{ marginTop: '14px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px', flexWrap: 'wrap' }}>
          <Button size="sm" onClick={handleCheck} disabled={selected === null}>
            Check Answer
          </Button>
          {submitted && (
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              <Icon name={isCorrect ? 'checkCircle' : 'sparkles'} size={14} />
              {isCorrect ? 'Locked in!' : 'Review the explanation below and retry.'}
            </span>
          )}
        </div>

        {submitted && (
          <div className="dc-callout" style={{ marginTop: '14px' }}>
            <strong>Explanation:</strong> {quiz.explanation}
          </div>
        )}
      </CardBody>
    </Card>
  );
}
