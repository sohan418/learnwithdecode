import { useState } from 'react';
import { Badge, Button, Card, CardBody, CardHeader } from '../ui';

const AGENT_STEPS = [
  {
    phase: '1. User Query',
    actor: 'User',
    detail: '"What is our refund policy for annual AI courses purchased yesterday?"',
    badge: 'Input',
  },
  {
    phase: '2. Vector Retrieval (RAG)',
    actor: 'Vector DB',
    detail: 'Embeds query into 1536-dim vector -> retrieves top chunk: "Annual plans include a 14-day full refund guarantee."',
    badge: 'RAG Context',
  },
  {
    phase: '3. LLM Reasoning + Tool Call',
    actor: 'LLM Planner',
    detail: 'Calls check_order_status(user_id=42) to verify purchase date before answering.',
    badge: 'Tool Call',
  },
  {
    phase: '4. Tool Observation',
    actor: 'Order API',
    detail: 'Returns { "orderId": "ORD-904", "daysAgo": 1, "eligible": true }.',
    badge: 'Observation',
  },
  {
    phase: '5. Grounded Answer',
    actor: 'AI Agent',
    detail: '"Your annual plan (ORD-904, purchased 1 day ago) qualifies under our 14-day refund policy. Would you like me to initiate it?"',
    badge: 'Final Output',
  },
];

export function AgentLoopSim() {
  const [step, setStep] = useState(0);

  return (
    <Card>
      <CardHeader>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
          <div>
            <h4 style={{ fontSize: '0.95rem', fontWeight: 700 }}>RAG &amp; Agent Execution Loop</h4>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              Step through retrieval, tool invocation, and grounded synthesis
            </p>
          </div>
          <div style={{ display: 'flex', gap: '8px' }}>
            <Button size="sm" icon="play" onClick={() => setStep((s) => Math.min(AGENT_STEPS.length - 1, s + 1))} disabled={step === AGENT_STEPS.length - 1}>
              Next Step
            </Button>
            <Button size="sm" variant="outline" icon="reset" onClick={() => setStep(0)}>
              Reset
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardBody>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {AGENT_STEPS.map((item, idx) => {
            const active = idx === step;
            const reached = idx <= step;
            return (
              <div
                key={item.phase}
                onClick={() => setStep(idx)}
                style={{
                  padding: '12px 14px',
                  borderRadius: 'var(--radius-md)',
                  border: `1px solid ${active ? 'var(--brand-primary)' : 'var(--border-subtle)'}`,
                  background: active ? 'var(--brand-primary-soft)' : 'var(--bg-subtle)',
                  opacity: reached ? 1 : 0.48,
                  cursor: 'pointer',
                  transition: 'all var(--transition-fast)',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                  <strong style={{ fontSize: '0.85rem' }}>{item.phase}</strong>
                  <Badge variant={active ? 'primary' : 'default'} size="sm">{item.badge}</Badge>
                </div>
                <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>{item.detail}</p>
              </div>
            );
          })}
        </div>
      </CardBody>
    </Card>
  );
}
