import { useState } from 'react';
import { Badge, Card, CardBody, CardHeader, Input } from '../ui';

const TREE = {
  root: [35, 70],
  leaves: [
    [10, 18, 25, 35],
    [42, 50, 62, 70],
    [76, 84, 91, 95],
  ],
};

export function BTreeSim() {
  const [target, setTarget] = useState(62);

  const branchIdx = target <= 35 ? 0 : target <= 70 ? 1 : 2;
  const leaf = TREE.leaves[branchIdx];
  const found = leaf.includes(target);
  const comparisons = 1 + leaf.indexOf(target) + (found ? 1 : leaf.length);

  return (
    <Card>
      <CardHeader>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
          <div>
            <h4 style={{ fontSize: '0.95rem', fontWeight: 700 }}>B-Tree Index Lookup Lab</h4>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              Pick a key to trace balanced index traversal vs sequential scan
            </p>
          </div>
          <Badge variant={found ? 'success' : 'warning'} size="md">
            {found ? `Found in ~${comparisons} checks` : 'Not in index'}
          </Badge>
        </div>
      </CardHeader>
      <CardBody>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '14px' }}>
          <span style={{ fontSize: '0.85rem', fontWeight: 600, whiteSpace: 'nowrap' }}>Search Key:</span>
          <Input
            type="number"
            min="1"
            max="100"
            value={target}
            onChange={(e) => setTarget(Number(e.target.value))}
          />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '14px' }}>
          <div style={{ padding: '8px 16px', borderRadius: 'var(--radius-md)', border: '2px solid var(--brand-primary)', background: 'var(--brand-primary-soft)', fontWeight: 700, fontSize: '0.85rem' }}>
            Root Keys: [{TREE.root.join(' | ')}]
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '10px', width: '100%' }}>
            {TREE.leaves.map((bucket, idx) => {
              const active = idx === branchIdx;
              return (
                <div
                  key={idx}
                  style={{
                    padding: '10px',
                    borderRadius: 'var(--radius-md)',
                    border: `1px solid ${active ? 'var(--brand-primary)' : 'var(--border-subtle)'}`,
                    background: active ? 'var(--brand-primary-soft)' : 'var(--bg-subtle)',
                    textAlign: 'center',
                    opacity: active ? 1 : 0.55,
                  }}
                >
                  <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginBottom: '6px' }}>
                    Leaf Page {idx + 1}
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '4px' }}>
                    {bucket.map((val) => (
                      <Badge key={val} variant={val === target ? 'success' : 'default'} size="sm">
                        {val}
                      </Badge>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </CardBody>
    </Card>
  );
}
