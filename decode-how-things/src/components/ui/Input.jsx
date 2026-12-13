import { Icon } from './Icon';
import './Input.css';

export function Input({ icon, className = '', ...props }) {
  return (
    <div className="dc-input-wrap">
      {icon && (
        <span className="dc-input-icon">
          <Icon name={icon} size={16} />
        </span>
      )}
      <input
        className={`dc-input ${icon ? 'has-icon' : ''} ${className}`}
        {...props}
      />
    </div>
  );
}

export function Textarea({ className = '', rows = 4, ...props }) {
  return <textarea className={`dc-textarea ${className}`} rows={rows} {...props} />;
}

export function Select({ children, className = '', ...props }) {
  return (
    <select className={`dc-select ${className}`} {...props}>
      {children}
    </select>
  );
}
