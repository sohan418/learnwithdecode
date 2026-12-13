import { useEffect, useRef, useState } from 'react';
import { playSuccessChime } from '../../utils/soundEffects';
import { Badge, Button, Card, CardBody, CardFooter, CardHeader, ProgressBar } from '../ui';
import './InterviewModes.css';

function shuffleArray(list) {
  const arr = [...list];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function buildTimedSession(allQuestions, distractorPool, count = 5) {
  const pool = shuffleArray(allQuestions);
  const selected = pool.slice(0, Math.min(count, pool.length));
  const fallbackPool = distractorPool && distractorPool.length >= 4 ? distractorPool : allQuestions;

  return selected.map((target) => {
    if (Array.isArray(target.options) && typeof target.correctIndex === 'number') {
      const correctText = target.options[target.correctIndex];
      const shuffledOptions = shuffleArray(target.options);
      return {
        ...target,
        options: shuffledOptions,
        correctIndex: shuffledOptions.indexOf(correctText),
      };
    }

    const distractors = shuffleArray(
      fallbackPool.filter((q) => q.id !== target.id && q.shortAnswer && q.shortAnswer !== target.shortAnswer)
    )
      .slice(0, 3)
      .map((q) => q.shortAnswer);

    const options = shuffleArray([target.shortAnswer, ...distractors]);
    return {
      ...target,
      options,
      correctIndex: options.indexOf(target.shortAnswer),
    };
  });
}

function formatClock(totalSeconds) {
  const mins = Math.floor(totalSeconds / 60);
  const secs = String(totalSeconds % 60).padStart(2, '0');
  return `${mins}:${secs}`;
}

export function TimedMockQuiz({
  questions,
  distractorPool,
  onQuestionMastered,
  onQuizComplete,
  questionCount = 5,
  durationSeconds = 120,
  badgeLabel = '2-Minute Interview Sprint',
  title = 'Timed Mock Interview Quiz (5 Questions)',
  description = 'Test your technical recall under a timer. Match each question to its accurate answer to lock in mastery and earn XP.',
  startLabel = 'Start 2-Min Timed Quiz',
  finishLabel = 'Finish Quiz',
  retryLabel = 'Retake Timed Quiz',
  passThreshold = 60,
}) {
  const [phase, setPhase] = useState('ready'); // 'ready' | 'active' | 'done'
  const [quizItems, setQuizItems] = useState([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [pickedIdx, setPickedIdx] = useState(null);
  const [checked, setChecked] = useState(false);
  const [score, setScore] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(durationSeconds);

  const timeRef = useRef(durationSeconds);
  const scoreRef = useRef(0);
  const quizRef = useRef([]);
  const reportedRef = useRef(false);

  useEffect(() => {
    if (phase !== 'active') return undefined;
    const timer = setInterval(() => {
      timeRef.current = Math.max(0, timeRef.current - 1);
      setSecondsLeft(timeRef.current);

      if (timeRef.current <= 0) {
        clearInterval(timer);
        setPhase('done');
        if (!reportedRef.current && onQuizComplete) {
          reportedRef.current = true;
          const total = quizRef.current.length || 1;
          const finalScore = scoreRef.current;
          const pct = Math.round((finalScore / total) * 100);
          onQuizComplete({
            score: finalScore,
            total,
            pct,
            passed: pct >= passThreshold,
            timeRemaining: 0,
          });
        }
      }
    }, 1000);
    return () => clearInterval(timer);
  }, [phase, onQuizComplete, passThreshold]);

  const effectiveDistractors =
    distractorPool && distractorPool.length >= 4 ? distractorPool : questions;

  const hasValidPool =
    questions.length > 0 &&
    questions.every(
      (q) =>
        (Array.isArray(q.options) && typeof q.correctIndex === 'number') ||
        effectiveDistractors.length >= 4
    );

  if (!hasValidPool) {
    return (
      <Card>
        <CardBody className="dc-quiz-empty">
          Select &ldquo;All Topics&rdquo; (at least 4 questions) to launch a Timed Quiz.
        </CardBody>
      </Card>
    );
  }

  const startQuiz = () => {
    const items = buildTimedSession(questions, effectiveDistractors, questionCount);
    quizRef.current = items;
    scoreRef.current = 0;
    timeRef.current = durationSeconds;
    reportedRef.current = false;

    setQuizItems(items);
    setCurrentIdx(0);
    setPickedIdx(null);
    setChecked(false);
    setScore(0);
    setSecondsLeft(durationSeconds);
    setPhase('active');
  };

  if (phase === 'ready') {
    const plannedCount = Math.min(questionCount, questions.length);
    return (
      <Card className="dc-animate-in">
        <CardHeader>
          <div className="dc-row-between">
            <Badge variant="primary" size="sm" icon="award">{badgeLabel}</Badge>
            <Badge variant="secondary" size="sm" icon="clock">
              {formatClock(durationSeconds)} · {plannedCount} Qs
            </Badge>
          </div>
          <h3 className="dc-quiz-title">{title}</h3>
        </CardHeader>
        <CardBody className="dc-stack">
          <p className="dc-quiz-desc">{description}</p>
          <div>
            <Button size="md" icon="play" onClick={startQuiz}>
              {startLabel}
            </Button>
          </div>
        </CardBody>
      </Card>
    );
  }

  if (phase === 'done') {
    const total = quizItems.length || 1;
    const pct = Math.round((score / total) * 100);
    const passed = pct >= passThreshold;
    return (
      <Card className="dc-animate-in">
        <CardHeader>
          <Badge variant={passed ? 'success' : 'warning'} size="sm" icon="award">
            {passed ? 'Assessment Passed' : 'Time Complete — Try Again'}
          </Badge>
          <h3 className="dc-quiz-score-heading">
            You scored {score} / {total} ({pct}%)
          </h3>
        </CardHeader>
        <CardBody className="dc-stack">
          <ProgressBar
            value={score}
            max={total}
            variant={passed ? 'success' : 'default'}
            label={`Time Remaining: ${formatClock(secondsLeft)}`}
            showPercent
          />
          <div>
            <Button size="md" icon="reset" onClick={startQuiz}>
              {retryLabel}
            </Button>
          </div>
        </CardBody>
      </Card>
    );
  }

  const current = quizItems[currentIdx];

  const handleConfirm = () => {
    if (pickedIdx === null || checked) return;
    setChecked(true);
    if (pickedIdx === current.correctIndex) {
      const nextScore = scoreRef.current + 1;
      scoreRef.current = nextScore;
      setScore(nextScore);
      playSuccessChime();
      if (onQuestionMastered && String(current.id || '').startsWith('iq-')) {
        onQuestionMastered(current.id);
      }
    }
  };

  const handleNext = () => {
    if (currentIdx + 1 >= quizItems.length) {
      setPhase('done');
      if (!reportedRef.current && onQuizComplete) {
        reportedRef.current = true;
        const total = quizItems.length || 1;
        const finalScore = scoreRef.current;
        const pct = Math.round((finalScore / total) * 100);
        if (pct >= passThreshold) playSuccessChime();
        onQuizComplete({
          score: finalScore,
          total,
          pct,
          passed: pct >= passThreshold,
          timeRemaining: timeRef.current,
        });
      }
    } else {
      setCurrentIdx((i) => i + 1);
      setPickedIdx(null);
      setChecked(false);
    }
  };

  return (
    <Card className="dc-animate-in" key={current.id}>
      <CardHeader>
        <div className="dc-row-between">
          <div className="dc-row-wrap">
            <Badge variant="primary" size="sm">
              Question {currentIdx + 1} of {quizItems.length}
            </Badge>
            {current.topic && (
              <Badge variant="default" size="sm">{current.topic}</Badge>
            )}
          </div>
          <Badge
            variant={secondsLeft <= 20 ? 'warning' : 'secondary'}
            size="md"
            icon="clock"
            className="dc-quiz-timer-badge"
          >
            {formatClock(secondsLeft)}
          </Badge>
        </div>
        <h3 className="dc-quiz-question-heading">{current.question}</h3>
      </CardHeader>

      <CardBody className="dc-stack-sm">
        {current.options.map((opt, idx) => {
          let cls = 'dc-mock-option';
          if (checked) {
            if (idx === current.correctIndex) cls += ' correct';
            else if (idx === pickedIdx) cls += ' wrong';
          } else if (idx === pickedIdx) {
            cls += ' selected';
          }

          return (
            <button
              key={idx}
              type="button"
              disabled={checked}
              className={cls}
              onClick={() => setPickedIdx(idx)}
            >
              <strong>{String.fromCharCode(65 + idx)}.</strong>
              <span>{opt}</span>
            </button>
          );
        })}

        {checked && (
          <div className="dc-callout dc-quiz-explanation">
            <strong>Explanation:</strong> {current.explanation}
          </div>
        )}
      </CardBody>

      <CardFooter>
        <div className="dc-row-between">
          <span className="dc-quiz-score-meta">
            Score: {score}/{quizItems.length}
          </span>
          {!checked ? (
            <Button size="sm" disabled={pickedIdx === null} onClick={handleConfirm}>
              Submit Answer
            </Button>
          ) : (
            <Button size="sm" iconRight="chevronRight" onClick={handleNext}>
              {currentIdx + 1 >= quizItems.length ? finishLabel : 'Next Question'}
            </Button>
          )}
        </div>
      </CardFooter>
    </Card>
  );
}
