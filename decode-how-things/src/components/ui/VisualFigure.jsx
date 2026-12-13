import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Button } from './Button';
import { Card, CardBody } from './Card';
import './VisualFigure.css';

export function VisualFigure({ src, alt, caption, sourceLabel, sourceUrl }) {
  const [zoomed, setZoomed] = useState(false);
  const isSvg = typeof src === 'string' && src.toLowerCase().endsWith('.svg');

  useEffect(() => {
    if (!zoomed) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setZoomed(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [zoomed]);

  if (!src) return null;

  return (
    <>
      <Card className="dc-visual-card">
        <button
          type="button"
          className={`dc-visual-box ${isSvg ? 'is-svg' : ''}`}
          aria-label={`Zoom visual diagram: ${alt || caption || 'Illustration'}`}
          onClick={() => setZoomed(true)}
        >
          <img
            src={src}
            alt={alt || caption || 'Tutorial visual illustration'}
            loading="lazy"
            className="dc-visual-img"
          />
          <span className="dc-visual-zoom-hint">Click to zoom</span>
        </button>
        {(caption || sourceLabel) && (
          <CardBody className="dc-visual-caption">
            <span>{caption}</span>
            {sourceLabel && (
              sourceUrl ? (
                <a
                  href={sourceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="dc-visual-source"
                >
                  Ref: {sourceLabel} &rarr;
                </a>
              ) : (
                <span className="dc-visual-source">Visual: {sourceLabel}</span>
              )
            )}
          </CardBody>
        )}
      </Card>

      {zoomed &&
        createPortal(
          <div
            className="dc-lightbox-backdrop"
            role="dialog"
            aria-modal="true"
            onClick={() => setZoomed(false)}
          >
            <div className="dc-lightbox-dialog" onClick={(e) => e.stopPropagation()}>
              <div className={`dc-lightbox-media ${isSvg ? 'is-svg' : ''}`}>
                <img
                  src={src}
                  alt={alt || caption || 'Expanded visual'}
                  className="dc-lightbox-img"
                />
              </div>
              <div className="dc-lightbox-bar">
                <span>{caption || alt}</span>
                <Button size="sm" variant="outline" icon="x" onClick={() => setZoomed(false)}>
                  Close
                </Button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
