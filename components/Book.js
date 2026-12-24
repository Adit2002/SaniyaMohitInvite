'use client';

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { animate, useReducedMotion } from 'framer-motion';
import Art from './Art';
import Intro from './Intro';
import MusicToggle from './MusicToggle';
import Sheet from './Sheet';
import buildPages from './pages';
import { curl } from './curl';

const TURN_SECONDS = 1.7;

export default function Book({ content }) {
  const [index, setIndex] = useState(0);
  const [turn, setTurn] = useState(null);
  const [revealed, setRevealed] = useState(false);
  const [introGone, setIntroGone] = useState(false);
  const reduced = useReducedMotion();
  const musicRef = useRef(null);
  const ready = useRef(false);

  const bookRef = useRef(null);
  const leafRef = useRef(null);
  const shadowRef = useRef(null);
  const flapRef = useRef(null);
  const busy = useRef(false);
  const current = useRef(0);

  const pages = buildPages(content);
  const count = pages.length;

  const go = useCallback(
    (to) => {
      if (!ready.current || busy.current || to < 0 || to >= count || to === current.current) return;
      busy.current = true;
      setTurn({ from: current.current, to, forward: to > current.current });
    },
    [count]
  );

  // The leaf is the sheet of paper that moves: the old page going forward, the returning page going back
  const leaf = turn ? (turn.forward ? turn.from : turn.to) : index;
  const under = turn ? (turn.forward ? turn.to : turn.from) : null;

  // The leaf is the sheet of paper that moves: the old page going forward, the returning page going back
  useLayoutEffect(() => {
    if (!turn) return undefined;
    const leafEl = leafRef.current;
    const overlayEls = [shadowRef.current, flapRef.current];
    const { clientWidth, clientHeight } = bookRef.current;

    const paint = (progress) => {
      if (reduced) {
        leafEl.style.opacity = 1 - progress;
        return;
      }
      const shape = curl(progress, clientWidth, clientHeight);
      leafEl.style.clipPath = shape ? shape.flat : '';
      for (const el of overlayEls) {
        const display = shape ? 'block' : 'none';
        if (el.style.display !== display) el.style.display = display;
        if (!shape) continue;
        el.style.setProperty('--angle', shape.angle);
        el.style.setProperty('--fold', `${shape.fold}px`);
      }
      if (shape) {
        flapRef.current.style.clipPath = shape.folded;
        flapRef.current.style.transform = shape.mirror;
      }
    };

    const start = turn.forward ? 0 : 1;
    paint(start);
    const controls = animate(start, 1 - start, {
      duration: reduced ? 0.6 : TURN_SECONDS,
      ease: [0.4, 0, 0.2, 1],
      onUpdate: paint,
      onComplete: () => {
        current.current = turn.to;
        busy.current = false;
        setIndex(turn.to);
        setTurn(null);
      },
    });

    return () => {
      controls.stop();
      leafEl.style.clipPath = '';
      leafEl.style.opacity = '';
    };
  }, [turn, reduced]);

  // Pages turn by wheel, a vertical finger swipe, the scroll keys, or a tap on a page edge.
  useEffect(() => {
    const step = (delta) => go(current.current + delta);

    const onKey = (e) => {
      // keys used on the scratch card stay there
      if (e.target.closest?.('canvas')) return;
      if (e.key === ' ' && e.target.closest?.('button, a')) return;
      if (['ArrowDown', 'PageDown', ' '].includes(e.key)) step(1);
      else if (['ArrowUp', 'PageUp'].includes(e.key)) step(-1);
      else return;
      e.preventDefault();
    };

    // One turn per scroll gesture: ignore trackpad momentum until the wheel goes quiet
    let quiet;
    let locked = false;
    const onWheel = (e) => {
      clearTimeout(quiet);
      quiet = setTimeout(() => {
        locked = false;
      }, 500);
      if (locked || Math.abs(e.deltaY) < 8) return;
      locked = true;
      step(Math.sign(e.deltaY));
    };

    // Touch screens scroll with a finger; scratch cards keep their own pointer input.
    let origin = null;
    const onDown = (e) => {
      origin = e.pointerType === 'mouse' || e.target.closest('canvas') ? null : [e.clientX, e.clientY];
    };
    const onUp = (e) => {
      if (!origin) return;
      const dx = e.clientX - origin[0];
      const dy = e.clientY - origin[1];
      origin = null;
      if (Math.abs(dy) > 40 && Math.abs(dy) > Math.abs(dx)) step(dy < 0 ? 1 : -1);
    };

    window.addEventListener('keydown', onKey);
    window.addEventListener('wheel', onWheel, { passive: true });
    window.addEventListener('pointerdown', onDown);
    window.addEventListener('pointerup', onUp);
    return () => {
      clearTimeout(quiet);
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
    };
  }, [go]);

  const onBookClick = (e) => {
    if (e.target.closest?.('a, button, canvas, [role="button"]')) return;
    const { left, width } = bookRef.current.getBoundingClientRect();
    const x = e.clientX - left;
    if (x >= width * 0.75) go(current.current + 1);
    else if (x <= width * 0.25) go(current.current - 1);
  };

  const active = turn ? turn.to : index;

  return (
    <main className="stage">
      <div className="book" ref={bookRef} onClick={onBookClick}>
        {pages.map((page, i) => (
          <section
            key={page.id}
            ref={i === leaf ? leafRef : null}
            className={`sheet${i === leaf ? ' is-leaf' : ''}${i === under ? ' is-under' : ''}`}
            aria-label={page.title}
          >
            <Sheet
              page={page}
              shown={revealed && (i === index || i === turn?.to)}
              instant={Boolean(turn && !turn.forward && i === turn.to)}
            />
          </section>
        ))}

        {turn && !reduced && (
          <>
            <div className="cast-shadow" ref={shadowRef} aria-hidden="true" />
            <div className="flap-wrap" aria-hidden="true">
              <div className="flap" ref={flapRef}>
                <Art art={pages[leaf].art} />
                <div className="flap-shade" />
              </div>
            </div>
          </>
        )}

        {!introGone && (
          <Intro
            initials={`${content.couple.first[0]} & ${content.couple.second[0]}`}
            onStart={() => musicRef.current?.play()}
            onReveal={() => setRevealed(true)}
            onDone={() => {
              ready.current = true;
              setIntroGone(true);
            }}
          />
        )}
      </div>

      <p className="sr-only" aria-live="polite">
        Page {active + 1} of {count}: {pages[active].title}
      </p>

      <MusicToggle ref={musicRef} src={content.music.src} title={content.music.title} />
    </main>
  );
}
