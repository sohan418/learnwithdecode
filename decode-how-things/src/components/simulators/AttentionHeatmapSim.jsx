import { useState } from 'react';
import { Badge, Card, CardBody, CardHeader } from '../ui';

const WORDS = ['The', 'robot', 'picked', 'up', 'the', 'cup', 'because', 'it', 'was', 'light'];

const ATTENTION_MATRIX = {
  0: [0.4, 0.35, 0.1, 0.02, 0.03, 0.05, 0.01, 0.02, 0.01, 0.01],
  1: [0.15, 0.45, 0.22, 0.03, 0.02, 0.05, 0.02, 0.04, 0.01, 0.01],
  2: [0.05, 0.34, 0.3, 0.1, 0.03, 0.14, 0.01, 0.01, 0.01, 0.01],
  3: [0.03, 0.08, 0.38, 0.3, 0.05, 0.12, 0.01, 0.01, 0.01, 0.01],
  4: [0.04, 0.04, 0.08, 0.04, 0.35, 0.4, 0.01, 0.02, 0.01, 0.01],
  5: [0.02, 0.06, 0.22, 0.06, 0.18, 0.36, 0.02, 0.04, 0.01, 0.03],
  6: [0.02, 0.1, 0.24, 0.04, 0.02, 0.14, 0.3, 0.1, 0.02, 0.02],
  7: [0.01, 0.12, 0.06, 0.02, 0.04, 0.52, 0.05, 0.12, 0.02, 0.04],
  8: [0.01, 0.04, 0.04, 0.01, 0.02, 0.2, 0.06, 0.36, 0.16, 0.1],
  9: [0.01, 0.06, 0.05, 0.02, 0.02, 0.34, 0.03, 0.24, 0.08, 0.15],
};

export function AttentionHeatmapSim() {
  const [selectedIdx, setSelectedIdx] = useState(7); // "it"
  const weights = ATTENTION_MATRIX[selectedIdx] || ATTENTION_MATRIX[0];

  return (
    <Card>
      <CardHeader>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
          <div>
            <h4 style={{ fontSize: '0.95rem', fontWeight: 700 }}>Self-Attention Explorer</h4>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              Click any token to inspect which words it attends to
            </p>
          </div>
          <Badge variant="primary" size="md">
            Query Token: &ldquo;{WORDS[selectedIdx]}&rdquo;
          </Badge>
        </div>
      </CardHeader>
      <CardBody>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '16px' }}>
          {WORDS.map((word, idx) => {
            const isSelected = idx === selectedIdx;
            const weight = weights[idx];
            return (
              <button
                key={`${idx}-${word}`}
                type="button"
                onClick={() => setSelectedIdx(idx)}
                style={{
                  padding: '8px 12px',
                  borderRadius: 'var(--radius-md)',
                  border: `1px solid ${isSelected ? 'var(--brand-primary)' : 'var(--border-subtle)'}`,
                  background: isSelected
                    ? 'var(--brand-primary)'
                    : `rgba(79, 70, 229, ${(weight * 0.55).toFixed(2)})`,
                  color: isSelected ? '#ffffff' : 'var(--text-primary)',
                  fontWeight: 600,
                  fontSize: '0.85rem',
                  cursor: 'pointer',
                }}
              >
                {word}{' '}
                <span style={{ opacity: 0.78, fontSize: '0.72rem' }}>
                  {(weight * 100).toFixed(0)}%
                </span>
              </button>
            );
          })}
        </div>

        <div className="dc-callout">
          <strong>Insight:</strong> When predicting context for{' '}
          <code>&ldquo;{WORDS[selectedIdx]}&rdquo;</code>, the model focuses strongest on{' '}
          <strong>
            &ldquo;{WORDS[weights.indexOf(Math.max(...weights))]}&rdquo;
          </strong>{' '}
          ({Math.round(Math.max(...weights) * 100)}% attention weight).
        </div>
      </CardBody>
    </Card>
  );
}
