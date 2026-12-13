import { useMemo, useState } from 'react';
import { useLearning } from '../../context/learningStore';
import { Badge, Button, Card, CardBody, Dropdown, Input, ProgressBar, Tabs } from '../ui';
import { FlashcardDeck } from './FlashcardDeck';
import { InterviewQuestionCard } from './InterviewQuestionCard';
import { TimedMockQuiz } from './TimedMockQuiz';

export function InterviewBankView() {
  const { allTracks, state, toggleMasteredQuestion, openDashboard, openLesson } = useLearning();
  const [selectedTrack, setSelectedTrack] = useState('all');
  const [levelFilter, setLevelFilter] = useState('all');
  const [query, setQuery] = useState('');
  const [mode, setMode] = useState('list'); // 'list' | 'flashcards' | 'timed'

  const allQuestions = useMemo(() => {
    const items = [];
    for (const track of allTracks) {
      for (const lesson of track.lessons) {
        for (const q of lesson.interviewQuestions || []) {
          items.push({
            ...q,
            trackId: track.id,
            trackTitle: track.title,
            lessonId: lesson.id,
            topic: lesson.title,
          });
        }
      }
    }
    return items;
  }, [allTracks]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allQuestions.filter((item) => {
      if (selectedTrack !== 'all' && item.trackId !== selectedTrack) return false;
      if (levelFilter === 'code' && !item.code) return false;
      if (levelFilter !== 'all' && levelFilter !== 'code' && item.level !== levelFilter) return false;
      if (!q) return true;
      return (
        item.question.toLowerCase().includes(q) ||
        item.shortAnswer.toLowerCase().includes(q) ||
        item.topic.toLowerCase().includes(q) ||
        (item.code && item.code.toLowerCase().includes(q))
      );
    });
  }, [allQuestions, selectedTrack, levelFilter, query]);

  const masteredList = state.masteredQuestions || [];
  const masteredCount = allQuestions.filter((q) => masteredList.includes(q.id)).length;

  return (
    <section className="dc-container dc-animate-in" style={{ paddingTop: '28px', paddingBottom: '56px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <Badge variant="primary" size="sm" icon="award">
            Interview Prep Hub
          </Badge>
          <h1 style={{ fontSize: '1.65rem', fontWeight: 800, marginTop: '8px' }}>
            AI, LLM &amp; Systems Interview Questions
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '4px' }}>
            Crisp short answers for quick recall, paired with deep explanations and interviewer tips.
          </p>
        </div>

        <Button variant="outline" size="sm" icon="chevronLeft" onClick={openDashboard}>
          Back to Explore
        </Button>
      </div>

      <Card style={{ marginBottom: '1rem' }}>
        <CardBody style={{ padding: '1rem 1.25rem' }}>
          <div className="dc-row-between" style={{ gap: '1rem' }}>
            <div style={{ flex: 1, minWidth: '14rem' }}>
              <ProgressBar
                value={masteredCount}
                max={allQuestions.length || 1}
                label={`Practiced ${masteredCount} of ${allQuestions.length} interview questions`}
                showPercent
              />
            </div>
            <Tabs
              activeKey={mode}
              onChange={setMode}
              items={[
                { key: 'list', label: 'Q&A List' },
                { key: 'flashcards', label: 'Flashcards' },
                { key: 'timed', label: 'Timed Quiz' },
              ]}
            />
          </div>
        </CardBody>
      </Card>

      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          <Button
            variant={selectedTrack === 'all' ? 'primary' : 'outline'}
            size="sm"
            onClick={() => setSelectedTrack('all')}
          >
            All Topics ({allQuestions.length})
          </Button>
          {allTracks
            .filter((t) => t.lessons.some((l) => (l.interviewQuestions || []).length > 0))
            .map((track) => (
              <Button
                key={track.id}
                variant={selectedTrack === track.id ? 'primary' : 'outline'}
                size="sm"
                onClick={() => setSelectedTrack(track.id)}
              >
                {track.title}
              </Button>
            ))}
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center', flex: '1 1 16rem' }}>
          <div style={{ flex: '1 1 10.5rem', minWidth: '10.5rem' }}>
            <Dropdown
              size="sm"
              value={levelFilter}
              onChange={setLevelFilter}
              options={[
                { value: 'all', label: 'All Question Types' },
                { value: 'Must-Know', label: 'Must-Know Only' },
                { value: 'Common', label: 'Common' },
                { value: 'Deep Dive', label: 'Deep Dive' },
                { value: 'code', label: 'Code-Level Q&A', icon: 'code' },
              ]}
            />
          </div>
          <div style={{ flex: '2 1 13rem', minWidth: '12rem' }}>
            <Input
              icon="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search interview questions..."
              aria-label="Search interview questions"
            />
          </div>
        </div>
      </div>

      {mode === 'flashcards' ? (
        <FlashcardDeck
          questions={filtered}
          masteredIds={masteredList}
          onMarkMastered={toggleMasteredQuestion}
        />
      ) : mode === 'timed' ? (
        <TimedMockQuiz
          questions={filtered.length >= 4 ? filtered : allQuestions}
          distractorPool={allQuestions}
          onQuestionMastered={(qId) => {
            if (!masteredList.includes(qId)) toggleMasteredQuestion(qId);
          }}
        />
      ) : (
        <div className="dc-stack dc-stagger">
          {filtered.map((item, idx) => (
            <div key={item.id} style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <InterviewQuestionCard
                item={item}
                index={idx + 1}
                mastered={masteredList.includes(item.id)}
                onToggleMastered={() => toggleMasteredQuestion(item.id)}
              />
              <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                <Button
                  variant="ghost"
                  size="sm"
                  iconRight="chevronRight"
                  onClick={() => openLesson(item.trackId, item.lessonId, 0)}
                >
                  Review Lesson: {item.topic}
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
