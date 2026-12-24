'use client';

import { forwardRef, useImperativeHandle, useRef, useState } from 'react';

// Background music placeholder. Browsers block autoplay, so playback starts on tap.
const MusicToggle = forwardRef(function MusicToggle({ src, title }, ref) {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  async function play() {
    try {
      await audioRef.current?.play();
      setFailed(false);
    } catch (err) {
      setFailed(true);
    }
  }

  // lets the "Tap to open" doors start the music
  useImperativeHandle(ref, () => ({ play }));

  function toggle() {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) play();
    else audio.pause();
  }

  let label = '♪ Play';
  if (failed) label = 'No music';
  else if (playing) label = '♪ Pause';

  return (
    <div className="music">
      <audio
        ref={audioRef}
        src={src}
        loop
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <button type="button" className="music-btn" onClick={toggle} aria-pressed={playing} title={title}>
        {label}
      </button>
    </div>
  );
});

export default MusicToggle;
