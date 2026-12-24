// Artwork for one half of the palace door. The right door is this same drawing mirrored,
// so the two halves of the mandala and toran join in the middle.

const GOLD = 'url(#door-gold)';
const TURNS = (count) => Array.from({ length: count }, (_, i) => (360 / count) * i);

const PETAL = 'M0 0 C4 -3 4 -8 0 -11 C-4 -8 -4 -3 0 0Z';
const LEAF = 'M0 0 C3 -3.4 8 -3.4 12 0 C8 3.4 3 3.4 0 0Z';

export function DoorDefs() {
  return (
    <svg className="door-defs" aria-hidden="true">
      <defs>
        <linearGradient id="door-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#a97c28" />
          <stop offset="0.3" stopColor="#ffe9a8" />
          <stop offset="0.55" stopColor="#c99a3c" />
          <stop offset="0.8" stopColor="#f8dd93" />
          <stop offset="1" stopColor="#9a6d1d" />
        </linearGradient>
        <radialGradient id="door-knob" cx="0.35" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#fff3c4" />
          <stop offset="0.5" stopColor="#c99a3c" />
          <stop offset="1" stopColor="#6f4b10" />
        </radialGradient>
      </defs>
    </svg>
  );
}

function Marigold({ x, y, r, deep }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r} fill={deep ? '#d9621a' : '#ee9a14'} />
      <circle
        r={r * 0.66}
        fill="none"
        stroke={deep ? '#f4912f' : '#ffc93f'}
        strokeWidth={r * 0.45}
        strokeDasharray={`${r * 0.42} ${r * 0.22}`}
      />
      <circle r={r * 0.24} fill="#a8470c" />
    </g>
  );
}

function Blossom({ x, y, size = 1, color = '#f6d9d2' }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`}>
      {TURNS(6).map((angle) => (
        <ellipse key={angle} cy="-2.3" rx="1.4" ry="2.3" transform={`rotate(${angle})`} fill={color} />
      ))}
      <circle r="1.2" fill={GOLD} />
    </g>
  );
}

// Marigold swags, hanging strands and mango leaves along the top of the door
function Toran() {
  const swag = (from) =>
    Array.from({ length: 11 }, (_, i) => {
      const t = i / 10;
      return { x: from + 25 * t, y: 3 + 2 * (1 - t) * t * 17, deep: i % 2 === 0 };
    });

  return (
    <svg className="toran" viewBox="0 0 50 34">
      {Array.from({ length: 13 }, (_, i) => (
        <g key={i} transform={`translate(${i * 4.2} 1) rotate(${90 + (i % 2 ? 9 : -9)})`}>
          <path d={LEAF} fill={i % 2 ? '#7f9a3f' : '#9bb04c'} />
          <path d="M1 0 H10" stroke="#d9e3a0" strokeWidth="0.3" />
        </g>
      ))}
      <rect x="0" y="0" width="50" height="1.8" fill={GOLD} />
      {[0, 25].flatMap(swag).map(({ x, y, deep }, i) => (
        <Marigold key={i} x={x} y={y} r={1.75} deep={deep} />
      ))}
      {[
        [1.8, 6],
        [25, 5],
        [48.4, 3],
      ].map(([x, beads]) => (
        <g key={x}>
          {Array.from({ length: beads }, (_, i) => (
            <Marigold key={i} x={x} y={6 + i * 3.1} r={1.5} deep={i % 2 === 1} />
          ))}
          <path
            transform={`translate(${x} ${6 + beads * 3.1})`}
            d="M0 -1 C2 0 1.6 2.6 2.4 3.6 H-2.4 C-1.6 2.6 -2 0 0 -1Z M-0.7 4.2 a0.8 0.8 0 1 0 1.4 0Z"
            fill={GOLD}
          />
        </g>
      ))}
    </svg>
  );
}

// Half of a cusped palace arch with a rosette in the corner and a hanging lamp
function Crown() {
  const arch = 'M3 58 C3 46 6 41 11 41 C10 32 15 27 22 29 C22 20 29 16 35 19 C38 11 45 12 50 4';

  return (
    <svg className="crown" viewBox="0 0 50 58">
      <g fill="none" strokeLinecap="round">
        <path d={arch} stroke={GOLD} strokeWidth="1.5" />
        <path d={arch} stroke={GOLD} strokeWidth="0.4" transform="translate(2.2 2.6)" />
        <path
          d={arch}
          stroke="#ffe9a8"
          strokeWidth="0.9"
          strokeDasharray="0 2.6"
          transform="translate(-1.9 -1.9)"
        />
      </g>

      <g transform="translate(11 19)">
        {TURNS(12).map((angle) => (
          <path key={angle} d={PETAL} transform={`rotate(${angle}) scale(0.7)`} fill="none" stroke={GOLD} strokeWidth="0.8" />
        ))}
        <Blossom x={0} y={0} size={1.1} color="#fbeede" />
      </g>
      <path d="M11 27 C11 32 8 33 7 37 M19 19 C24 18 23 13 28 11" fill="none" stroke={GOLD} strokeWidth="0.5" />
      <path d={LEAF} transform="translate(9 31) rotate(140) scale(0.45)" fill={GOLD} />
      <path d={LEAF} transform="translate(22 17) rotate(-70) scale(0.45)" fill={GOLD} />

      {/* lamp */}
      <path d="M35 20 V28" stroke={GOLD} strokeWidth="0.8" strokeDasharray="1.6 0.6" />
      <g transform="translate(35 28)" fill={GOLD}>
        <circle r="1.3" />
        <path d="M-4 5 C-4 2 4 2 4 5 H-4Z" />
        <path d="M-3.4 5.6 H3.4 L2.4 11 H-2.4Z" fill="#fff1bd" stroke={GOLD} strokeWidth="0.7" />
        <path d="M0 5.6 V11" stroke={GOLD} strokeWidth="0.5" />
        <path d="M-4 11.4 H4 L2 13.6 H-2Z" />
        <circle cy="15.4" r="1.1" />
      </g>
    </svg>
  );
}

function Mandala() {
  return (
    <svg className="mandala" viewBox="0 0 37 74">
      <g transform="translate(37 37)" fill="none" stroke={GOLD}>
        <circle r="36" strokeWidth="1.1" strokeDasharray="0 2.5" strokeLinecap="round" />
        <circle r="34.3" strokeWidth="0.5" />
        {TURNS(28).map((angle) => (
          <g key={angle} transform={`rotate(${angle}) translate(0 -26.5)`}>
            <path d="M0 0 C4.4 -2 3.6 -5.6 0 -7.6 C-3.6 -5.6 -4.4 -2 0 0Z" strokeWidth="0.55" />
            <circle cy="-3.2" r="0.7" fill={GOLD} stroke="none" />
          </g>
        ))}
        <circle r="26.4" strokeWidth="0.9" />
        <circle r="24.8" strokeWidth="0.35" />
        {TURNS(36).map((angle) => (
          <circle key={angle} cy="-23" r="0.6" fill={GOLD} stroke="none" transform={`rotate(${angle})`} />
        ))}
      </g>
    </svg>
  );
}

function Knocker() {
  return (
    <svg className="knocker" viewBox="0 0 16 24">
      <circle cx="8" cy="15.5" r="6.4" fill="none" stroke="#4d3509" strokeWidth="2.6" />
      <circle cx="8" cy="15" r="6.4" fill="none" stroke={GOLD} strokeWidth="2.2" />
      {TURNS(10).map((angle) => (
        <path key={angle} d={PETAL} transform={`translate(8 8) rotate(${angle}) scale(0.62)`} fill={GOLD} />
      ))}
      <circle cx="8" cy="8" r="3.6" fill="url(#door-knob)" />
    </svg>
  );
}

// Lotus in bloom with curling vines at the foot of the door
function Lotus() {
  return (
    <svg className="lotus" viewBox="0 0 50 44">
      <g fill="none" stroke={GOLD} strokeLinecap="round" strokeWidth="0.7">
        <path d="M25 36 C14 36 5 31 5 22 C5 16 11 15 12 19 C13 22 9 23 9 20" />
        <path d="M25 36 C36 36 45 31 45 22 C45 16 39 15 38 19 C37 22 41 23 41 20" />
        <path d="M7 29 C3 27 2 22 3 17 M43 29 C47 27 48 22 47 17 M25 10 V2" />
      </g>
      {[
        [10, 33, 200],
        [6, 24, 245],
        [40, 33, -20],
        [44, 24, -65],
        [4, 20, 270],
        [46, 20, -90],
      ].map(([x, y, angle]) => (
        <path key={`${x}-${y}`} d={LEAF} transform={`translate(${x} ${y}) rotate(${angle}) scale(0.55)`} fill="#9bb04c" />
      ))}
      <Blossom x={3} y={15} />
      <Blossom x={47} y={15} />
      <Blossom x={25} y={3} size={0.8} />

      <g transform="translate(25 33)" stroke="#8c2f45" strokeWidth="0.35">
        {[-78, 78, -52, 52].map((angle) => (
          <path key={angle} d={PETAL} transform={`rotate(${angle}) scale(1.5)`} fill="#d96f86" />
        ))}
        {[-27, 27].map((angle) => (
          <path key={angle} d={PETAL} transform={`rotate(${angle}) scale(1.75)`} fill="#e98fa2" />
        ))}
        <path d={PETAL} transform="scale(1.95)" fill="#f4afbc" />
        {[-58, 58, 0].map((angle) => (
          <path key={angle} d={PETAL} transform={`translate(0 1) rotate(${angle}) scale(0.95)`} fill="#f9ccd3" />
        ))}
      </g>
      <path d="M11 36 H39 M16 39 H34 M21 42 H29" stroke={GOLD} strokeWidth="0.8" strokeLinecap="round" />
    </svg>
  );
}

export default function Door({ side }) {
  return (
    <span className={`door door-${side}`}>
      <span className="door-art">
        <span className="studs" />
        <Toran />
        <Crown />
        <Mandala />
        <Knocker />
        <Lotus />
      </span>
    </span>
  );
}
