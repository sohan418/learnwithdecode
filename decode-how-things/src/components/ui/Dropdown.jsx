import { useEffect, useId, useRef, useState } from 'react';
import { Icon } from './Icon';
import './Dropdown.css';

function normalizeOption(opt) {
  if (typeof opt === 'string' || typeof opt === 'number') {
    return { value: opt, label: String(opt) };
  }
  return opt;
}

export function Dropdown({
  label,
  options = [],
  value,
  onChange,
  placeholder = 'Select option...',
  icon,
  size = 'md',
  align = 'left',
  disabled = false,
  className = '',
  ariaLabel,
}) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);
  const labelId = useId();

  const normalized = options.map(normalizeOption);
  const activeOption = normalized.find((o) => o.value === value);

  useEffect(() => {
    if (!open) return undefined;
    const handlePointerDown = (e) => {
      if (rootRef.current && !rootRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  const handleSelect = (nextVal) => {
    setOpen(false);
    if (onChange) onChange(nextVal);
  };

  return (
    <div
      ref={rootRef}
      className={`dc-dropdown ${size === 'sm' ? 'sm' : ''} ${
        align === 'right' ? 'align-right' : ''
      } ${open ? 'open' : ''} ${className}`}
    >
      {label && (
        <span id={labelId} className="dc-dropdown-label">
          {label}
        </span>
      )}

      <button
        type="button"
        disabled={disabled}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-labelledby={label ? labelId : undefined}
        aria-label={!label ? ariaLabel || placeholder : undefined}
        className="dc-dropdown-trigger"
        onClick={() => !disabled && setOpen((prev) => !prev)}
      >
        <span className="dc-dropdown-value">
          {(activeOption?.icon || icon) && (
            <Icon name={activeOption?.icon || icon} size={size === 'sm' ? 13 : 15} />
          )}
          <span
            className={`dc-dropdown-value-text ${
              !activeOption ? 'dc-dropdown-placeholder' : ''
            }`}
          >
            {activeOption ? activeOption.label : placeholder}
          </span>
        </span>
        <span className="dc-dropdown-caret">
          <Icon name="chevronDown" size={size === 'sm' ? 14 : 16} />
        </span>
      </button>

      {open && (
        <div role="listbox" className="dc-dropdown-menu">
          {normalized.map((opt) => {
            const isSelected = opt.value === value;
            return (
              <button
                key={String(opt.value)}
                type="button"
                role="option"
                aria-selected={isSelected}
                className={`dc-dropdown-option ${isSelected ? 'selected' : ''}`}
                onClick={() => handleSelect(opt.value)}
              >
                <span className="dc-dropdown-option-main">
                  <span>{opt.label}</span>
                  {opt.description && (
                    <span className="dc-dropdown-option-desc">{opt.description}</span>
                  )}
                </span>
                {isSelected && <Icon name="check" size={14} />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
