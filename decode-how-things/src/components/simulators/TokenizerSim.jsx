import { useMemo, useState } from 'react';
import { Badge, Card, CardBody, CardHeader, Input } from '../ui';

const TOKEN_PALETTE = [
  'rgba(79, 70, 229, 0.16)',
  'rgba(14, 165, 233, 0.16)',
  'rgba(16, 185, 129, 0.16)',
  'rgba(245, 158, 11, 0.18)',
  'rgba(236, 72, 153, 0.16)',
];

function pseudoSubwordTokenize(text) {
  if (!text) return [];
  const rawChunks = text.match(/(\s+|[A-Za-z]+|[0-9]+|[^\sA-Za-z0-9])/g) || [];
  const tokens = [];

  for (const chunk of rawChunks) {
    if (/^\s+$/.test(chunk)) {
      tokens.push(chunk);
    } else if (chunk.length > 6 && /^[A-Za-z]+$/.test(chunk)) {
      const splitAt = Math.ceil(chunk.length * 0.55);
      tokens.push(chunk.slice(0, splitAt), chunk.slice(splitAt));
    } else {
      tokens.push(chunk);
    }
  }

  return tokens.map((piece, idx) => {
    let hash = 2166136261;
    for (let i = 0; i < piece.length; i += 1) {
      hash = (hash ^ piece.charCodeAt(i)) * 16777619;
    }
    return {
      text: piece,
      id: Math.abs(hash) % 50257,
      color: TOKEN_PALETTE[idx % TOKEN_PALETTE.length],
    };
  });
}

export function TokenizerSim() {
  const [text, setText] = useState('Transformers tokenize strawberries into subwords!');

  const tokens = useMemo(() => pseudoSubwordTokenize(text), [text]);
  const nonSpaceCount = tokens.filter((t) => t.text.trim().length > 0).length;

  return (
    <Card>
      <CardHeader>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
          <div>
            <h4 style={{ fontSize: '0.95rem', fontWeight: 700 }}>Live Subword Tokenizer</h4>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              Type text below to inspect subword splitting and token IDs
            </p>
          </div>
          <Badge variant="primary" size="md">
            {tokens.length} Tokens · {text.length} Chars
          </Badge>
        </div>
      </CardHeader>
      <CardBody>
        <Input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type any sentence or code snippet..."
          aria-label="Tokenizer input text"
        />

        <div
          style={{
            marginTop: '14px',
            padding: '14px',
            borderRadius: 'var(--radius-md)',
            background: 'var(--bg-subtle)',
            border: '1px solid var(--border-subtle)',
            display: 'flex',
            flexWrap: 'wrap',
            gap: '6px',
            minHeight: '72px',
          }}
        >
          {tokens.map((tok, i) => (
            <span
              key={`${i}-${tok.id}`}
              title={`Token ID: ${tok.id}`}
              style={{
                background: tok.color,
                border: '1px solid var(--border-subtle)',
                borderRadius: 'var(--radius-sm)',
                padding: '3px 7px',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.8125rem',
                color: 'var(--text-primary)',
              }}
            >
              {tok.text === ' ' ? '␣' : tok.text}
            </span>
          ))}
        </div>

        <div style={{ marginTop: '12px', display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
          {tokens.slice(0, 12).map((tok, i) => (
            <Badge key={`id-${i}`} variant="default" size="sm">
              {tok.text === ' ' ? '␣' : tok.text}: #{tok.id}
            </Badge>
          ))}
          {nonSpaceCount > 12 && (
            <Badge variant="secondary" size="sm">+{tokens.length - 12} more</Badge>
          )}
        </div>
      </CardBody>
    </Card>
  );
}
