import { useRef, useState } from 'react';
import { useLearning } from '../../context/learningStore';
import { Badge, Button, Card, CardBody, CardHeader } from '../ui';

export function BookmarksView() {
  const {
    allTracks,
    state,
    openLesson,
    toggleBookmark,
    openDashboard,
    exportBackup,
    importBackup,
    resetProgress,
  } = useLearning();

  const fileInputRef = useRef(null);
  const [backupMsg, setBackupMsg] = useState(null);
  const [confirmReset, setConfirmReset] = useState(false);

  const savedItems = state.bookmarks
    .map((key) => {
      const [trackId, lessonId] = key.split(':');
      const track = allTracks.find((t) => t.id === trackId);
      const lesson = track?.lessons.find((l) => l.id === lessonId);
      return track && lesson ? { track, lesson } : null;
    })
    .filter(Boolean);

  const noteEntries = Object.entries(state.notes || {})
    .filter(([, text]) => text && text.trim().length > 0)
    .map(([lessonId, text]) => {
      for (const track of allTracks) {
        const lesson = track.lessons.find((l) => l.id === lessonId);
        if (lesson) return { track, lesson, text };
      }
      return null;
    })
    .filter(Boolean);

  const handleDownloadBackup = () => {
    const json = exportBackup();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `decode-learning-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setBackupMsg({ type: 'success', text: 'Backup JSON downloaded safely.' });
  };

  const handleFileRestore = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      importBackup(text);
      setBackupMsg({ type: 'success', text: 'Progress, notes, and custom lessons restored!' });
    } catch (err) {
      setBackupMsg({ type: 'warning', text: err.message || 'Could not restore backup file.' });
    }
    e.target.value = '';
  };

  return (
    <section className="dc-container dc-animate-in" style={{ paddingTop: '28px', paddingBottom: '56px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <h1 style={{ fontSize: '1.6rem', fontWeight: 800 }}>Saved, Notes &amp; Backup</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            Review bookmarked lessons, browse personal study notes, or export/restore your learning backup.
          </p>
        </div>
        <Button variant="outline" size="sm" icon="chevronLeft" onClick={openDashboard}>
          Back to Explore
        </Button>
      </div>

      {/* Backup & Restore Card */}
      <Card>
        <CardHeader>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
            <div>
              <h2 style={{ fontSize: '1.05rem', fontWeight: 700 }}>Progress &amp; Notes Backup</h2>
              <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                Export your XP ({state.xp} XP), completed lessons, notes, bookmarks, and custom AI tutorials as a JSON file.
              </p>
            </div>
            <Badge variant="primary" size="sm">Local Backup</Badge>
          </div>
        </CardHeader>
        <CardBody>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'center' }}>
            <Button size="sm" icon="copy" onClick={handleDownloadBackup}>
              Download Backup (.json)
            </Button>
            <Button variant="outline" size="sm" icon="plus" onClick={() => fileInputRef.current?.click()}>
              Restore From Backup
            </Button>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json,.json"
              style={{ display: 'none' }}
              onChange={handleFileRestore}
            />
            {!confirmReset ? (
              <Button variant="ghost" size="sm" onClick={() => setConfirmReset(true)}>
                Reset Progress
              </Button>
            ) : (
              <div style={{ display: 'inline-flex', gap: '6px', alignItems: 'center' }}>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => {
                    resetProgress();
                    setConfirmReset(false);
                    setBackupMsg({ type: 'warning', text: 'Local progress has been reset.' });
                  }}
                >
                  Confirm Reset
                </Button>
                <Button variant="ghost" size="sm" onClick={() => setConfirmReset(false)}>
                  Cancel
                </Button>
              </div>
            )}
          </div>

          {backupMsg && (
            <div className="dc-callout" style={{ marginTop: '12px' }}>
              {backupMsg.text}
            </div>
          )}
        </CardBody>
      </Card>

      {/* Bookmarked Tutorials */}
      <div>
        <h2 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '12px' }}>
          Bookmarked Tutorials ({savedItems.length})
        </h2>
        {savedItems.length === 0 ? (
          <Card>
            <CardBody style={{ padding: '24px', color: 'var(--text-muted)' }}>
              No bookmarked tutorials yet. Open any lesson and click <strong>Save</strong> to bookmark it here.
            </CardBody>
          </Card>
        ) : (
          <div className="dc-grid-tracks">
            {savedItems.map(({ track, lesson }) => (
              <Card key={`${track.id}-${lesson.id}`} interactive>
                <CardHeader>
                  <Badge variant="primary" size="sm">{track.title}</Badge>
                  <h3 style={{ fontSize: '1.05rem', fontWeight: 700, marginTop: '10px' }}>{lesson.title}</h3>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '6px' }}>
                    {lesson.summary}
                  </p>
                </CardHeader>
                <CardBody style={{ display: 'flex', gap: '8px' }}>
                  <Button size="sm" icon="play" onClick={() => openLesson(track.id, lesson.id, 0)}>
                    Open Lesson
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => toggleBookmark(track.id, lesson.id)}
                  >
                    Remove
                  </Button>
                </CardBody>
              </Card>
            ))}
          </div>
        )}
      </div>

      {/* Personal Study Notes */}
      <div>
        <h2 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '12px' }}>
          Personal Study Notes ({noteEntries.length})
        </h2>
        {noteEntries.length === 0 ? (
          <Card>
            <CardBody style={{ padding: '24px', color: 'var(--text-muted)' }}>
              No personal notes written yet. Use the <strong>Notes</strong> tab inside any lesson to jot takeaways.
            </CardBody>
          </Card>
        ) : (
          <div className="dc-grid-tracks">
            {noteEntries.map(({ track, lesson, text }) => (
              <Card key={`note-${lesson.id}`}>
                <CardHeader>
                  <Badge variant="secondary" size="sm">{track.title}</Badge>
                  <h3 style={{ fontSize: '1rem', fontWeight: 700, marginTop: '8px' }}>{lesson.title}</h3>
                </CardHeader>
                <CardBody style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', whiteSpace: 'pre-wrap' }}>
                    {text}
                  </p>
                  <Button size="sm" variant="outline" onClick={() => openLesson(track.id, lesson.id, 0)}>
                    Open Lesson
                  </Button>
                </CardBody>
              </Card>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
