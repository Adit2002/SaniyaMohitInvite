'use client';

import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import Door, { DoorDefs } from './Door';

const REVEAL_AT = 1200;
const DONE_AT = 2300;

// The doors open and the invitation is behind them.
// onReveal: the first page may start animating. onDone: the intro can be removed.
export default function Intro({ initials, onStart, onReveal, onDone }) {
  const [opening, setOpening] = useState(false);
  const timers = useRef([]);
  const reduced = useReducedMotion();

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const open = () => {
    onStart();
    if (reduced) {
      onReveal();
      onDone();
      return;
    }
    setOpening(true);
    timers.current = [setTimeout(onReveal, REVEAL_AT), setTimeout(onDone, DONE_AT)];
  };

  return (
    <div className={`intro${opening ? ' is-opening' : ''}`}>
      <DoorDefs />

      <button type="button" className="doors" onClick={open} disabled={opening} aria-label="Open the invitation">
        <Door side="left" />
        <Door side="right" />
        <span className="seal">
          <b>{initials}</b>
          <small>Tap to open</small>
        </span>
      </button>
    </div>
  );
}
