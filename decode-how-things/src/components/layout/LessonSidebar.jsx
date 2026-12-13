import { useState } from 'react';
import { useLearning } from '../../context/learningStore';
import { localizeLesson } from '../../data/translations';
import { buildModuleQuizPool } from '../../utils/buildCourseFinalQuiz';
import { Badge, Icon, ProgressBar } from '../ui';
import './LessonSidebar.css';

export function LessonSidebar({ onSelectStep }) {
  const {
    activeTrack,
    allTracks,
    activeLesson: rawActiveLesson,
    activeRoute,
    state,
    language,
    openDashboard,
    openCourse,
    openLesson,
    openSectionQuiz,
    isLessonUnlocked,
  } = useLearning();

  const [toggledModules, setToggledModules] = useState({});

  if (!activeTrack || !rawActiveLesson) return null;

  const activeLesson = localizeLesson(rawActiveLesson, language);
  const completedLessonsCount = activeTrack.lessons.filter((l) =>
    state.completedLessons.includes(l.id)
  ).length;
  const activeSectionModIdx = activeRoute.sectionQuizModIdx;

  const modules =
    activeTrack.modules ||
    [
      {
        title: 'Course Foundations',
        lessonIds: activeTrack.lessons.map((l) => l.id),
      },
    ];

  return (
    <aside className="dc-sidebar-panel">
      <button
        type="button"
        className="dc-sidebar-back-btn"
        onClick={() => {
          openDashboard();
          if (onSelectStep) onSelectStep();
        }}
      >
        <Icon name="chevronLeft" size={14} />
        <span>All courses</span>
      </button>

      <div className="dc-sidebar-header">
        <div className="dc-row-between">
          <Badge variant="success" size="sm">Free</Badge>
          <span className="dc-mod-count">
            {completedLessonsCount}/{activeTrack.lessons.length} done
          </span>
        </div>
        <h3 className="dc-sidebar-title">{activeTrack.title}</h3>
        <ProgressBar
          value={completedLessonsCount}
          max={activeTrack.lessons.length || 1}
          variant={completedLessonsCount === activeTrack.lessons.length ? 'success' : 'default'}
        />
      </div>

      <nav className="dc-module-list" aria-label="Course curriculum navigation">
        {modules.map((mod, mIdx) => {
          const modLessons = mod.lessonIds
            .map((id) => activeTrack.lessons.find((l) => l.id === id))
            .filter(Boolean);
          const containsActive =
            activeSectionModIdx === mIdx ||
            (activeSectionModIdx === null && modLessons.some((l) => l.id === activeLesson.id));
          const modKey = `${activeTrack.id}-${mIdx}`;
          const isOpen =
            toggledModules[modKey] !== undefined
              ? toggledModules[modKey]
              : containsActive || mIdx <= 1;
          const doneInMod = modLessons.filter((l) =>
            state.completedLessons.includes(l.id)
          ).length;
          const isModComplete = modLessons.length > 0 && doneInMod === modLessons.length;
          const modQuizPool = buildModuleQuizPool(activeTrack, mod, allTracks);
          const sectionQuizKey = `${activeTrack.id}:${mIdx}`;
          const sectionQuizRecord = state.sectionQuizzes?.[sectionQuizKey];
          const isSectionQuizActive = activeSectionModIdx === mIdx;

          return (
            <div key={modKey} className="dc-module-group">
              <button
                type="button"
                aria-expanded={isOpen}
                className={`dc-module-trigger ${
                  isModComplete ? 'completed' : containsActive ? 'active' : ''
                }`}
                onClick={() =>
                  setToggledModules((prev) => ({
                    ...prev,
                    [modKey]: !isOpen,
                  }))
                }
              >
                <span className={`dc-chevron ${isOpen ? 'open' : ''}`}>
                  <Icon name="chevronRight" size={14} />
                </span>
                <span style={{ flex: 1, lineHeight: 1.35 }}>{mod.title}</span>
                <span className="dc-mod-badges">
                  {modQuizPool.questions.length > 0 && (
                    <span className="dc-mod-q-pill" title={`${modQuizPool.questions.length} quiz & interview questions`}>
                      {modQuizPool.questions.length} Qs
                    </span>
                  )}
                  <span className={`dc-mod-pill ${isModComplete ? 'done' : ''}`}>
                    {doneInMod}/{modLessons.length}
                  </span>
                </span>
              </button>

              {isOpen && (
                <div className="dc-timeline-list">
                  {modLessons.map((rawItem, lIdx) => {
                    const lesson = localizeLesson(rawItem, language);
                    const isCurrentLesson =
                      activeSectionModIdx === null && lesson.id === activeLesson.id;
                    const isLessonDone = state.completedLessons.includes(lesson.id);
                    const unlocked = isLessonUnlocked(activeTrack.id, lesson.id);
                    const nodeLabel = String(lIdx + 1).padStart(2, '0');
                    const stepQuizCount = lesson.steps.filter((s) => s.quiz).length;
                    const iqCount = (lesson.interviewQuestions || []).length;
                    const lessonQTotal = stepQuizCount + iqCount;

                    return (
                      <div key={lesson.id} className="dc-timeline-lesson-wrap">
                        <button
                          type="button"
                          disabled={!unlocked}
                          title={unlocked ? lesson.title : 'Complete previous lesson to unlock'}
                          className={`dc-timeline-btn ${isCurrentLesson ? 'active' : ''} ${
                            isLessonDone ? 'done' : ''
                          } ${!unlocked ? 'locked' : ''}`}
                          onClick={() => {
                            if (!unlocked) return;
                            openLesson(activeTrack.id, lesson.id, 0);
                            if (onSelectStep) onSelectStep();
                          }}
                        >
                          <span className="dc-timeline-node">
                            {!unlocked ? (
                              <Icon name="lock" size={11} />
                            ) : isLessonDone ? (
                              <Icon name="check" size={12} />
                            ) : (
                              nodeLabel
                            )}
                          </span>

                          <span className="dc-timeline-meta">
                            <span className="dc-timeline-title">{lesson.title}</span>
                            <span className="dc-timeline-duration">
                              {lesson.duration}
                              {lessonQTotal > 0 ? ` · ${lessonQTotal} Qs` : ''}
                            </span>
                          </span>
                        </button>
                      </div>
                    );
                  })}

                  {modQuizPool.questions.length > 0 && (
                    <button
                      type="button"
                      className={`dc-section-quiz-card ${
                        isSectionQuizActive ? 'active' : ''
                      } ${sectionQuizRecord?.passed ? 'passed' : ''}`}
                      onClick={() => {
                        openSectionQuiz(activeTrack.id, mIdx);
                        if (onSelectStep) onSelectStep();
                      }}
                    >
                      <span className="dc-section-quiz-icon">
                        <Icon name="zap" size={13} filled />
                      </span>
                      <span className="dc-timeline-meta">
                        <span className="dc-section-quiz-title">Section quiz</span>
                        <span className="dc-section-quiz-sub">
                          {sectionQuizRecord?.passed
                            ? `Passed · ${sectionQuizRecord.pct}%`
                            : `${modQuizPool.questions.length} questions`}
                        </span>
                      </span>
                    </button>
                  )}
                </div>
              )}
            </div>
          );
        })}

        <div className="dc-sidebar-final-quiz">
          {(() => {
            const allDone =
              activeTrack.lessons.length > 0 &&
              completedLessonsCount === activeTrack.lessons.length;
            const quizRecord = state.courseQuizzes?.[activeTrack.id];
            return (
              <button
                type="button"
                disabled={!allDone}
                title={
                  allDone
                    ? 'Launch Final Timed Course Quiz'
                    : 'Complete all lessons in this course to unlock'
                }
                className={`dc-final-quiz-btn ${quizRecord?.passed ? 'passed' : ''} ${
                  !allDone ? 'locked' : ''
                }`}
                onClick={() => {
                  if (allDone) {
                    openCourse(activeTrack.id, 'final-quiz');
                    if (onSelectStep) onSelectStep();
                  }
                }}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                  <Icon name={quizRecord?.passed ? 'award' : 'clock'} size={14} />
                  <span>Final Course Quiz</span>
                </span>
                {!allDone ? (
                  <Icon name="lock" size={13} />
                ) : (
                  <Badge variant={quizRecord?.passed ? 'success' : 'primary'} size="sm">
                    {quizRecord?.passed ? `${quizRecord.pct}%` : 'Timed'}
                  </Badge>
                )}
              </button>
            );
          })()}
        </div>
      </nav>
    </aside>
  );
}
