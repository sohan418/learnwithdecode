import { useState } from 'react';
import { Badge, Button, Card, CardBody, CardHeader } from '../ui';

export function GradientDescentSim() {
  const [lr, setLr] = useState(0.18);
  const [w, setW] = useState(4.0);
  const [history, setHistory] = useState([4.0]);

  const target = 1.0;
  const loss = (w - target) ** 2;
  const grad = 2 * (w - target);

  const stepOptimizer = () => {
    const nextW = w - lr * grad;
    const clamped = Math.max(-5, Math.min(7, nextW));
    setW(clamped);
    setHistory((prev) => [...prev.slice(-11), clamped]);
  };

  const reset = () => {
    setW(4.0);
    setHistory([4.0]);
  };

  // Map w in [-3, 5] to SVG x in [20, 340], loss in [0, 16] to y in [140, 20]
  const mapX = (val) => 20 + ((val + 3) / 8) * 320;
  const mapY = (l) => 140 - (Math.min(16, l) / 16) * 120;

  const curvePoints = Array.from({ length: 41 }, (_, i) => {
    const val = -3 + i * 0.2;
    const l = (val - target) ** 2;
    return `${mapX(val).toFixed(1)},${mapY(l).toFixed(1)}`;
  }).join(' ');

  return (
    <Card>
      <CardHeader>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
          <div>
            <h4 style={{ fontSize: '0.95rem', fontWeight: 700 }}>Gradient Descent Landscape</h4>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              Loss(w) = (w - 1)² · Minimum at w = 1.0
            </p>
          </div>
          <div style={{ display: 'flex', gap: '8px' }}>
            <Button size="sm" icon="play" onClick={stepOptimizer}>Step</Button>
            <Button size="sm" variant="outline" icon="reset" onClick={reset}>Reset</Button>
          </div>
        </div>
      </CardHeader>
      <CardBody>
        <div style={{ marginBottom: '12px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', marginBottom: '4px' }}>
            <span>Learning Rate (α)</span>
            <strong>{lr.toFixed(2)} {lr >= 0.9 ? '(Overshooting Risk!)' : ''}</strong>
          </div>
          <input className="dc-range" type="range" min="0.05" max="1.05" step="0.05" value={lr} onChange={(e) => setLr(Number(e.target.value))} />
        </div>

        <svg viewBox="0 0 360 160" style={{ width: '100%', maxHeight: '190px', background: 'var(--bg-subtle)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)' }}>
          <polyline fill="none" stroke="var(--brand-primary)" strokeWidth="2.5" points={curvePoints} />
          <circle cx={mapX(target)} cy={mapY(0)} r="4" fill="var(--status-success)" />
          {history.map((val, idx) => (
            <circle
              key={`${idx}-${val}`}
              cx={mapX(val)}
              cy={mapY((val - target) ** 2)}
              r={idx === history.length - 1 ? 6 : 3}
              fill={idx === history.length - 1 ? 'var(--status-warning)' : 'var(--brand-secondary)'}
              opacity={idx === history.length - 1 ? 1 : 0.6}
            />
          ))}
        </svg>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '12px' }}>
          <Badge variant="default">w = {w.toFixed(3)}</Badge>
          <Badge variant={loss < 0.05 ? 'success' : 'primary'}>Loss = {loss.toFixed(4)}</Badge>
          <Badge variant="secondary">Gradient = {grad.toFixed(3)}</Badge>
        </div>
      </CardBody>
    </Card>
  );
}
