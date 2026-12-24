'use client';

import { useEffect, useRef, useState } from 'react';

const HEART =
  'M50 90 C 20 70, 4 52, 4 32 C 4 17, 15 7, 28 7 C 38 7, 46 13, 50 22 C 54 13, 62 7, 72 7 C 85 7, 96 17, 96 32 C 96 52, 80 70, 50 90 Z';
const REVEAL_AT = 0.45;

// Share of the heart that is still covered, sampled on a coarse grid
function covered(canvas) {
  const { data } = canvas.getContext('2d').getImageData(0, 0, canvas.width, canvas.height);
  let count = 0;
  for (let i = 3; i < data.length; i += 4 * 16) if (data[i] > 128) count += 1;
  return count;
}

// The date is hidden under a foil heart which the guest scratches off
export default function Scratch({ date }) {
  const canvasRef = useRef(null);
  const last = useRef(null);
  const full = useRef(0);
  const [revealed, setRevealed] = useState(false);

  const day = new Date(date);
  const part = (options) => day.toLocaleDateString('en-GB', { timeZone: 'Asia/Kolkata', ...options });

  useEffect(() => {
    const canvas = canvasRef.current;
    const size = Math.round(canvas.clientWidth * (window.devicePixelRatio || 1));
    canvas.width = size;
    canvas.height = size;

    const ctx = canvas.getContext('2d');
    ctx.save();
    ctx.scale(size / 100, size / 100);
    const foil = ctx.createLinearGradient(0, 0, 100, 100);
    foil.addColorStop(0, '#b8892f');
    foil.addColorStop(0.45, '#f1d992');
    foil.addColorStop(1, '#a87722');
    ctx.fillStyle = foil;
    ctx.fill(new Path2D(HEART));
    ctx.fillStyle = '#4a1509';
    ctx.font = '600 8px "Cormorant Garamond", serif';
    ctx.textAlign = 'center';
    ctx.fillText('SCRATCH HERE', 50, 42);
    ctx.restore();
    full.current = covered(canvas);
  }, []);

  const point = (e) => {
    const canvas = canvasRef.current;
    const box = canvas.getBoundingClientRect();
    return [((e.clientX - box.left) / box.width) * canvas.width, ((e.clientY - box.top) / box.height) * canvas.height];
  };

  const scratch = (from, to) => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    ctx.globalCompositeOperation = 'destination-out';
    ctx.lineCap = 'round';
    ctx.lineWidth = canvas.width * 0.17;
    ctx.beginPath();
    ctx.moveTo(...from);
    ctx.lineTo(to[0] + 0.1, to[1]);
    ctx.stroke();
  };

  const start = (e) => {
    e.currentTarget.setPointerCapture?.(e.pointerId);
    last.current = point(e);
    scratch(last.current, last.current);
  };

  const move = (e) => {
    if (!last.current) return;
    const next = point(e);
    scratch(last.current, next);
    last.current = next;
  };

  const stop = () => {
    if (!last.current) return;
    last.current = null;
    if (covered(canvasRef.current) < full.current * (1 - REVEAL_AT)) setRevealed(true);
  };

  return (
    <div className={`heart${revealed ? ' is-revealed' : ''}`}>
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <path d={HEART} />
      </svg>
      <div className="heart-date" aria-hidden={!revealed}>
        <small>{part({ weekday: 'long' })}</small>
        <b>{part({ day: 'numeric' })}</b>
        <span>{part({ month: 'long', year: 'numeric' })}</span>
      </div>
      <canvas
        ref={canvasRef}
        role="button"
        tabIndex={revealed ? -1 : 0}
        aria-label="Scratch to reveal the wedding date, or press Enter"
        onPointerDown={start}
        onPointerMove={move}
        onPointerUp={stop}
        onPointerCancel={stop}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') setRevealed(true);
        }}
      />
    </div>
  );
}
