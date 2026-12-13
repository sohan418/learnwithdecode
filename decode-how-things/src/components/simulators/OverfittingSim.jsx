import { useState } from 'react';
import { Badge, Card, CardBody, CardHeader } from '../ui';

export function OverfittingSim() {
  const [capacity, setCapacity] = useState(5);

  // Simulate realistic U-shaped validation curve vs monotonically dropping train error
  const trainLoss = Math.max(0.03, 0.85 * Math.exp(-0.34 * capacity));
  const valLoss = Math.max(0.14, 0.88 * Math.exp(-0.38 * capacity) + 0.015 * Math.max(0, capacity - 4.5) ** 2);

  const regime =
    capacity <= 3
      ? { label: 'Underfitting (Too Simple)', variant: 'warning', msg: 'Model lacks capacity to capture underlying patterns. Both train and validation errors stay high.' }
      : capacity <= 6
      ? { label: 'Sweet Spot (Generalizes Well)', variant: 'success', msg: 'Balanced complexity: captures real signal while ignoring training noise.' }
      : { label: 'Overfitting (Memorizing Noise)', variant: 'warning', msg: 'Training loss nears zero while validation loss climbs — use regularization, dropout, or more data.' };

  return (
    <Card>
      <CardHeader>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
          <div>
            <h4 style={{ fontSize: '0.95rem', fontWeight: 700 }}>Bias–Variance &amp; Overfitting Explorer</h4>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              Adjust model capacity (layers/parameters) to balance generalization
            </p>
          </div>
          <Badge variant={regime.variant} size="md">{regime.label}</Badge>
        </div>
      </CardHeader>
      <CardBody>
        <div style={{ marginBottom: '14px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', marginBottom: '4px' }}>
            <span>Model Complexity / Parameters</span>
            <strong>Level {capacity} / 10</strong>
          </div>
          <input className="dc-range" type="range" min="1" max="10" step="1" value={capacity} onChange={(e) => setCapacity(Number(e.target.value))} />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '12px' }}>
          <div style={{ padding: '12px', borderRadius: 'var(--radius-md)', background: 'var(--bg-subtle)', border: '1px solid var(--border-subtle)' }}>
            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Training Error</div>
            <strong style={{ fontSize: '1.2rem', color: 'var(--brand-primary)' }}>{trainLoss.toFixed(3)}</strong>
          </div>
          <div style={{ padding: '12px', borderRadius: 'var(--radius-md)', background: 'var(--bg-subtle)', border: '1px solid var(--border-subtle)' }}>
            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Validation Error (Unseen)</div>
            <strong style={{ fontSize: '1.2rem', color: 'var(--brand-secondary)' }}>{valLoss.toFixed(3)}</strong>
          </div>
        </div>

        <div className="dc-callout">{regime.msg}</div>
      </CardBody>
    </Card>
  );
}
