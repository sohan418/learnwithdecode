import './ProgressBar.css';

export function ProgressBar({ value = 0, max = 100, label, showPercent = false, variant = 'default' }) {
  const pct = max > 0 ? Math.min(100, Math.round((value / max) * 100)) : 0;

  return (
    <div style={{ width: '100%' }}>
      {(label || showPercent) && (
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            fontSize: '0.75rem',
            color: variant === 'success' ? 'var(--status-success)' : 'var(--text-muted)',
            marginBottom: '0.35rem',
            fontWeight: 700,
          }}
        >
          <span>{label}</span>
          {showPercent && <span>{pct}%</span>}
        </div>
      )}
      <div className="dc-progress-track" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
        <div
          className={`dc-progress-fill ${variant === 'success' ? 'success' : ''}`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
