import { useState } from 'react';
import { Badge, Button, Card, CardBody, CardHeader, CodeBlock, Icon } from '../ui';

export function InterviewQuestionCard({ item, index, mastered = false, onToggleMastered }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <Card>
      <CardHeader>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '10px', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
            {index && (
              <Badge variant="default" size="sm">
                Q{index}
              </Badge>
            )}
            <Badge variant={item.level === 'Must-Know' ? 'primary' : 'secondary'} size="sm">
              {item.level || 'Common'}
            </Badge>
            {item.code && (
              <Badge variant="warning" size="sm" icon="code">
                Code
              </Badge>
            )}
            {item.topic && (
              <Badge variant="default" size="sm">{item.topic}</Badge>
            )}
          </div>
          {onToggleMastered && (
            <Button
              variant={mastered ? 'primary' : 'outline'}
              size="sm"
              icon={mastered ? 'checkCircle' : 'check'}
              onClick={onToggleMastered}
            >
              {mastered ? 'Mastered' : 'Mark Practiced'}
            </Button>
          )}
        </div>

        <h4 style={{ marginTop: '10px', fontSize: '0.98rem', fontWeight: 700, color: 'var(--text-primary)' }}>
          {item.question}
        </h4>
      </CardHeader>

      <CardBody style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <div className="dc-example-box">
          <div style={{ marginBottom: '4px' }}>
            <Badge variant="success" size="sm">Short Answer (Say First)</Badge>
          </div>
          <p style={{ color: 'var(--text-primary)', fontWeight: 500, lineHeight: 1.6 }}>
            {item.shortAnswer}
          </p>
        </div>

        {item.code && (
          <CodeBlock
            code={item.code}
            language={item.codeLanguage || 'python'}
            title={item.codeTitle || 'interview_solution.py'}
          />
        )}

        <div>
          <Button
            variant="ghost"
            size="sm"
            iconRight={expanded ? 'x' : 'chevronRight'}
            onClick={() => setExpanded((e) => !e)}
          >
            {expanded ? 'Hide Detailed Explanation' : 'Show Detailed Explanation & Interview Tip'}
          </Button>

          {expanded && (
            <div className="dc-callout" style={{ marginTop: '10px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <p style={{ color: 'var(--text-primary)', lineHeight: 1.65 }}>
                {item.explanation}
              </p>
              {item.tip && (
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '6px', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                  <Icon name="sparkles" size={14} />
                  <span><strong>Interviewer Tip:</strong> {item.tip}</span>
                </div>
              )}
            </div>
          )}
        </div>
      </CardBody>
    </Card>
  );
}
