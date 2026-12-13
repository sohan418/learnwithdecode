import './HighlightedText.css';

export function HighlightedText({ text }) {
  if (!text) return null;
  const segments = String(text).split(/(==[^=]+==)/g);

  return (
    <>
      {segments.map((part, idx) => {
        if (part.startsWith('==') && part.endsWith('==') && part.length > 4) {
          return (
            <mark key={idx} className="dc-highlight">
              {part.slice(2, -2)}
            </mark>
          );
        }
        return <span key={idx}>{part}</span>;
      })}
    </>
  );
}
