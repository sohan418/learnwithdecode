import { useState } from 'react';
import { Badge, Card, CardBody, CardHeader, Tabs } from '../ui';

const FUNCTIONS = {
  relu: {
    label: 'ReLU',
    fn: (x) => Math.max(0, x),
    formula: 'f(x) = max(0, x)',
    note: 'Fast to compute and avoids vanishing gradients for positive inputs; default choice in modern hidden layers.',
  },
  sigmoid: {
    label: 'Sigmoid',
    fn: (x) => 1 / (1 + Math.exp(-x)),
    formula: 'f(x) = 1 / (1 + e^-x)',
    note: 'Squashes any number into (0, 1) — great for binary probability outputs.',
  },
  tanh: {
    label: 'Tanh',
    fn: (x) => Math.tanh(x),
    formula: 'f(x) = tanh(x)',
    note: 'Zero-centered between -1 and 1, helping hidden layers balance positive and negative signals.',
  },
  linear: {
    label: 'Linear',
    fn: (x) => x * 0.4,
    formula: 'f(x) = x',
    note: 'Without non-linearity, stacking 100 linear layers collapses mathematically into a single linear equation.',
  },
};

export function ActivationPlotSim() {
  const [activeFn, setActiveFn] = useState('relu');
  const [inputX, setInputX] = useState(1.2);

  const meta = FUNCTIONS[activeFn];
  const outputY = meta.fn(inputX);

  const mapX = (x) => 180 + x * 36;
  const mapY = (y) => 95 - y * 28;

  const points = Array.from({ length: 61 }, (_, i) => {
    const x = -4 + i * (8 / 60);
    const y = Math.max(-2.5, Math.min(2.8, meta.fn(x)));
    return `${mapX(x).toFixed(1)},${mapY(y).toFixed(1)}`;
  }).join(' ');

  return (
    <Card>
      <CardHeader>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
          <div>
            <h4 style={{ fontSize: '0.95rem', fontWeight: 700 }}>Activation Functions Lab</h4>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              {meta.formula}
            </p>
          </div>
          <Tabs
            activeKey={activeFn}
            onChange={setActiveFn}
            items={[
              { key: 'relu', label: 'ReLU' },
              { key: 'sigmoid', label: 'Sigmoid' },
              { key: 'tanh', label: 'Tanh' },
              { key: 'linear', label: 'Linear' },
            ]}
          />
        </div>
      </CardHeader>
      <CardBody>
        <svg viewBox="0 0 360 190" style={{ width: '100%', maxHeight: '200px', background: 'var(--bg-subtle)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)' }}>
          <line x1="20" y1="95" x2="340" y2="95" stroke="var(--border-strong)" />
          <line x1="180" y1="15" x2="180" y2="175" stroke="var(--border-strong)" />
          <polyline fill="none" stroke="var(--brand-primary)" strokeWidth="3" points={points} />
          <circle
            cx={mapX(inputX)}
            cy={mapY(Math.max(-2.5, Math.min(2.8, outputY)))}
            r="6"
            fill="var(--status-warning)"
          />
        </svg>

        <div style={{ marginTop: '12px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', marginBottom: '4px' }}>
            <span>Probe Input x = {inputX.toFixed(1)}</span>
            <Badge variant="primary" size="sm">f(x) = {outputY.toFixed(3)}</Badge>
          </div>
          <input className="dc-range" type="range" min="-3.5" max="3.5" step="0.1" value={inputX} onChange={(e) => setInputX(Number(e.target.value))} />
        </div>

        <div className="dc-callout" style={{ marginTop: '10px' }}>
          {meta.note}
        </div>
      </CardBody>
    </Card>
  );
}
