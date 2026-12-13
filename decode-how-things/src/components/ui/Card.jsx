import './Card.css';

export function Card({ children, interactive = false, className = '', style, onClick }) {
  return (
    <div
      className={`dc-card ${interactive ? 'dc-card-interactive' : ''} ${className}`}
      style={style}
      onClick={onClick}
    >
      {children}
    </div>
  );
}

export function CardHeader({ children, className = '', style }) {
  return (
    <div className={`dc-card-header ${className}`} style={style}>
      {children}
    </div>
  );
}

export function CardBody({ children, className = '', style }) {
  return (
    <div className={`dc-card-body ${className}`} style={style}>
      {children}
    </div>
  );
}

export function CardFooter({ children, className = '', style }) {
  return (
    <div className={`dc-card-footer ${className}`} style={style}>
      {children}
    </div>
  );
}
