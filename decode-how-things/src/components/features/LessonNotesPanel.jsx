import { useLearning } from '../../context/learningStore';
import { Badge, Card, CardBody, CardHeader, Textarea } from '../ui';

export function LessonNotesPanel() {
  const { activeLesson, state, saveNote } = useLearning();
  if (!activeLesson) return null;

  const noteText = state.notes[activeLesson.id] || '';

  return (
    <Card>
      <CardHeader>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <strong style={{ fontSize: '0.92rem' }}>Personal Notes</strong>
          <Badge variant="success" size="sm">Auto-saved</Badge>
        </div>
        <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '4px' }}>
          Jot formulas, analogies, or reminders for {activeLesson.title}
        </p>
      </CardHeader>
      <CardBody>
        <Textarea
          rows={10}
          value={noteText}
          onChange={(e) => saveNote(activeLesson.id, e.target.value)}
          placeholder="Write your study notes here..."
        />
      </CardBody>
    </Card>
  );
}
