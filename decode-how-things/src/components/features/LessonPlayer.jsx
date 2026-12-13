import { useState } from 'react';
import { useLearning } from '../../context/learningStore';
import { localizeLesson } from '../../data/translations';
import { buildModuleQuizPool } from '../../utils/buildCourseFinalQuiz';
import { exportCourseAsPdf } from '../../utils/exportCoursePdf';
import { playSuccessChime } from '../../utils/soundEffects';
import { LessonSidebar } from '../layout/LessonSidebar';
import { SimulatorView } from '../simulators/VisualizerRegistry';
import { Badge, Button, Card, CardBody, CardHeader, CodeBlock, FlowDiagram, HighlightedText, Icon, SuccessToast, Tabs, VisualFigure } from '../ui';
import { AudioNarrator } from './AudioNarrator';
import { ExampleBox } from './ExampleBox';
import { FlashcardDeck } from './FlashcardDeck';
import { InterviewQuestionCard } from './InterviewQuestionCard';
import { LessonNotesPanel } from './LessonNotesPanel';
import { QuizCard } from './QuizCard';
import { TimedMockQuiz } from './TimedMockQuiz';
import './LessonPlayer.css';

export function LessonPlayer() {
  const {
    activeTrack,
    activeLesson: rawActiveLesson,
    activeRoute,
    language,
    openCourse,
    openDashboard,
  } = useLearning();

  const [showStudyPanel, setShowStudyPanel] = useState(false);
  const [showDesktopSidebar, setShowDesktopSidebar] = useState(true);
  const [showMobileSidebar, setShowMobileSidebar] = useState(false);

  if (!activeTrack || !rawActiveLesson) return null;

  const activeLesson = localizeLesson(rawActiveLesson, language);
  const currentModule = activeTrack.modules?.find((m) =>
    m.lessonIds.includes(activeLesson.id)
  );
  const sectionQuizModIdx = activeRoute.sectionQuizModIdx;
  const activeSectionModule =
    sectionQuizModIdx !== null && sectionQuizModIdx !== undefined
      ? activeTrack.modules?.[sectionQuizModIdx] || null
      : null;
  const contentKey = `${activeTrack.id}:${activeLesson.id}:${sectionQuizModIdx ?? 'lesson'}`;

  return (
    <div className="dc-container">
      <div style={{ paddingTop: '14px' }} className="dc-mobile-only">
        <Button
          variant="outline"
          size="sm"
          icon={showMobileSidebar ? 'x' : 'book'}
          onClick={() => setShowMobileSidebar((s) => !s)}
        >
          {showMobileSidebar ? 'Hide Outline' : 'Lesson Outline'}
        </Button>
      </div>

      <div className={`dc-workspace ${showStudyPanel ? '' : 'no-tutor'} ${showDesktopSidebar ? '' : 'no-sidebar'}`}>
        {(showDesktopSidebar || showMobileSidebar) && (
          <div className={`dc-sticky-col ${showMobileSidebar ? '' : 'dc-desktop-only'}`}>
            <LessonSidebar onSelectStep={() => setShowMobileSidebar(false)} />
          </div>
        )}

        <main className="dc-stack">
          <div className="dc-breadcrumb-bar">
            <div className="dc-breadcrumb-trail">
              <Button
                variant="ghost"
                size="sm"
                icon="panelLeft"
                className="dc-desktop-only"
                aria-label="Toggle course sidebar"
                title={showDesktopSidebar ? 'Collapse left sidebar' : 'Expand left sidebar'}
                onClick={() => setShowDesktopSidebar((s) => !s)}
              />
              <span className="dc-breadcrumb-sep dc-desktop-only">|</span>
              <button type="button" className="dc-breadcrumb-btn" onClick={openDashboard}>
                Tutorials
              </button>
              <Icon name="chevronRight" size={13} />
              <button type="button" className="dc-breadcrumb-btn" onClick={() => openCourse(activeTrack.id)}>
                {activeTrack.title}
              </button>
              {(activeSectionModule || currentModule) && (
                <>
                  <Icon name="chevronRight" size={13} />
                  <span className="dc-breadcrumb-current">
                    {(activeSectionModule || currentModule).title}
                  </span>
                </>
              )}
            </div>

            <Button
              variant={showStudyPanel ? 'ghost' : 'outline'}
              size="sm"
              icon="panelRight"
              aria-label="Toggle lesson notes panel"
              title={showStudyPanel ? 'Collapse Notes' : 'Expand Lesson Notes'}
              onClick={() => setShowStudyPanel((s) => !s)}
            >
              {showStudyPanel ? '' : 'Notes'}
            </Button>
          </div>

          <LessonContentView key={contentKey} />
        </main>

        {showStudyPanel && (
          <div className="dc-stack dc-sticky-col dc-tutor-panel">
            <div className="dc-row-between">
              <Badge variant="primary" size="sm" icon="fileText">
                Lesson Notes
              </Badge>
              <Button
                variant="ghost"
                size="sm"
                icon="x"
                aria-label="Collapse notes panel"
                title="Collapse notes panel"
                onClick={() => setShowStudyPanel(false)}
              />
            </div>
            <LessonNotesPanel />
          </div>
        )}
      </div>
    </div>
  );
}

function LessonContentView() {
  const {
    activeTrack,
    allTracks,
    activeLesson: rawActiveLesson,
    activeRoute,
    state,
    language,
    markStepComplete,
    markLessonComplete,
    toggleBookmark,
    isBookmarked,
    toggleMasteredQuestion,
    recordSectionQuizResult,
    openLesson,
    openCourse,
  } = useLearning();

  const [lessonMode, setLessonMode] = useState('learn');
  const [celebrationToast, setCelebrationToast] = useState(false);
  const [postQuizOpen, setPostQuizOpen] = useState(false);

  if (!activeTrack || !rawActiveLesson) return null;

  const activeLesson = localizeLesson(rawActiveLesson, language);
  const sectionQuizModIdx = activeRoute.sectionQuizModIdx;
  const activeSectionModule =
    sectionQuizModIdx !== null && sectionQuizModIdx !== undefined
      ? activeTrack.modules?.[sectionQuizModIdx] || null
      : null;
  const sectionQuizPool = activeSectionModule
    ? buildModuleQuizPool(activeTrack, activeSectionModule, allTracks)
    : null;
  const sectionQuizRecord = activeSectionModule
    ? state.sectionQuizzes?.[`${activeTrack.id}:${sectionQuizModIdx}`]
    : null;
  const nextModuleFirstLessonId =
    activeSectionModule && activeTrack.modules?.[sectionQuizModIdx + 1]?.lessonIds?.[0];

  const bookmarked = isBookmarked(activeTrack.id, activeLesson.id);
  const lessonDone = state.completedLessons.includes(activeLesson.id);
  const interviewList = activeLesson.interviewQuestions || [];
  const masteredList = state.masteredQuestions || [];

  const currentLessonIdx = activeTrack.lessons.findIndex((l) => l.id === activeLesson.id);
  const prevLesson = currentLessonIdx > 0 ? activeTrack.lessons[currentLessonIdx - 1] : null;
  const nextLesson =
    currentLessonIdx >= 0 && currentLessonIdx < activeTrack.lessons.length - 1
      ? activeTrack.lessons[currentLessonIdx + 1]
      : null;

  const trackQuizPool = activeTrack.lessons.flatMap((l) =>
    (l.interviewQuestions || []).map((q) => ({ ...q, topic: l.title }))
  );

  const combinedSpeechText = activeLesson.steps
    .map((s) => s.speechText)
    .filter(Boolean)
    .join(' ');
  const combinedNarratorText = activeLesson.steps
    .flatMap((s) => [s.title, s.body, s.example, s.callout])
    .filter(Boolean)
    .join('. ')
    .replace(/==/g, '');

  const handleCompleteLesson = () => {
    activeLesson.steps.forEach((s) => markStepComplete(activeLesson.id, s.id));
    markLessonComplete(activeLesson.id, activeLesson.xp || 40);
    setCelebrationToast(true);
    playSuccessChime();
  };

  return (
    <>

          {activeSectionModule && sectionQuizPool ? (
            <div className="dc-stack dc-animate-in">
              <Card>
                <CardHeader>
                  <div className="dc-row-between">
                    <div className="dc-row-wrap">
                      <Badge variant="success" size="sm" icon="zap">
                        Section Quiz
                      </Badge>
                      {sectionQuizRecord?.passed && (
                        <Badge variant="primary" size="sm" icon="award">
                          Best Score: {sectionQuizRecord.score}/{sectionQuizRecord.total} ({sectionQuizRecord.pct}%)
                        </Badge>
                      )}
                    </div>
                    <div className="dc-row-wrap">
                      <Button
                        size="sm"
                        variant="outline"
                        icon="chevronLeft"
                        onClick={() => openLesson(activeTrack.id, activeLesson.id, 0)}
                      >
                        Back to Lesson
                      </Button>
                      {nextModuleFirstLessonId && (
                        <Button
                          size="sm"
                          iconRight="chevronRight"
                          onClick={() => openLesson(activeTrack.id, nextModuleFirstLessonId, 0)}
                        >
                          Next Module
                        </Button>
                      )}
                    </div>
                  </div>
                  <h1 style={{ fontSize: '1.35rem', fontWeight: 800, marginTop: '0.65rem' }}>
                    {activeSectionModule.title} — Section Quiz
                  </h1>
                </CardHeader>
              </Card>

              <TimedMockQuiz
                key={`sec-${activeTrack.id}-${sectionQuizModIdx}`}
                questions={sectionQuizPool.questions}
                distractorPool={sectionQuizPool.distractorPool}
                questionCount={Math.min(10, sectionQuizPool.questions.length)}
                durationSeconds={120}
                badgeLabel="Section Assessment"
                title={`${activeSectionModule.title} Quiz (${Math.min(10, sectionQuizPool.questions.length)} Questions)`}
                description="Test what you learned across this module under a 2:00 timer. Score 60%+ to mark this section passed and earn +25 bonus XP."
                startLabel="Start Section Quiz (2:00)"
                finishLabel="Finish Section Quiz"
                retryLabel="Retake Section Quiz"
                onQuestionMastered={(qId) => {
                  if (!masteredList.includes(qId)) toggleMasteredQuestion(qId);
                }}
                onQuizComplete={(result) =>
                  recordSectionQuizResult(activeTrack.id, sectionQuizModIdx, result)
                }
              />
            </div>
          ) : (
            <Card>
            <CardHeader>
              <div className="dc-row-between">
                <div className="dc-row-wrap">
                  <Badge variant="primary" size="sm">
                    {lessonMode === 'interview'
                      ? 'Interview Prep'
                      : `Lesson ${currentLessonIdx + 1} of ${activeTrack.lessons.length}`}
                  </Badge>
                  <Badge variant="default" size="sm">{activeLesson.duration}</Badge>
                  {lessonDone && <Badge variant="success" size="sm" icon="checkCircle">Completed</Badge>}
                </div>

                <Button
                  variant={bookmarked ? 'primary' : 'outline'}
                  size="sm"
                  icon="bookmark"
                  onClick={() => toggleBookmark(activeTrack.id, activeLesson.id)}
                >
                  {bookmarked ? 'Saved' : 'Save'}
                </Button>
              </div>

              <h1 style={{ fontSize: '1.5rem', fontWeight: 800, marginTop: '12px', letterSpacing: '-0.02em' }}>
                {activeLesson.title}
              </h1>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginTop: '4px' }}>
                {activeLesson.summary}
              </p>

              {interviewList.length > 0 && (
                <div style={{ marginTop: '14px' }}>
                  <Tabs
                    activeKey={lessonMode}
                    onChange={setLessonMode}
                    items={[
                      { key: 'learn', label: 'Interactive Lesson' },
                      { key: 'interview', label: `Interview Q&A (${interviewList.length})` },
                    ]}
                  />
                </div>
              )}
            </CardHeader>

            <CardBody style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
              {lessonMode === 'interview' && interviewList.length > 0 ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', paddingTop: '8px' }}>
                  {interviewList.map((q, qIdx) => (
                    <InterviewQuestionCard
                      key={q.id}
                      item={q}
                      index={qIdx + 1}
                      mastered={masteredList.includes(q.id)}
                      onToggleMastered={() => toggleMasteredQuestion(q.id)}
                    />
                  ))}
                </div>
              ) : (
                <div className="dc-stack dc-animate-in">
                  <AudioNarrator
                    key={`${activeLesson.id}-${language}`}
                    title={activeLesson.title}
                    language={language}
                    speechText={combinedSpeechText || undefined}
                    text={combinedNarratorText}
                  />

                  {activeLesson.steps.map((section) => (
                    <div key={section.id} className="dc-stack dc-lesson-section">
                      <div>
                        <h2 className="dc-lesson-section-title">{section.title}</h2>
                        <p className="dc-lesson-section-body">
                          <HighlightedText text={section.body} />
                        </p>
                      </div>

                      {section.highlights && section.highlights.length > 0 && (
                        <div className="dc-highlights-card">
                          <Badge variant="warning" size="sm">Remember These Key Points</Badge>
                          <ul className="dc-highlights-list">
                            {section.highlights.map((item, hIdx) => (
                              <li key={hIdx}>
                                <HighlightedText text={item} />
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {section.image && (
                        <VisualFigure
                          src={section.image}
                          alt={section.title}
                          caption={section.imageCaption}
                          sourceLabel={section.imageSourceLabel}
                          sourceUrl={section.imageSourceUrl}
                        />
                      )}

                      {section.example && <ExampleBox example={section.example} />}

                      {section.callout && (
                        <div className="dc-callout">
                          <strong>Key Insight:</strong> <HighlightedText text={section.callout} />
                        </div>
                      )}

                      {section.diagramId && <FlowDiagram diagramId={section.diagramId} />}

                      {section.code && (
                        <CodeBlock
                          code={section.code}
                          language={section.codeLanguage || 'python'}
                          title={section.codeTitle}
                        />
                      )}

                      {section.simulatorId && <SimulatorView simulatorId={section.simulatorId} />}

                      {section.quiz && (
                        <QuizCard
                          quiz={section.quiz}
                          onCorrect={() => markStepComplete(activeLesson.id, section.id)}
                        />
                      )}
                    </div>
                  ))}

                  <div className="dc-lesson-footer">
                    <Button
                      variant="outline"
                      size="md"
                      icon="chevronLeft"
                      disabled={!prevLesson}
                      onClick={() => prevLesson && openLesson(activeTrack.id, prevLesson.id, 0)}
                    >
                      Previous Lesson
                    </Button>

                    <Button
                      variant="primary"
                      size="md"
                      iconRight="check"
                      onClick={handleCompleteLesson}
                    >
                      {lessonDone
                        ? 'Lesson Completed'
                        : `Complete Lesson (+${activeLesson.xp || 40} XP)`}
                    </Button>
                  </div>

                  {lessonDone && (
                    <div className="dc-example-box dc-animate-in dc-stack">
                      <div className="dc-row-between">
                        <div>
                          <Badge variant="success" size="sm" icon="award">Lesson Mastered</Badge>
                          <p style={{ marginTop: '0.35rem', fontWeight: 600 }}>
                            Great job completing {activeLesson.title}!
                          </p>
                        </div>
                        <div className="dc-row-wrap">
                          {trackQuizPool.length >= 4 && (
                            <Button
                              size="sm"
                              variant="outline"
                              icon="sparkles"
                              onClick={() => setPostQuizOpen((o) => !o)}
                            >
                              {postQuizOpen ? 'Hide Quiz Mode' : 'Practice Quiz Mode'}
                            </Button>
                          )}
                          {nextLesson ? (
                            <Button
                              size="sm"
                              iconRight="chevronRight"
                              onClick={() => openLesson(activeTrack.id, nextLesson.id, 0)}
                            >
                              Next: {nextLesson.title}
                            </Button>
                          ) : (
                            <div className="dc-row-wrap">
                              <Button
                                size="sm"
                                variant="outline"
                                icon="fileText"
                                onClick={() => exportCourseAsPdf(activeTrack, localizeLesson, language)}
                              >
                                Download Course PDF
                              </Button>
                              <Button
                                size="sm"
                                icon="clock"
                                onClick={() => openCourse(activeTrack.id, 'final-quiz')}
                              >
                                Take Final Course Quiz (Timed)
                              </Button>
                            </div>
                          )}
                        </div>
                      </div>

                      {postQuizOpen && (
                        <div className="dc-stack">
                          {interviewList.length > 0 && (
                            <FlashcardDeck
                              questions={interviewList.map((q) => ({ ...q, topic: activeLesson.title }))}
                              masteredIds={masteredList}
                              onMarkMastered={toggleMasteredQuestion}
                            />
                          )}
                          {trackQuizPool.length >= 4 && (
                            <TimedMockQuiz
                              questions={trackQuizPool}
                              onQuestionMastered={(qId) => {
                                if (!masteredList.includes(qId)) toggleMasteredQuestion(qId);
                              }}
                            />
                          )}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}
            </CardBody>
          </Card>
          )}
      <SuccessToast
        open={celebrationToast}
        title={`Lesson Complete! +${activeLesson.xp || 40} XP`}
        message={
          nextLesson
            ? `Unlocked next lesson: "${nextLesson.title}"`
            : `You finished "${activeLesson.title}" — course complete!`
        }
        actionLabel={nextLesson ? `Next: ${nextLesson.title}` : 'View Course Syllabus'}
        onAction={() => {
          setCelebrationToast(false);
          if (nextLesson) {
            openLesson(activeTrack.id, nextLesson.id, 0);
          } else {
            openCourse(activeTrack.id);
          }
        }}
        onClose={() => setCelebrationToast(false)}
      />
    </>
  );
}
