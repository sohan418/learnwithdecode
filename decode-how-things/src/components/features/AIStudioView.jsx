import { useState } from 'react';
import { useLearning } from '../../context/learningStore';
import { Badge, Button, Card, CardBody, CardHeader, Dropdown, Input, Textarea } from '../ui';

function buildStructuredLesson(topic, category, difficulty, goal) {
  const cleanTopic = topic.trim();
  const slug = cleanTopic.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'custom-lesson';
  const focusNote = goal.trim() || `Understand the core architecture, intuition, and practical implementation of ${cleanTopic}.`;

  return {
    id: `${slug}-${Date.now()}`,
    title: cleanTopic,
    duration: '12 min',
    xp: 60,
    summary: focusNote,
    steps: [
      {
        id: 'step-1',
        title: `Core Intuition: What is ${cleanTopic}?`,
        body: `${cleanTopic} (${difficulty} level · ${category}) solves a specific engineering problem by breaking complex workflows into clear, repeatable transformations. ${focusNote}`,
        callout: `Start with the mental model: identify the inputs, the transformation step, and what makes ${cleanTopic} scale reliably.`,
      },
      {
        id: 'step-2',
        title: 'Practical Code Pattern',
        body: `Below is a starter template illustrating how ${cleanTopic} can be modeled cleanly in code.`,
        codeTitle: `${slug.replace(/-/g, '_')}.py`,
        codeLanguage: 'python',
        code: `def decode_${slug.replace(/-/g, '_')}(input_data):
    """Starter mental model for ${cleanTopic}."""
    # 1. Validate & normalize input
    prepared = str(input_data).strip()
    # 2. Apply core transformation
    return {"topic": "${cleanTopic}", "processed": prepared}

print(decode_${slug.replace(/-/g, '_')}("sample input"))`,
      },
      {
        id: 'step-3',
        title: 'Quick Knowledge Check',
        body: `Verify your understanding of ${cleanTopic} before marking this lesson complete.`,
        quiz: {
          question: `What is the best first step when applying ${cleanTopic} in a real project?`,
          options: [
            'Define clear inputs, expected outputs, and failure boundaries first',
            'Skip testing and deploy straight to production',
            'Avoid modular components and keep everything in one global function',
            'Disable error handling to improve speed',
          ],
          correctIndex: 0,
          explanation:
            'Every reliable system starts by clarifying inputs, outputs, and edge cases before scaling complexity.',
        },
      },
    ],
  };
}

export function AIStudioView() {
  const { addCustomLesson, openDashboard } = useLearning();
  const [topic, setTopic] = useState('');
  const [category, setCategory] = useState('ai-ml');
  const [difficulty, setDifficulty] = useState('Beginner');
  const [goal, setGoal] = useState('');

  const handleGenerate = (e) => {
    e.preventDefault();
    if (!topic.trim()) return;
    const lesson = buildStructuredLesson(topic, category, difficulty, goal);
    addCustomLesson(topic.trim(), category, difficulty, lesson);
  };

  return (
    <section className="dc-container dc-animate-in" style={{ paddingTop: '28px', paddingBottom: '56px', maxWidth: '780px' }}>
      <div style={{ marginBottom: '16px' }}>
        <Button variant="outline" size="sm" icon="chevronLeft" onClick={openDashboard}>
          Back to Tracks
        </Button>
      </div>

      <Card>
        <CardHeader>
          <Badge variant="primary" size="sm" icon="sparkles">
            AI Tutorial Studio
          </Badge>
          <h1 style={{ fontSize: '1.6rem', fontWeight: 800, marginTop: '10px' }}>
            Generate a Custom Learning Tutorial
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', marginTop: '4px' }}>
            Enter any AI, programming, or systems topic to create a structured 3-step tutorial with code examples and a quiz.
          </p>
        </CardHeader>

        <CardBody>
          <form onSubmit={handleGenerate} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '6px' }}>
                Topic Name
              </label>
              <Input
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="e.g., LoRA Fine-Tuning, Docker Containers, Vector Databases..."
                required
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '14px' }}>
              <Dropdown
                label="Subject Area"
                value={category}
                onChange={setCategory}
                options={[
                  { value: 'ai-ml', label: 'AI & Deep Learning', icon: 'brain' },
                  { value: 'llms', label: 'LLMs & Agents', icon: 'sparkles' },
                  { value: 'systems', label: 'Systems & Web', icon: 'network' },
                  { value: 'math', label: 'Math & Algorithms', icon: 'cpu' },
                ]}
              />

              <Dropdown
                label="Difficulty"
                value={difficulty}
                onChange={setDifficulty}
                options={[
                  { value: 'Beginner', label: 'Beginner', description: 'Intuition & fundamentals first' },
                  { value: 'Intermediate', label: 'Intermediate', description: 'Applied workflows & trade-offs' },
                  { value: 'Advanced', label: 'Advanced', description: 'Deep architecture & internals' },
                ]}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '6px' }}>
                Learning Goal (Optional)
              </label>
              <Textarea
                rows={3}
                value={goal}
                onChange={(e) => setGoal(e.target.value)}
                placeholder="What should this tutorial focus on?"
              />
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
              <Button type="submit" size="md" icon="sparkles" disabled={!topic.trim()}>
                Create &amp; Open Tutorial
              </Button>
            </div>
          </form>
        </CardBody>
      </Card>
    </section>
  );
}
