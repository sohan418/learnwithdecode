import { useLearning } from '../../context/learningStore';
import { localizeLesson } from '../../data/translations';
import { exportCourseAsPdf } from '../../utils/exportCoursePdf';
import { Badge, Button, Card, CardBody, CardFooter, CardHeader, Icon, ProgressBar } from '../ui';
import './ProgressDashboardView.css';

function resolveRankLabel(xp) {
  if (xp >= 500) return 'AI Architect';
  if (xp >= 250) return 'Builder';
  if (xp >= 100) return 'Practitioner';
  return 'Explorer';
}

export function ProgressDashboardView() {
  const {
    allTracks,
    totalLessonsCount,
    state,
    language,
    openDashboard,
    openCourse,
    openLesson,
    openSectionQuiz,
    openInterviewBank,
  } = useLearning();

  const completedLessonsCount = state.completedLessons.length;
  const totalInterviewQuestions = allTracks.reduce(
    (sum, t) =>
      sum + t.lessons.reduce((lSum, l) => lSum + (l.interviewQuestions?.length || 0), 0),
    0
  );
  const sectionQuizzesPassed = Object.values(state.sectionQuizzes || {}).filter(
    (q) => q?.passed
  ).length;
  const courseQuizzesPassed = Object.values(state.courseQuizzes || {}).filter(
    (q) => q?.passed
  ).length;
  const totalStepQuizzes = allTracks.reduce(
    (sum, t) =>
      sum +
      t.lessons.reduce(
        (lSum, l) => lSum + l.steps.filter((s) => Boolean(s.quiz)).length,
        0
      ),
    0
  );
  const completedStepQuizzes = allTracks.reduce(
    (sum, t) =>
      sum +
      t.lessons.reduce((lSum, l) => {
        const lessonDone = state.completedLessons.includes(l.id);
        const doneSteps = state.completedSteps[l.id] || [];
        return (
          lSum +
          l.steps.filter((s) => s.quiz && (lessonDone || doneSteps.includes(s.id))).length
        );
      }, 0),
    0
  );
  const completedCoursesCount = allTracks.filter(
    (t) =>
      t.lessons.length > 0 &&
      t.lessons.every((l) => state.completedLessons.includes(l.id))
  ).length;

  const resumeTrack =
    (state.lastVisited && allTracks.find((t) => t.id === state.lastVisited.trackId)) ||
    allTracks[0];
  const resumeLessonRaw =
    (state.lastVisited &&
      resumeTrack?.lessons.find((l) => l.id === state.lastVisited.lessonId)) ||
    resumeTrack?.lessons.find((l) => !state.completedLessons.includes(l.id)) ||
    resumeTrack?.lessons[0];
  const resumeLesson = resumeLessonRaw ? localizeLesson(resumeLessonRaw, language) : null;

  return (
    <div className="dc-container dc-progress-page dc-animate-in">
      <div className="dc-progress-header">
        <div>
          <Badge variant="primary" size="sm" icon="barChart">
            Learning Analytics
          </Badge>
          <h1 className="dc-progress-title">Course Progress Dashboard</h1>
          <p className="dc-progress-sub">
            Track module completion, section quizzes, final assessments, and interview prep across every course.
          </p>
        </div>
        <div className="dc-row-wrap">
          <Button variant="outline" size="sm" icon="compass" onClick={openDashboard}>
            Browse Courses
          </Button>
          <Button variant="outline" size="sm" icon="award" onClick={openInterviewBank}>
            Interview Hub
          </Button>
        </div>
      </div>

      {/* Top KPI Cards */}
      <div className="dc-kpi-grid dc-stagger">
        <Card>
          <CardBody className="dc-kpi-card">
            <Badge variant="success" size="sm" icon="award">
              Total XP
            </Badge>
            <div className="dc-kpi-value">{state.xp} XP</div>
            <span className="dc-kpi-meta">Rank: {resolveRankLabel(state.xp)}</span>
          </CardBody>
        </Card>

        <Card>
          <CardBody className="dc-kpi-card">
            <Badge variant="primary" size="sm" icon="book">
              Lessons Done
            </Badge>
            <div className="dc-kpi-value">
              {completedLessonsCount} / {totalLessonsCount}
            </div>
            <div className="dc-kpi-progress">
              <ProgressBar
                value={completedLessonsCount}
                max={totalLessonsCount || 1}
                variant={completedLessonsCount === totalLessonsCount ? 'success' : 'default'}
                showPercent
              />
            </div>
          </CardBody>
        </Card>

        <Card>
          <CardBody className="dc-kpi-card">
            <Badge variant="secondary" size="sm" icon="zap">
              Quizzes Passed
            </Badge>
            <div className="dc-kpi-value">
              {completedStepQuizzes + sectionQuizzesPassed + courseQuizzesPassed}
            </div>
            <span className="dc-kpi-meta">
              {completedStepQuizzes}/{totalStepQuizzes} lesson · {sectionQuizzesPassed} section · {courseQuizzesPassed} final ({completedCoursesCount}/{allTracks.length} courses done)
            </span>
          </CardBody>
        </Card>

        <Card>
          <CardBody className="dc-kpi-card">
            <Badge variant="warning" size="sm" icon="sparkles">
              Interview Q&amp;As
            </Badge>
            <div className="dc-kpi-value">
              {state.masteredQuestions.length} / {totalInterviewQuestions}
            </div>
            <span className="dc-kpi-meta">
              {state.bookmarks.length} bookmarked · {Object.keys(state.notes || {}).length} notes saved
            </span>
          </CardBody>
        </Card>
      </div>

      {/* Resume Banner */}
      {resumeTrack && resumeLesson && (
        <Card className="dc-resume-card">
          <CardBody className="dc-row-between">
            <div>
              <Badge variant="primary" size="sm" icon="play">
                {state.lastVisited ? 'Resume Where You Left Off' : 'Recommended Next Step'}
              </Badge>
              <h2 className="dc-course-prog-title">{resumeLesson.title}</h2>
              <p className="dc-course-prog-meta">
                {resumeTrack.title} · Step {(state.lastVisited?.stepIndex || 0) + 1} of{' '}
                {resumeLesson.steps.length} · {resumeLesson.duration}
              </p>
            </div>
            <Button
              size="md"
              icon="play"
              onClick={() =>
                openLesson(
                  resumeTrack.id,
                  resumeLesson.id,
                  state.lastVisited?.lessonId === resumeLesson.id
                    ? state.lastVisited?.stepIndex || 0
                    : 0
                )
              }
            >
              Continue Lesson
            </Button>
          </CardBody>
        </Card>
      )}

      {/* Per-Course Breakdown */}
      <div className="dc-course-progress-grid dc-stagger">
        {allTracks.map((track) => {
          const doneCount = track.lessons.filter((l) =>
            state.completedLessons.includes(l.id)
          ).length;
          const totalCount = track.lessons.length || 1;
          const courseComplete = doneCount === track.lessons.length && track.lessons.length > 0;
          const statusVariant = courseComplete
            ? 'success'
            : doneCount > 0
            ? 'primary'
            : 'default';
          const statusLabel = courseComplete
            ? 'Completed'
            : doneCount > 0
            ? 'In Progress'
            : 'Not Started';

          const nextLesson =
            track.lessons.find((l) => !state.completedLessons.includes(l.id)) ||
            track.lessons[0];

          const modules =
            track.modules ||
            [{ title: 'Course Lessons', lessonIds: track.lessons.map((l) => l.id) }];

          const finalQuiz = state.courseQuizzes?.[track.id];

          return (
            <Card key={track.id} hoverable>
              <CardHeader>
                <div className="dc-row-between">
                  <div className="dc-row-wrap">
                    <Badge variant="primary" size="sm" icon={track.icon}>
                      {track.difficulty}
                    </Badge>
                    <Badge variant={statusVariant} size="sm">
                      {statusLabel}
                    </Badge>
                  </div>
                  <span className="dc-course-prog-meta">
                    {doneCount}/{track.lessons.length} lessons
                  </span>
                </div>
                <h3 className="dc-course-prog-title">{track.title}</h3>
              </CardHeader>

              <CardBody className="dc-stack">
                <ProgressBar
                  value={doneCount}
                  max={totalCount}
                  variant={courseComplete ? 'success' : 'default'}
                  label={`${doneCount} of ${track.lessons.length} lessons completed`}
                  showPercent
                />

                <div className="dc-mod-breakdown">
                  {modules.map((mod, mIdx) => {
                    const modLessons = mod.lessonIds
                      .map((id) => track.lessons.find((l) => l.id === id))
                      .filter(Boolean);
                    const doneInMod = modLessons.filter((l) =>
                      state.completedLessons.includes(l.id)
                    ).length;
                    const secQuiz = state.sectionQuizzes?.[`${track.id}:${mIdx}`];

                    return (
                      <div key={mIdx} className="dc-mod-prog-row">
                        <div className="dc-mod-prog-top">
                          <span className="dc-mod-prog-name">{mod.title}</span>
                          <div className="dc-mod-prog-badges">
                            <Badge
                              variant={doneInMod === modLessons.length ? 'success' : 'default'}
                              size="sm"
                            >
                              {doneInMod}/{modLessons.length}
                            </Badge>
                            <button
                              type="button"
                              title="Open Module Section Quiz"
                              className="dc-badge-btn"
                              onClick={() => openSectionQuiz(track.id, mIdx)}
                            >
                              <Badge
                                variant={secQuiz?.passed ? 'success' : 'secondary'}
                                size="sm"
                                icon="zap"
                              >
                                {secQuiz?.passed ? `${secQuiz.pct}%` : 'Quiz'}
                              </Badge>
                            </button>
                          </div>
                        </div>
                        <ProgressBar
                          value={doneInMod}
                          max={modLessons.length || 1}
                          variant={doneInMod === modLessons.length ? 'success' : 'default'}
                        />
                      </div>
                    );
                  })}
                </div>

                <div className={`dc-assessment-strip ${finalQuiz?.passed ? 'passed' : ''}`}>
                  <span className="dc-strip-label">
                    <Icon name={finalQuiz?.passed ? 'award' : courseComplete ? 'clock' : 'lock'} size={14} />
                    <span>Final Course Quiz</span>
                  </span>
                  <Badge
                    variant={finalQuiz?.passed ? 'success' : courseComplete ? 'primary' : 'default'}
                    size="sm"
                  >
                    {finalQuiz?.passed
                      ? `Passed (${finalQuiz.pct}%)`
                      : finalQuiz
                      ? `Attempted (${finalQuiz.pct}%)`
                      : courseComplete
                      ? 'Ready to Take'
                      : `${track.lessons.length - doneCount} left`}
                  </Badge>
                </div>
              </CardBody>

              <CardFooter>
                <div className="dc-row-between">
                  <Button
                    size="sm"
                    variant="outline"
                    icon="fileText"
                    onClick={() => exportCourseAsPdf(track, localizeLesson, language)}
                  >
                    Course PDF
                  </Button>
                  <div className="dc-row-wrap">
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => openCourse(track.id, courseComplete ? 'final-quiz' : null)}
                    >
                      {courseComplete ? 'Final Quiz' : 'Syllabus'}
                    </Button>
                    {nextLesson && (
                      <Button
                        size="sm"
                        icon="play"
                        onClick={() => openLesson(track.id, nextLesson.id, 0)}
                      >
                        {courseComplete ? 'Review' : doneCount > 0 ? 'Continue' : 'Start'}
                      </Button>
                    )}
                  </div>
                </div>
              </CardFooter>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
