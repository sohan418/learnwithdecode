import { useState } from 'react';
import { Badge, Card, CardBody, CardHeader, Tabs } from '../ui';

export function NeuronSim() {
  const [x1, setX1] = useState(0.8);
  const [x2, setX2] = useState(0.3);
  const [w1, setW1] = useState(1.2);
  const [w2, setW2] = useState(-0.8);
  const [bias, setBias] = useState(0.2);
  const [activation, setActivation] = useState('sigmoid');

  const z = x1 * w1 + x2 * w2 + bias;
  const output =
    activation === 'sigmoid' ? 1 / (1 + Math.exp(-z)) : Math.max(0, z);

  return (
    <Card>
      <CardHeader>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
          <div>
            <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-primary)' }}>
              Single Neuron Simulator
            </h4>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              Adjust inputs, weights, and bias to observe activation output
            </p>
          </div>
          <Tabs
            activeKey={activation}
            onChange={setActivation}
            items={[
              { key: 'sigmoid', label: 'Sigmoid' },
              { key: 'relu', label: 'ReLU' },
            ]}
          />
        </div>
      </CardHeader>
      <CardBody>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.82rem' }}>
            <label>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Input x1</span>
                <strong>{x1.toFixed(2)}</strong>
              </div>
              <input className="dc-range" type="range" min="-2" max="2" step="0.1" value={x1} onChange={(e) => setX1(Number(e.target.value))} />
            </label>
            <label>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Weight w1</span>
                <strong>{w1.toFixed(2)}</strong>
              </div>
              <input className="dc-range" type="range" min="-3" max="3" step="0.1" value={w1} onChange={(e) => setW1(Number(e.target.value))} />
            </label>
            <label>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Input x2</span>
                <strong>{x2.toFixed(2)}</strong>
              </div>
              <input className="dc-range" type="range" min="-2" max="2" step="0.1" value={x2} onChange={(e) => setX2(Number(e.target.value))} />
            </label>
            <label>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Weight w2</span>
                <strong>{w2.toFixed(2)}</strong>
              </div>
              <input className="dc-range" type="range" min="-3" max="3" step="0.1" value={w2} onChange={(e) => setW2(Number(e.target.value))} />
            </label>
            <label>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Bias b</span>
                <strong>{bias.toFixed(2)}</strong>
              </div>
              <input className="dc-range" type="range" min="-3" max="3" step="0.1" value={bias} onChange={(e) => setBias(Number(e.target.value))} />
            </label>
          </div>

          <div
            style={{
              background: 'var(--bg-subtle)',
              border: '1px solid var(--border-subtle)',
              borderRadius: 'var(--radius-md)',
              padding: '16px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              gap: '12px',
            }}
          >
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
              z = ({x1.toFixed(1)}×{w1.toFixed(1)}) + ({x2.toFixed(1)}×{w2.toFixed(1)}) + {bias.toFixed(1)} ={' '}
              <strong style={{ color: 'var(--text-primary)' }}>{z.toFixed(3)}</strong>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <Badge variant={output > 0.5 ? 'success' : 'warning'} size="md">
                {activation.toUpperCase()}(z) = {output.toFixed(4)}
              </Badge>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                {output > 0.5 ? 'Neuron Fires' : 'Suppressed'}
              </span>
            </div>

            <div className="dc-progress-track">
              <div
                className="dc-progress-fill"
                style={{
                  width: `${Math.min(100, Math.max(4, activation === 'sigmoid' ? output * 100 : (output / 5) * 100))}%`,
                }}
              />
            </div>
          </div>
        </div>
      </CardBody>
    </Card>
  );
}
