import { useMemo, useState } from 'react';
import { Badge, Card, CardBody, CardHeader } from '../ui';

const CANDIDATES = [
  { token: 'neural', logit: 4.2 },
  { token: 'language', logit: 3.1 },
  { token: 'quantum', logit: 1.8 },
  { token: 'pizza', logit: 0.4 },
];

export function SoftmaxSim() {
  const [temperature, setTemperature] = useState(1.0);

  const probs = useMemo(() => {
    const t = Math.max(0.1, temperature);
    const scaled = CANDIDATES.map((c) => c.logit / t);
    const maxVal = Math.max(...scaled);
    const exps = scaled.map((v) => Math.exp(v - maxVal));
    const sum = exps.reduce((a, b) => a + b, 0);
    return CANDIDATES.map((c, idx) => ({
      ...c,
      prob: exps[idx] / sum,
    }));
  }, [temperature]);

  return (
    <Card>
      <CardHeader>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
          <div>
            <h4 style={{ fontSize: '0.95rem', fontWeight: 700 }}>Softmax &amp; Temperature Lab</h4>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              Lower temperature = deterministic; higher = exploratory
            </p>
          </div>
          <Badge variant="primary" size="md">T = {temperature.toFixed(1)}</Badge>
        </div>
      </CardHeader>
      <CardBody>
        <div style={{ marginBottom: '14px' }}>
          <input
            className="dc-range"
            type="range"
            min="0.1"
            max="2.5"
            step="0.1"
            value={temperature}
            onChange={(e) => setTemperature(Number(e.target.value))}
          />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {probs.map((item) => (
            <div key={item.token}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', marginBottom: '4px' }}>
                <code>&ldquo;{item.token}&rdquo; (logit {item.logit})</code>
                <strong>{(item.prob * 100).toFixed(1)}%</strong>
              </div>
              <div className="dc-progress-track">
                <div className="dc-progress-fill" style={{ width: `${(item.prob * 100).toFixed(1)}%` }} />
              </div>
            </div>
          ))}
        </div>
      </CardBody>
    </Card>
  );
}
