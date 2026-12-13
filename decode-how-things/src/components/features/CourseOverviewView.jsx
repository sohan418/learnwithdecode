import { useLearning } from '../../context/learningStore';
import { localizeLesson, UI_COPY } from '../../data/translations';
import { buildCourseFinalQuizPool, buildModuleQuizPool } from '../../utils/buildCourseFinalQuiz';
import { exportCourseAsPdf } from '../../utils/exportCoursePdf';
import { Badge, Button, Card, CardBody, CardHeader, Icon, ProgressBar } from '../ui';
import { TimedMockQuiz } from './TimedMockQuiz';
import './CourseOverviewView.css';

export function CourseOverviewView() {
  const {
    activeTrack,
    allTracks,
    state,
    language,
    openDashboard,
    openLesson,
    openSectionQuiz,
    isLessonUnlocked,
    toggleMasteredQuestion,
    recordCourseQuizResult,
  } = useLearning();
  if (!activeTrack) return null;

  const copy = UI_COPY[language] || UI_COPY.en;
  const completedCount = activeTrack.lessons.filter((l) =>
    state.completedLessons.includes(l.id)
  ).length;
  const allLessonsDone =
    activeTrack.lessons.length > 0 && completedCount === activeTrack.lessons.length;
  const finalQuizPool = buildCourseFinalQuizPool(activeTrack, allTracks);
  const quizRecord = state.courseQuizzes?.[activeTrack.id];
  const quizQuestionLimit = Math.min(8, finalQuizPool.questions.length);
  const quizDurationSec = quizQuestionLimit >= 6 ? 180 : 120;
  const masteredList = state.masteredQuestions || [];

  const firstIncomplete =
    activeTrack.lessons.find((l) => !state.completedLessons.includes(l.id)) ||
    activeTrack.lessons[0];

  const modules =
    activeTrack.modules ||
    [
      {
        title: 'Course Lessons',
        lessonIds: activeTrack.lessons.map((l) => l.id),
      },
    ];

  return (
    <section className="dc-container dc-course-page dc-animate-in">
      <div style={{ marginBottom: '0.625rem' }}>
        <Button variant="outline" size="sm" icon="chevronLeft" onClick={openDashboard}>
          All Tracks
        </Button>
      </div>

      <Card className="dc-course-hero">
        <CardBody className="dc-course-hero-body">
          <div className="dc-course-hero-grid">
            <div>
              <div className="dc-row-wrap" style={{ marginBottom: '0.45rem' }}>
                <Badge variant="success" size="sm">Free Course</Badge>
                <Badge variant="primary" size="sm" icon={activeTrack.icon}>
                  {activeTrack.difficulty}
                </Badge>
                <Badge variant="default" size="sm">
                  {activeTrack.lessons.length} Lessons · ~{activeTrack.estimatedMinutes} min
                </Badge>
                <Badge variant="secondary" size="sm">
                  {copy.courseSyllabus}
                </Badge>
              </div>

              <h1 style={{ fontSize: '1.5rem', fontWeight: 800, letterSpacing: '-0.02em' }}>
                {activeTrack.title}
              </h1>
              {activeTrack.subtitle && (
                <p style={{ fontSize: '0.86rem', color: 'var(--brand-primary)', fontWeight: 600, marginTop: '0.2rem' }}>
                  {activeTrack.subtitle}
                </p>
              )}
              <p style={{ color: 'var(--text-secondary)', marginTop: '0.4rem', fontSize: '0.88rem' }}>
                {activeTrack.description}
              </p>

              <div className="dc-row-between" style={{ marginTop: '0.75rem', gap: '0.75rem' }}>
                <div style={{ flex: 1, minWidth: '12rem', maxWidth: '22rem' }}>
                  <ProgressBar
                    value={completedCount}
                    max={activeTrack.lessons.length}
                    label={`${completedCount} of ${activeTrack.lessons.length} lessons completed`}
                    showPercent
                  />
                </div>
                <div className="dc-row-wrap">
                  <Button
                    size="sm"
                    icon="play"
                    onClick={() => openLesson(activeTrack.id, firstIncomplete.id, 0)}
                  >
                    {completedCount > 0 ? 'Continue Course' : 'Start Lesson 1'}
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    icon="fileText"
                    onClick={() => exportCourseAsPdf(activeTrack, localizeLesson, language)}
                  >
                    Generate Course PDF
                  </Button>
                </div>
              </div>
            </div>

            {activeTrack.coverImage && (
              <div className="dc-course-cover-wrap">
                <img
                  src={activeTrack.coverImage}
                  alt={activeTrack.title}
                  className="dc-course-cover-img"
                />
              </div>
            )}
          </div>
        </CardBody>
      </Card>

      {activeTrack.outcomes && (
        <Card className="dc-course-outcomes">
          <CardHeader>
            <h2 style={{ fontSize: '0.95rem', fontWeight: 700 }}>{copy.outcomesTitle}</h2>
          </CardHeader>
          <CardBody>
            <div className="dc-outcomes-grid">
              {activeTrack.outcomes.map((item, idx) => (
                <div
                  key={idx}
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '0.45rem',
                    fontSize: '0.82rem',
                    color: 'var(--text-secondary)',
                  }}
                >
                  <span style={{ color: 'var(--status-success)', marginTop: '0.15rem', flexShrink: 0 }}>
                    <Icon name="checkCircle" size={14} />
                  </span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </CardBody>
        </Card>
      )}

      <div className="dc-syllabus-grid">
        {modules.map((mod, mIdx) => {
          const modLessons = mod.lessonIds
            .map((id) => activeTrack.lessons.find((l) => l.id === id))
            .filter(Boolean);
          const doneInMod = modLessons.filter((l) =>
            state.completedLessons.includes(l.id)
          ).length;
          const modQuizPool = buildModuleQuizPool(activeTrack, mod, allTracks);
          const secQuizRecord = state.sectionQuizzes?.[`${activeTrack.id}:${mIdx}`];

          return (
            <Card key={mIdx}>
              <CardHeader>
                <div className="dc-row-between" style={{ marginBottom: '0.45rem' }}>
                  <h3 style={{ fontSize: '0.94rem', fontWeight: 700 }}>{mod.title}</h3>
                  <div className="dc-mod-header-badges">
                    {modQuizPool.questions.length > 0 && (
                      <Badge variant="secondary" size="sm" icon="zap">
                        {modQuizPool.questions.length} Qs
                      </Badge>
                    )}
                    <Badge variant={doneInMod === modLessons.length ? 'success' : 'default'} size="sm">
                      {doneInMod}/{modLessons.length} done
                    </Badge>
                  </div>
                </div>
                <ProgressBar value={doneInMod} max={modLessons.length || 1} />
              </CardHeader>
              <CardBody className="dc-stack-sm">
                {modLessons.map((rawLesson, lIdx) => {
                  const lesson = localizeLesson(rawLesson, language);
                  const done = state.completedLessons.includes(lesson.id);
                  const unlocked = isLessonUnlocked(activeTrack.id, lesson.id);
                  const lessonQCount =
                    lesson.steps.filter((s) => s.quiz).length +
                    (lesson.interviewQuestions || []).length;

                  return (
                    <button
                      key={lesson.id}
                      type="button"
                      disabled={!unlocked}
                      className="dc-syllabus-lesson-btn"
                      style={{ opacity: unlocked ? 1 : 0.6, cursor: unlocked ? 'pointer' : 'not-allowed' }}
                      onClick={() => unlocked && openLesson(activeTrack.id, lesson.id, 0)}
                    >
                      <div style={{ minWidth: 0 }}>
                        <div style={{ fontWeight: 600, fontSize: '0.84rem' }}>
                          {String(lIdx + 1).padStart(2, '0')}. {lesson.title}
                        </div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.1rem' }}>
                          {unlocked
                            ? `${lesson.duration}${
                                lessonQCount > 0 ? ` · ${lessonQCount} Qs` : ''
                              } · +${lesson.xp} XP`
                            : 'Complete previous lesson to unlock'}
                        </div>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.375rem', flexShrink: 0 }}>
                        <Badge variant={done ? 'success' : unlocked ? 'default' : 'warning'} size="sm">
                          {done ? 'Done' : unlocked ? 'Start' : 'Locked'}
                        </Badge>
                        <Icon name={unlocked ? 'chevronRight' : 'lock'} size={14} />
                      </div>
                    </button>
                  );
                })}

                {modQuizPool.questions.length > 0 && (
                  <button
                    type="button"
                    className="dc-syllabus-lesson-btn dc-syllabus-section-quiz"
                    onClick={() => openSectionQuiz(activeTrack.id, mIdx)}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', minWidth: 0 }}>
                      <Icon name="zap" size={15} filled />
                      <div>
                        <div style={{ fontWeight: 700, fontSize: '0.84rem' }}>Section Quiz</div>
                        <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                          {modQuizPool.questions.length} questions · 2:00 timed
                        </div>
                      </div>
                    </div>
                    <Badge variant={secQuizRecord?.passed ? 'success' : 'primary'} size="sm">
                      {secQuizRecord?.passed ? `Passed ${secQuizRecord.pct}%` : 'Start Quiz'}
                    </Badge>
                  </button>
                )}
              </CardBody>
            </Card>
          );
        })}
      </div>

      {finalQuizPool.questions.length > 0 && (
        <div id="final-course-quiz" className="dc-final-quiz-section">
          {!allLessonsDone ? (
            <Card className="dc-final-quiz-locked">
              <CardHeader>
                <div className="dc-row-between">
                  <Badge variant="warning" size="sm" icon="lock">
                    Final Course Quiz · Locked
                  </Badge>
                  <Badge variant="secondary" size="sm" icon="clock">
                    {Math.floor(quizDurationSec / 60)}:00 Timer · {quizQuestionLimit} Qs
                  </Badge>
                </div>
                <h2 className="dc-final-quiz-title">
                  Final Course Assessment: {activeTrack.title}
                </h2>
              </CardHeader>
              <CardBody className="dc-stack">
                <p className="dc-final-quiz-subtitle">
                  Complete all {activeTrack.lessons.length} lessons in this course to unlock the timed Final Assessment and earn a +50 XP completion bonus.
                </p>
                <ProgressBar
                  value={completedCount}
                  max={activeTrack.lessons.length || 1}
                  label={`${completedCount} of ${activeTrack.lessons.length} lessons completed`}
                  showPercent
                />
                <div>
                  <Button
                    size="sm"
                    icon="play"
                    onClick={() => openLesson(activeTrack.id, firstIncomplete.id, 0)}
                  >
                    Continue Next Lesson
                  </Button>
                </div>
              </CardBody>
            </Card>
          ) : (
            <div className="dc-stack-sm">
              {quizRecord && (
                <div className="dc-row-between">
                  <Badge variant={quizRecord.passed ? 'success' : 'warning'} size="sm" icon="award">
                    {quizRecord.passed
                      ? `Final Assessment Passed · Best Score ${quizRecord.score}/${quizRecord.total} (${quizRecord.pct}%)`
                      : `Last Attempt: ${quizRecord.score}/${quizRecord.total} (${quizRecord.pct}%)`}
                  </Badge>
                </div>
              )}
              <TimedMockQuiz
                key={`final-${activeTrack.id}`}
                questions={finalQuizPool.questions}
                distractorPool={finalQuizPool.distractorPool}
                questionCount={quizQuestionLimit}
                durationSeconds={quizDurationSec}
                badgeLabel="Final Course Assessment"
                title={`Final Timed Quiz: ${activeTrack.title} (${quizQuestionLimit} Questions)`}
                description="All lessons completed! Pass this timed capstone quiz (60%+) covering the entire course to prove mastery and earn +50 bonus XP."
                startLabel={`Start Final Course Quiz (${Math.floor(quizDurationSec / 60)}:00)`}
                finishLabel="Finish Final Quiz"
                retryLabel="Retake Final Course Quiz"
                onQuestionMastered={(qId) => {
                  if (!masteredList.includes(qId)) toggleMasteredQuestion(qId);
                }}
                onQuizComplete={(result) => recordCourseQuizResult(activeTrack.id, result)}
              />
            </div>
          )}
        </div>
      )}
    </section>
  );
}
