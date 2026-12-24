'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const UNITS = [
  ['days', 'Days'],
  ['hours', 'Hours'],
  ['mins', 'Mins'],
  ['secs', 'Secs'],
];

function split(ms) {
  const d = Math.max(0, ms);
  return {
    days: Math.floor(d / 86400000),
    hours: Math.floor(d / 3600000) % 24,
    mins: Math.floor(d / 60000) % 60,
    secs: Math.floor(d / 1000) % 60,
  };
}

export default function Countdown({ target }) {
  const [time, setTime] = useState(null);

  useEffect(() => {
    const end = new Date(target).getTime();
    const tick = () => setTime(split(end - Date.now()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [target]);

  const value = time || { days: 0, hours: 0, mins: 0, secs: 0 };

  return (
    <div className="countdown" aria-label="Countdown to the wedding">
      {UNITS.map(([key, label]) => {
        const text = String(value[key]).padStart(2, '0');
        return (
          <div className="cd" key={key}>
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.b
                key={text}
                initial={{ y: -10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 10, opacity: 0 }}
                transition={{ duration: 0.25 }}
              >
                {text}
              </motion.b>
            </AnimatePresence>
            <small>{label}</small>
          </div>
        );
      })}
    </div>
  );
}
