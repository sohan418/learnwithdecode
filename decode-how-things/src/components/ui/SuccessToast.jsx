import { useEffect } from 'react';
import { Button } from './Button';
import { Icon } from './Icon';
import './SuccessToast.css';

export function SuccessToast({ open, title, message, actionLabel, onAction, onClose, duration = 5000 }) {
  useEffect(() => {
    if (!open || !duration) return undefined;
    const timer = setTimeout(() => {
      if (onClose) onClose();
    }, duration);
    return () => clearTimeout(timer);
  }, [open, duration, onClose]);

  if (!open) return null;

  return (
    <div className="dc-toast" role="status" aria-live="polite">
      <span className="dc-toast-icon">
        <Icon name="award" size={18} />
      </span>

      <div className="dc-toast-body">
        <div className="dc-toast-title">{title}</div>
        {message && <div className="dc-toast-desc">{message}</div>}
        {actionLabel && onAction && (
          <div style={{ marginTop: '0.375rem' }}>
            <Button size="sm" variant="primary" iconRight="chevronRight" onClick={onAction}>
              {actionLabel}
            </Button>
          </div>
        )}
      </div>

      {onClose && (
        <Button size="sm" variant="ghost" icon="x" aria-label="Dismiss notification" onClick={onClose} />
      )}
    </div>
  );
}
