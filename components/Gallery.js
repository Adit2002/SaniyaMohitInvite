'use client';

import { useContext, useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { ShownContext } from './Sheet';

const SLIDE_MS = 4500;
const EFFECTS = ['bloom', 'iris', 'veil'];

// Photos show through the window of the frame artwork and change by themselves while the
// page is open. Arrows or a sideways swipe change them by hand; holding a finger pauses.
export default function Gallery({ photos, frame, caption }) {
  const [{ index, previous }, setSlide] = useState({ index: 0, previous: null });
  const [held, setHeld] = useState(false);
  const origin = useRef(null);
  const shown = useContext(ShownContext);
  const reduced = useReducedMotion();
  const count = photos.length;

  const show = (next) =>
    setSlide((slide) => {
      const to = (next(slide.index) + count) % count;
      return to === slide.index ? slide : { index: to, previous: slide.index };
    });
  const step = (delta) => show((i) => i + delta);

  useEffect(() => {
    if (!shown || held || reduced || count < 2) return undefined;
    const timer = setTimeout(() => step(1), SLIDE_MS);
    return () => clearTimeout(timer);
  }, [index, shown, held, reduced, count]);

  const release = () => {
    origin.current = null;
    setHeld(false);
  };

  const [width, height] = frame.size;
  const [x, y, w, h] = frame.window;
  // one pixel larger than the hole, so no gap shows along the edge
  const windowStyle = {
    left: `${((x - 1) / width) * 100}%`,
    top: `${((y - 1) / height) * 100}%`,
    width: `${((w + 2) / width) * 100}%`,
    height: `${((h + 2) / height) * 100}%`,
  };

  return (
    <div className="gallery" style={{ aspectRatio: `${width} / ${height}` }}>
      <div
        className="slides"
        style={windowStyle}
        onPointerDown={(e) => {
          origin.current = e.clientX;
          setHeld(true);
        }}
        onPointerUp={(e) => {
          const dx = e.clientX - (origin.current ?? e.clientX);
          if (count > 1 && Math.abs(dx) > 40) step(dx < 0 ? 1 : -1);
          release();
        }}
        onPointerLeave={release}
        onPointerCancel={release}
      >
        {!count && (
          <p className="lead">
            Our photos
            <br />
            coming soon
          </p>
        )}
        {photos.map((src, i) => (
          <div
            key={src}
            className={`slide ${EFFECTS[i % EFFECTS.length]}${i === index ? ' is-active' : ''}${
              i === previous ? ' is-previous' : ''
            }`}
            aria-hidden={i !== index}
          >
            <img src={src} alt={`Photo ${i + 1} of ${count}`} draggable="false" />
          </div>
        ))}
        {count > 0 && <span key={index} className="sheen" aria-hidden="true" />}
      </div>

      <img className="gallery-frame" src={frame.src} alt="" draggable="false" />
      <div className="gallery-caption">{caption}</div>

      {count > 1 && (
        <div className="gallery-nav">
          <button type="button" onClick={() => step(-1)} aria-label="Previous photo">
            ‹
          </button>
          {photos.map((src, i) => (
            <button
              type="button"
              key={src}
              className="gem"
              onClick={() => show(() => i)}
              aria-label={`Photo ${i + 1}`}
              aria-current={i === index}
            />
          ))}
          <button type="button" onClick={() => step(1)} aria-label="Next photo">
            ›
          </button>
        </div>
      )}
    </div>
  );
}
