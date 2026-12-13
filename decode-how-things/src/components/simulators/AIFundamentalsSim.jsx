import { useState } from 'react';
import { useLearning } from '../../context/learningStore';
import { Badge, Card, CardBody, CardHeader, Tabs } from '../ui';

const LAYERS_BY_LANG = {
  en: [
    {
      id: 'ai',
      label: 'Artificial Intelligence (AI)',
      short: 'Machines performing tasks that normally require human intelligence.',
      example: 'Voice assistants, smart route navigation, chess engines.',
    },
    {
      id: 'ml',
      label: 'Machine Learning (ML)',
      short: 'AI systems that learn patterns directly from data instead of hand-written rules.',
      example: 'Email spam filters, Netflix movie recommendations, fraud detection.',
    },
    {
      id: 'dl',
      label: 'Deep Learning (DL)',
      short: 'ML powered by multi-layer artificial neural networks inspired by the brain.',
      example: 'Face unlock on phones, medical scan analysis, speech recognition.',
    },
    {
      id: 'genai',
      label: 'Generative AI & LLMs',
      short: 'Deep learning models that create brand-new text, code, images, or audio.',
      example: 'Chatbots, AI coding assistants, image and video generators.',
    },
  ],
  hinglish: [
    {
      id: 'ai',
      label: 'Artificial Intelligence (AI)',
      short: 'Computer ko aise banana ki woh insaanon ki tarah samajhkar kaam aur decisions le sake.',
      example: 'Voice assistants (Siri/Alexa), Google Maps traffic prediction, chess bots.',
    },
    {
      id: 'ml',
      label: 'Machine Learning (ML)',
      short: 'Data aur examples dekhkar khud patterns seekhna — bina har rule haath se likhe.',
      example: 'Gmail spam filter, YouTube/Netflix recommendations, bank fraud alert.',
    },
    {
      id: 'dl',
      label: 'Deep Learning (DL)',
      short: 'Multi-layer neural networks jo complex cheezein jaise photo, awaaz aur video samajhte hain.',
      example: 'Phone Face ID unlock, voice-to-text, medical X-ray detection.',
    },
    {
      id: 'genai',
      label: 'Generative AI & LLMs',
      short: 'Aise deep learning models jo bilkul naya text, code, image ya audio bana sakte hain.',
      example: 'ChatGPT/Gemini chatbots, AI coding tools, image generators.',
    },
  ],
};

export function AIFundamentalsSim() {
  const { language } = useLearning();
  const [mode, setMode] = useState('hierarchy');
  const [selectedLayer, setSelectedLayer] = useState('ai');
  const [sampleEmail, setSampleEmail] = useState('win_prize');

  const layers = LAYERS_BY_LANG[language] || LAYERS_BY_LANG.en;
  const activeLayer = layers.find((l) => l.id === selectedLayer) || layers[0];

  const emailSamples = {
    win_prize: {
      label: '"Claim your free cash reward now!"',
      ruleResult: 'Spam (matched keyword "free")',
      mlConfidence: '98% Spam (learned urgency + reward + link patterns)',
    },
    tricky_spam: {
      label: '"Urgent: verify your bank reward link before midnight"',
      ruleResult: 'Missed! (did not contain exact phrase "free money")',
      mlConfidence: '94% Spam (recognized suspicious pattern combinations)',
    },
    real_mail: {
      label: '"Hey, are we still meeting for project review at 4pm?"',
      ruleResult: 'Not Spam',
      mlConfidence: '2% Spam (normal conversational structure)',
    },
  };

  const sample = emailSamples[sampleEmail];

  return (
    <Card>
      <CardHeader>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
          <div>
            <h4 style={{ fontSize: '0.95rem', fontWeight: 700 }}>Visual Explorer: How AI Works</h4>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              Explore the AI family tree or compare Rules vs Learning on a real example
            </p>
          </div>
          <Tabs
            activeKey={mode}
            onChange={setMode}
            items={[
              { key: 'hierarchy', label: 'AI Hierarchy' },
              { key: 'compare', label: 'Rules vs ML' },
            ]}
          />
        </div>
      </CardHeader>

      <CardBody>
        {mode === 'hierarchy' ? (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px', alignItems: 'center' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {layers.map((layer, idx) => {
                const active = layer.id === selectedLayer;
                return (
                  <button
                    key={layer.id}
                    type="button"
                    onClick={() => setSelectedLayer(layer.id)}
                    style={{
                      textAlign: 'left',
                      padding: '10px 12px',
                      marginLeft: `${idx * 10}px`,
                      borderRadius: 'var(--radius-md)',
                      border: `1px solid ${active ? 'var(--brand-primary)' : 'var(--border-subtle)'}`,
                      background: active ? 'var(--brand-primary-soft)' : 'var(--bg-subtle)',
                      color: 'var(--text-primary)',
                      fontWeight: 600,
                      fontSize: '0.82rem',
                      cursor: 'pointer',
                    }}
                  >
                    {layer.label}
                  </button>
                );
              })}
            </div>

            <div style={{ padding: '14px', borderRadius: 'var(--radius-md)', background: 'var(--bg-subtle)', border: '1px solid var(--border-subtle)' }}>
              <Badge variant="primary" size="sm">Short Definition</Badge>
              <p style={{ marginTop: '8px', fontSize: '0.88rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                {activeLayer.short}
              </p>
              <div style={{ marginTop: '12px' }}>
                <Badge variant="success" size="sm">Real-World Example</Badge>
                <p style={{ marginTop: '6px', fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                  {activeLayer.example}
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {Object.entries(emailSamples).map(([key, item]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setSampleEmail(key)}
                  style={{
                    padding: '7px 11px',
                    borderRadius: 'var(--radius-md)',
                    border: `1px solid ${sampleEmail === key ? 'var(--brand-primary)' : 'var(--border-subtle)'}`,
                    background: sampleEmail === key ? 'var(--brand-primary-soft)' : 'var(--bg-subtle)',
                    color: 'var(--text-primary)',
                    fontSize: '0.78rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                  }}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '12px' }}>
              <div style={{ padding: '12px', borderRadius: 'var(--radius-md)', background: 'var(--bg-subtle)', border: '1px solid var(--border-subtle)' }}>
                <Badge variant="default" size="sm">Traditional If/Else Code</Badge>
                <p style={{ marginTop: '8px', fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                  {sample.ruleResult}
                </p>
              </div>
              <div style={{ padding: '12px', borderRadius: 'var(--radius-md)', background: 'var(--brand-primary-soft)', border: '1px solid var(--brand-primary)' }}>
                <Badge variant="primary" size="sm">AI / ML Model</Badge>
                <p style={{ marginTop: '8px', fontSize: '0.84rem', color: 'var(--text-primary)', fontWeight: 500 }}>
                  {sample.mlConfidence}
                </p>
              </div>
            </div>
          </div>
        )}
      </CardBody>
    </Card>
  );
}
