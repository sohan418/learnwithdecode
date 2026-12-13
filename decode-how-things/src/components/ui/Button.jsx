import { Icon } from './Icon';
import './Button.css';

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  icon,
  iconRight,
  active = false,
  className = '',
  type = 'button',
  ...props
}) {
  const classes = [
    'dc-btn',
    `dc-btn-${variant}`,
    `dc-btn-${size}`,
    active ? 'active' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button type={type} className={classes} {...props}>
      {icon && <Icon name={icon} size={size === 'sm' ? 15 : 17} />}
      {children}
      {iconRight && <Icon name={iconRight} size={size === 'sm' ? 15 : 17} />}
    </button>
  );
}
