import { useMemo, useState } from 'react';
import { CATEGORIES } from '../../data/curriculum';
import { useLearning } from '../../context/learningStore';
import { Badge, Button, Card, CardBody, CardHeader, Icon, Input } from '../ui';
import { HeroBanner } from './HeroBanner';
import { TrackCard } from './TrackCard';
import './LandingSections.css';

const PLATFORM_FEATURES = [
  {
    icon: 'sliders',
    title: 'Interactive Visual Simulators',
    desc: 'Tune weights, learning rates, tokenizers, self-attention heatmaps, and B-Trees live in the browser.',
  },
  {
    icon: 'layers',
    title: 'Flowcharts & Illustrations',
    desc: 'Every topic includes visual architecture flowcharts and custom diagrams for instant intuition.',
  },
  {
    icon: 'book',
    title: 'Short Definitions + Real Examples',
    desc: 'Skip dry textbook jargon with everyday examples like Gmail spam filters, Netflix vectors, and Face ID.',
  },
  {
    icon: 'award',
    title: 'Interview Prep Built-In',
    desc: 'Must-know interview questions with crisp short answers, deep explanations, and tips inside every lesson.',
  },
  {
    icon: 'volume',
    title: 'EN + Hinglish + Audio',
    desc: 'Switch seamlessly between English and Hinglish, and listen to lessons hands-free with audio narration.',
  },
  {
    icon: 'bookmark',
    title: 'Notes & JSON Backup',
    desc: 'Save personal study notes, bookmark lessons, and export/restore your full progress anytime.',
  },
];

const ROADMAP_STAGES = [
  {
    step: 'Stage 01',
    title: 'AI Core & Math Intuition',
    topics: 'Rules vs ML, Feature Vectors, Cosine Similarity, Probability & Softmax',
    trackId: 'ai-fundamentals-course',
  },
  {
    step: 'Stage 02',
    title: 'Neural Networks & Training',
    topics: 'Neurons, ReLU/Sigmoid, Loss Functions, Gradient Descent, Regularization',
    trackId: 'ai-fundamentals-course',
  },
  {
    step: 'Stage 03',
    title: 'Generative AI, RAG & Agentic AI',
    topics: 'Foundations, Structured Outputs, Hybrid RAG, Loops, Harnesses, QLoRA & LLMOps',
    trackId: 'genai-agentic-course',
  },
  {
    step: 'Stage 04',
    title: 'Systems & Production Scale',
    topics: 'DNS/TCP/HTTPS Handshakes, B-Tree Database Indexing, Custom AI Studio',
    trackId: 'systems-web',
  },
];

export function DashboardView() {
  const { allTracks, openCourse, openInterviewBank, openStudio } = useLearning();
  const [category, setCategory] = useState('all');
  const [query, setQuery] = useState('');

  const filteredTracks = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allTracks.filter((track) => {
      const matchesCat = category === 'all' || track.category === category;
      if (!matchesCat) return false;
      if (!q) return true;
      const inTrack =
        track.title.toLowerCase().includes(q) ||
        track.description.toLowerCase().includes(q);
      const inLessons = track.lessons.some(
        (l) =>
          l.title.toLowerCase().includes(q) ||
          l.summary.toLowerCase().includes(q)
      );
      return inTrack || inLessons;
    });
  }, [allTracks, category, query]);

  return (
    <div className="dc-container dc-page-section dc-animate-in">
      <HeroBanner />

      {/* Feature Highlights Section */}
      <section className="dc-section-block">
        <div className="dc-section-head">
          <h2 className="dc-section-title">Everything You Need in One Learning Hub</h2>
          <p className="dc-section-sub">
            Built for active mastery — combine visual intuition, code examples, interview prep, and AI guidance.
          </p>
        </div>

        <div className="dc-feature-grid dc-stagger">
          {PLATFORM_FEATURES.map((feat) => (
            <Card key={feat.title}>
              <CardHeader>
                <span className="dc-track-icon">
                  <Icon name={feat.icon} size={18} />
                </span>
                <h3 style={{ fontSize: '0.98rem', fontWeight: 700, marginTop: '0.625rem' }}>
                  {feat.title}
                </h3>
              </CardHeader>
              <CardBody>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{feat.desc}</p>
              </CardBody>
            </Card>
          ))}
        </div>
      </section>

      {/* Complete Learning Roadmap */}
      <section className="dc-section-block">
        <div className="dc-section-head">
          <h2 className="dc-section-title">Structured AI &amp; Engineering Roadmap</h2>
          <p className="dc-section-sub">
            Follow a guided path from absolute AI basics to Transformers, RAG Agents, and System Architecture.
          </p>
        </div>

        <div className="dc-roadmap-grid dc-stagger">
          {ROADMAP_STAGES.map((stage) => (
            <Card key={stage.step} interactive onClick={() => openCourse(stage.trackId)}>
              <CardHeader>
                <Badge variant="primary" size="sm">{stage.step}</Badge>
                <h3 style={{ fontSize: '0.98rem', fontWeight: 700, marginTop: '0.5rem' }}>
                  {stage.title}
                </h3>
              </CardHeader>
              <CardBody>
                <p style={{ fontSize: '0.83rem', color: 'var(--text-secondary)' }}>{stage.topics}</p>
              </CardBody>
            </Card>
          ))}
        </div>
      </section>

      {/* Interactive Tracks & Courses Catalog */}
      <section className="dc-section-block">
        <div className="dc-section-head">
          <h2 className="dc-section-title">Explore Courses &amp; Interactive Tracks</h2>
          <p className="dc-section-sub">
            Pick a structured course or jump straight into any interactive lab.
          </p>
        </div>

        <div className="dc-row-between" style={{ marginBottom: '1.25rem' }}>
          <div className="dc-row-wrap">
            {CATEGORIES.map((cat) => (
              <Button
                key={cat.id}
                variant={category === cat.id ? 'primary' : 'outline'}
                size="sm"
                onClick={() => setCategory(cat.id)}
              >
                {cat.label}
              </Button>
            ))}
          </div>

          <div className="dc-search-box">
            <Input
              icon="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search topics or lessons..."
              aria-label="Search tutorials"
            />
          </div>
        </div>

        {filteredTracks.length === 0 ? (
          <Card>
            <CardBody style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)' }}>
              No tutorials match &ldquo;{query}&rdquo;. Try another keyword or generate a custom tutorial in AI Studio.
            </CardBody>
          </Card>
        ) : (
          <div className="dc-grid-tracks dc-stagger">
            {filteredTracks.map((track) => (
              <TrackCard key={track.id} track={track} />
            ))}
          </div>
        )}
      </section>

      {/* Bottom CTA Strip */}
      <Card className="dc-cta-banner">
        <CardBody className="dc-hero-body">
          <div className="dc-row-between">
            <div>
              <h2 className="dc-section-title">Ready to Test Your Knowledge or Learn Any Topic?</h2>
              <p className="dc-section-sub">
                Practice curated AI/ML &amp; System Design interview questions or build your own tutorial in AI Studio.
              </p>
            </div>
            <div className="dc-row-wrap">
              <Button size="md" icon="award" onClick={openInterviewBank}>
                Open Interview Q&amp;A
              </Button>
              <Button variant="outline" size="md" icon="sparkles" onClick={openStudio}>
                Launch AI Studio
              </Button>
            </div>
          </div>
        </CardBody>
      </Card>
    </div>
  );
}
