import { useLearning } from '../../context/learningStore';
import { UI_COPY } from '../../data/translations';
import { Badge, Button, Card, CardBody, ProgressBar } from '../ui';
import './LandingSections.css';

export function HeroBanner() {
  const { allTracks, state, language, totalLessonsCount, openCourse, openLesson, openStudio, openInterviewBank } =
    useLearning();
  const copy = UI_COPY[language] || UI_COPY.en;

  const firstTrack = allTracks[0];
  const resumeTarget = state.lastVisited
    ? allTracks
        .find((t) => t.id === state.lastVisited.trackId)
        ?.lessons.find((l) => l.id === state.lastVisited.lessonId)
    : null;

  return (
    <Card className="dc-hero-card dc-animate-in">
      <CardBody className="dc-hero-body">
        <div className="dc-hero-grid">
          <div>
            <div className="dc-row-wrap">
              <Badge variant="primary" size="md" icon="sparkles">
                {copy.heroBadge}
              </Badge>
              <Badge variant="success" size="md">
                100% Free
              </Badge>
            </div>
            <h1 className="dc-hero-title">{copy.heroTitle}</h1>
            <p className="dc-hero-subtitle">{copy.heroSubtitle}</p>
            <div className="dc-row-wrap" style={{ marginTop: '1.125rem' }}>
              {resumeTarget ? (
                <Button
                  size="md"
                  icon="play"
                  onClick={() =>
                    openLesson(
                      state.lastVisited.trackId,
                      state.lastVisited.lessonId,
                      state.lastVisited.stepIndex || 0
                    )
                  }
                >
                  Resume: {resumeTarget.title}
                </Button>
              ) : (
                firstTrack && (
                  <Button size="md" icon="play" onClick={() => openCourse(firstTrack.id)}>
                    {copy.startCourse}
                  </Button>
                )
              )}
              <Button variant="outline" size="md" icon="award" onClick={openInterviewBank}>
                Interview Prep
              </Button>
              <Button variant="outline" size="md" icon="plus" onClick={openStudio}>
                {copy.createTutorial}
              </Button>
            </div>
          </div>

          <div className="dc-stack">
            <div className="dc-hero-preview">
              <img
                src="/images/ai-fundamentals.jpg"
                alt="Interactive AI & Systems Learning Platform"
                className="dc-hero-preview-img"
              />
            </div>

            <div className="dc-hero-stats-card">
            <div className="dc-row-between">
              <strong style={{ fontSize: '0.9rem' }}>Your Learning Progress</strong>
              <Badge variant="success" size="sm">{state.xp} XP</Badge>
            </div>
            <ProgressBar
              value={state.completedLessons.length}
              max={totalLessonsCount}
              label={`${state.completedLessons.length} of ${totalLessonsCount} lessons completed`}
              showPercent
            />
            <div className="dc-stat-grid">
              <div className="dc-stat-box">
                <div style={{ color: 'var(--text-muted)' }}>Tracks Available</div>
                <strong style={{ fontSize: '1.1rem' }}>{allTracks.length}</strong>
              </div>
              <div className="dc-stat-box">
                <div style={{ color: 'var(--text-muted)' }}>Interview Qs Mastered</div>
                <strong style={{ fontSize: '1.1rem' }}>{(state.masteredQuestions || []).length}</strong>
              </div>
            </div>
          </div>
          </div>
        </div>
      </CardBody>
    </Card>
  );
}
