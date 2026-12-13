import { useState } from 'react';
import { Badge, Button, Card, CardBody, CardHeader } from '../ui';

const HANDSHAKE_PHASES = [
  { title: '1. DNS Lookup', direction: 'Client -> DNS Resolver', msg: 'Resolve decode.dev -> 104.21.48.12', latency: '+12 ms' },
  { title: '2. TCP SYN / SYN-ACK / ACK', direction: 'Client <-> Server', msg: '3-way handshake establishes reliable byte stream', latency: '+18 ms' },
  { title: '3. TLS 1.3 Key Exchange', direction: 'Client <-> Server', msg: 'Verify SSL certificate & derive symmetric session keys', latency: '+16 ms' },
  { title: '4. Encrypted HTTP/2 Request', direction: 'Client -> Server', msg: 'GET /learn/llm/attention (encrypted payload)', latency: '+14 ms' },
  { title: '5. Server Response', direction: 'Server -> Client', msg: '200 OK · Streams HTML & JSON securely', latency: 'Total ~60 ms' },
];

export function NetworkHandshakeSim() {
  const [step, setStep] = useState(0);

  return (
    <Card>
      <CardHeader>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
          <div>
            <h4 style={{ fontSize: '0.95rem', fontWeight: 700 }}>HTTPS Connection Timeline</h4>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Trace how a browser secures a connection</p>
          </div>
          <div style={{ display: 'flex', gap: '8px' }}>
            <Button size="sm" icon="play" onClick={() => setStep((s) => Math.min(HANDSHAKE_PHASES.length - 1, s + 1))} disabled={step === HANDSHAKE_PHASES.length - 1}>
              Next Packet
            </Button>
            <Button size="sm" variant="outline" icon="reset" onClick={() => setStep(0)}>
              Reset
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardBody>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {HANDSHAKE_PHASES.map((item, idx) => (
            <div
              key={item.title}
              onClick={() => setStep(idx)}
              style={{
                padding: '10px 14px',
                borderRadius: 'var(--radius-md)',
                border: `1px solid ${idx === step ? 'var(--brand-primary)' : 'var(--border-subtle)'}`,
                background: idx <= step ? 'var(--bg-subtle)' : 'transparent',
                opacity: idx <= step ? 1 : 0.45,
                cursor: 'pointer',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
                <strong style={{ fontSize: '0.85rem' }}>{item.title}</strong>
                <Badge variant={idx === step ? 'primary' : 'default'} size="sm">{item.latency}</Badge>
              </div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '2px' }}>{item.direction}</div>
              <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginTop: '4px' }}>{item.msg}</div>
            </div>
          ))}
        </div>
      </CardBody>
    </Card>
  );
}
