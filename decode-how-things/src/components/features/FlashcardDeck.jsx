import { useState } from 'react';
import { playStepChime, playSuccessChime } from '../../utils/soundEffects';
import { Badge, Button, Card, CardBody, CardFooter, CardHeader, ProgressBar } from '../ui';
import './InterviewModes.css';

export function FlashcardDeck({ questions, masteredIds = [], onMarkMastered }) {
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);

  if (!questions.length) {
    return (
      <Card>
        <CardBody style={{ padding: '1.5rem', color: 'var(--text-muted)' }}>
          No interview questions match this filter for Flashcards.
        </CardBody>
      </Card>
    );
  }

  const safeIdx = index % questions.length;
  const current = questions[safeIdx];
  const isMastered = masteredIds.includes(current.id);

  const goTo = (nextIdx) => {
    setRevealed(false);
    setIndex((nextIdx + questions.length) % questions.length);
    playStepChime();
  };

  return (
    <div className="dc-stack">
      <div className="dc-row-between">
        <span style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--text-secondary)' }}>
          Card {safeIdx + 1} of {questions.length}
        </span>
        <div style={{ width: '12rem' }}>
          <ProgressBar value={safeIdx + 1} max={questions.length} />
        </div>
      </div>

      <Card className="dc-flashcard dc-animate-in" key={current.id}>
        <CardHeader>
          <div className="dc-row-between">
            <div className="dc-row-wrap">
              <Badge variant={current.level === 'Must-Know' ? 'primary' : 'secondary'} size="sm">
                {current.level || 'Common'}
              </Badge>
              <Badge variant="default" size="sm">{current.topic}</Badge>
            </div>
            {isMastered && (
              <Badge variant="success" size="sm" icon="checkCircle">Mastered</Badge>
            )}
          </div>
          <h3 className="dc-flashcard-question">{current.question}</h3>
        </CardHeader>

        <CardBody>
          {!revealed ? (
            <Button size="md" icon="sparkles" onClick={() => setRevealed(true)}>
              Reveal Short Answer
            </Button>
          ) : (
            <div className="dc-flashcard-answer">
              <Badge variant="success" size="sm">Short Answer</Badge>
              <p style={{ marginTop: '0.45rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                {current.shortAnswer}
              </p>
              <p style={{ marginTop: '0.45rem', fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                {current.explanation}
              </p>
            </div>
          )}
        </CardBody>

        <CardFooter>
          <div className="dc-row-between">
            <div className="dc-row-wrap">
              <Button size="sm" variant="outline" icon="chevronLeft" onClick={() => goTo(safeIdx - 1)}>
                Prev
              </Button>
              <Button size="sm" variant="outline" iconRight="chevronRight" onClick={() => goTo(safeIdx + 1)}>
                Next
              </Button>
            </div>

            {revealed && (
              <div className="dc-row-wrap">
                <Button size="sm" variant="ghost" onClick={() => goTo(safeIdx + 1)}>
                  Review Later
                </Button>
                <Button
                  size="sm"
                  variant={isMastered ? 'secondary' : 'primary'}
                  icon="check"
                  onClick={() => {
                    if (!isMastered && onMarkMastered) {
                      onMarkMastered(current.id);
                      playSuccessChime();
                    }
                    goTo(safeIdx + 1);
                  }}
                >
                  {isMastered ? 'Mastered · Next' : 'Got It (+15 XP)'}
                </Button>
              </div>
            )}
          </div>
        </CardFooter>
      </Card>
    </div>
  );
}
