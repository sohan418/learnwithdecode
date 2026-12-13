import { Badge, HighlightedText } from '../ui';

export function ExampleBox({ example }) {
  if (!example) return null;

  return (
    <div className="dc-example-box">
      <div style={{ marginBottom: '0.25rem' }}>
        <Badge variant="success" size="sm">Real-World Example</Badge>
      </div>
      <p style={{ color: 'var(--text-primary)', lineHeight: 1.6 }}>
        <HighlightedText text={example} />
      </p>
    </div>
  );
}
