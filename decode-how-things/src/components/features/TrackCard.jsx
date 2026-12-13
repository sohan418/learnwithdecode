import { useLearning } from '../../context/learningStore';
import { localizeLesson } from '../../data/translations';
import { Badge, Button, Card, CardBody, CardFooter, CardHeader, Icon, ProgressBar } from '../ui';
import './TrackCard.css';

export function TrackCard({ track }) {
  const { state, language, openLesson, openCourse, isLessonUnlocked } = useLearning();

  const completedInTrack = track.lessons.filter((l) =>
    state.completedLessons.includes(l.id)
  ).length;
  const moduleCount = track.modules?.length || 1;
  const previewLessons = track.lessons.slice(0, 2);

  return (
    <Card interactive className="dc-track-card">
      <div className="dc-track-top">
        {track.coverImage && (
          <div className="dc-cover-box">
            <img
              src={track.coverImage}
              alt={track.title}
              loading="lazy"
              className="dc-cover-img"
            />
          </div>
        )}
        <CardHeader>
          <div className="dc-row-between">
            <span className="dc-track-icon">
              <Icon name={track.icon} size={18} />
            </span>
            <div className="dc-row-wrap">
              <Badge variant="success" size="sm">Free</Badge>
              <Badge variant={track.difficulty === 'Beginner' ? 'default' : 'primary'} size="sm">
                {track.difficulty}
              </Badge>
            </div>
          </div>

          <h3 className="dc-track-title">{track.title}</h3>
          <p className="dc-track-desc">{track.description}</p>
        </CardHeader>

        <CardBody className="dc-track-body">
          <ProgressBar
            value={completedInTrack}
            max={track.lessons.length || 1}
            variant={completedInTrack === track.lessons.length ? 'success' : 'default'}
            label={`${moduleCount} ${moduleCount === 1 ? 'module' : 'modules'} · ${completedInTrack}/${track.lessons.length} lessons · ~${track.estimatedMinutes} min`}
            showPercent
          />

          <div className="dc-track-preview-list">
            {previewLessons.map((rawLesson) => {
              const lesson = localizeLesson(rawLesson, language);
              const done = state.completedLessons.includes(lesson.id);
              const unlocked = isLessonUnlocked(track.id, lesson.id);
              return (
                <button
                  key={lesson.id}
                  type="button"
                  disabled={!unlocked}
                  className="dc-list-btn"
                  style={{ opacity: unlocked ? 1 : 0.6, cursor: unlocked ? 'pointer' : 'not-allowed' }}
                  onClick={() => unlocked && openLesson(track.id, lesson.id, 0)}
                >
                  <span className="dc-list-btn-text">{lesson.title}</span>
                  <Icon name={done ? 'checkCircle' : unlocked ? 'chevronRight' : 'lock'} size={14} />
                </button>
              );
            })}
            {track.lessons.length > 2 && (
              <div className="dc-track-more">
                +{track.lessons.length - 2} more lessons in full syllabus
              </div>
            )}
          </div>
        </CardBody>
      </div>

      <CardFooter>
        <Button
          size="sm"
          iconRight="chevronRight"
          className="dc-btn-full"
          onClick={() => openCourse(track.id)}
        >
          {completedInTrack > 0 && completedInTrack < track.lessons.length
            ? 'Continue Course'
            : completedInTrack === track.lessons.length
            ? 'Review Course'
            : 'View Course Syllabus'}
        </Button>
      </CardFooter>
    </Card>
  );
}
