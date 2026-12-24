'use client';

import { createContext } from 'react';
import { motion } from 'framer-motion';
import Art from './Art';

// lets widgets on a page know whether that page is on screen
export const ShownContext = createContext(false);

const EASE = [0.22, 1, 0.36, 1];

const group = {
  hidden: { transition: { duration: 0 } },
  shown: (instant) => ({
    transition: instant ? {} : { delayChildren: 1.1, staggerChildren: 0.25 },
  }),
};

const rise = {
  hidden: { opacity: 0, y: 22, filter: 'blur(8px)', transition: { duration: 0 } },
  shown: (instant) => ({
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: instant ? 0 : 1.2, ease: EASE },
  }),
};

// Script text is revealed left to right, as if it is being written
const write = {
  hidden: { opacity: 0, clipPath: 'inset(-30% 100% -30% -10%)', transition: { duration: 0 } },
  shown: (instant) => ({
    opacity: 1,
    clipPath: 'inset(-30% -10% -30% -10%)',
    transition: { duration: instant ? 0 : 1.8, ease: 'easeInOut' },
  }),
};

const draw = {
  hidden: { opacity: 0, scaleX: 0, transition: { duration: 0 } },
  shown: (instant) => ({ opacity: 1, scaleX: 1, transition: { duration: instant ? 0 : 1.4, ease: EASE } }),
};

export const Line = ({ as = 'p', ...props }) => {
  const Tag = motion[as];
  return <Tag variants={rise} {...props} />;
};

export const Script = ({ as = 'h2', ...props }) => {
  const Tag = motion[as];
  return <Tag variants={write} {...props} />;
};

export const Divider = () => (
  <motion.div className="divider" variants={draw} aria-hidden="true">
    <span />
  </motion.div>
);

// Falling petals on light pages, twinkling lights on dark ones.
// Positions are derived from the index so server and client render the same markup.
function Particles({ dark }) {
  return (
    <div className={dark ? 'sparkles' : 'petals'} aria-hidden="true">
      {Array.from({ length: dark ? 26 : 14 }, (_, i) => (
        <i
          key={i}
          style={{
            left: `${(i * 37 + 11) % 100}%`,
            top: dark ? `${(i * 53 + 7) % 68}%` : undefined,
            animationDelay: `${-((i * 1.7) % 11)}s`,
            animationDuration: `${dark ? 2.4 + (i % 5) * 0.6 : 9 + (i % 5) * 1.6}s`,
            '--drift': `${((i * 13) % 30) - 15}cqw`,
            '--size': `${1.6 + (i % 4) * 0.5}cqw`,
          }}
        />
      ))}
    </div>
  );
}

export default function Sheet({ page, shown, instant }) {
  const { art, dark, color, alt, content } = page;

  return (
    <div
      className={`sheet-inner${dark ? ' is-dark' : ''}${shown ? ' is-shown' : ''}`}
      style={color ? { '--c': color } : undefined}
    >
      <Art art={art} alt={alt} />
      {shown && <Particles dark={dark} />}
      <div
        className="copy"
        style={{ left: `${art.centerX ?? 50}%`, top: `${art.centerY}%`, width: `${art.width ?? 74}cqw` }}
      >
        <motion.div variants={group} custom={instant} initial="hidden" animate={shown ? 'shown' : 'hidden'}>
          <ShownContext.Provider value={shown}>{content}</ShownContext.Provider>
        </motion.div>
      </div>
    </div>
  );
}
