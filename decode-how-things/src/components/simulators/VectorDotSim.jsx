import { useState } from 'react';
import { Badge, Card, CardBody, CardHeader } from '../ui';

export function VectorDotSim() {
  const [angleA, setAngleA] = useState(25);
  const [angleB, setAngleB] = useState(65);

  const radA = (angleA * Math.PI) / 180;
  const radB = (angleB * Math.PI) / 180;

  const ax = Math.cos(radA);
  const ay = Math.sin(radA);
  const bx = Math.cos(radB);
  const by = Math.sin(radB);

  const dot = ax * bx + ay * by; // unit vectors -> dot === cosine similarity

  const cx = 110;
  const cy = 110;
  const scale = 80;

  return (
    <Card>
      <CardHeader>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
          <div>
            <h4 style={{ fontSize: '0.95rem', fontWeight: 700 }}>Vector Dot Product &amp; Cosine Similarity</h4>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              Rotate unit vectors A and B to see how alignment affects similarity
            </p>
          </div>
          <Badge variant={dot > 0.7 ? 'success' : dot < 0 ? 'warning' : 'primary'} size="md">
            Similarity = {dot.toFixed(3)}
          </Badge>
        </div>
      </CardHeader>
      <CardBody>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px', alignItems: 'center' }}>
          <svg viewBox="0 0 220 220" style={{ width: '100%', maxWidth: '230px', background: 'var(--bg-subtle)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)' }}>
            <circle cx={cx} cy={cy} r={scale} fill="none" stroke="var(--border-strong)" strokeDasharray="4 4" />
            <line x1="20" y1={cy} x2="200" y2={cy} stroke="var(--border-subtle)" />
            <line x1={cx} y1="20" x2={cx} y2="200" stroke="var(--border-subtle)" />
            <line x1={cx} y1={cy} x2={cx + ax * scale} y2={cy - ay * scale} stroke="var(--brand-primary)" strokeWidth="3" strokeLinecap="round" />
            <circle cx={cx + ax * scale} cy={cy - ay * scale} r="5" fill="var(--brand-primary)" />
            <line x1={cx} y1={cy} x2={cx + bx * scale} y2={cy - by * scale} stroke="var(--brand-secondary)" strokeWidth="3" strokeLinecap="round" />
            <circle cx={cx + bx * scale} cy={cy - by * scale} r="5" fill="var(--brand-secondary)" />
          </svg>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '0.82rem' }}>
            <label>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--brand-primary)', fontWeight: 600 }}>Vector A Angle</span>
                <strong>{angleA}° ({ax.toFixed(2)}, {ay.toFixed(2)})</strong>
              </div>
              <input className="dc-range" type="range" min="0" max="360" step="5" value={angleA} onChange={(e) => setAngleA(Number(e.target.value))} />
            </label>

            <label>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--brand-secondary)', fontWeight: 600 }}>Vector B Angle</span>
                <strong>{angleB}° ({bx.toFixed(2)}, {by.toFixed(2)})</strong>
              </div>
              <input className="dc-range" type="range" min="0" max="360" step="5" value={angleB} onChange={(e) => setAngleB(Number(e.target.value))} />
            </label>

            <div className="dc-callout">
              {dot > 0.85
                ? 'Nearly identical direction — strong semantic match!'
                : dot > 0.2
                ? 'Partially aligned vectors.'
                : dot > -0.2
                ? 'Near 90° (orthogonal) — unrelated concepts.'
                : 'Opposite directions — negative correlation.'}
            </div>
          </div>
        </div>
      </CardBody>
    </Card>
  );
}
