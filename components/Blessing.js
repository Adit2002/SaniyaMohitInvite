'use client';

import { useState } from 'react';

export default function Blessing() {
  const [sent, setSent] = useState([]);

  return (
    <div className="blessing">
      <button type="button" className="pill" onClick={() => setSent((list) => [...list.slice(-11), Date.now()])}>
        🦋 Send a blessing
      </button>
      {sent.map((id, i) => (
        <span
          key={id}
          className="butterfly"
          aria-hidden="true"
          style={{ '--drift': `${((i * 23) % 50) - 25}cqw` }}
          onAnimationEnd={() => setSent((list) => list.filter((item) => item !== id))}
        >
          🦋
        </span>
      ))}
    </div>
  );
}
