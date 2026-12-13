import { Icon } from './Icon';
import './Badge.css';

export function Badge({
  children,
  variant = 'default',
  size = 'sm',
  icon,
  className = '',
}) {
  return (
    <span className={`dc-badge dc-badge-${variant} dc-badge-${size} ${className}`}>
      {icon && <Icon name={icon} size={size === 'sm' ? 12 : 14} />}
      {children}
    </span>
  );
}
