// Geometry for a paper curl. The bottom-right corner C is pulled along an arc to P;
// the paper folds on the perpendicular bisector of CP.

// Keeps the part of a polygon where side(point) <= 0
function clip(points, side) {
  const out = [];
  points.forEach((a, i) => {
    const b = points[(i + 1) % points.length];
    const fa = side(a);
    const fb = side(b);
    if (fa <= 0) out.push(a);
    if (fa * fb < 0) {
      const t = fa / (fa - fb);
      out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]);
    }
  });
  return out;
}

const polygon = (points) =>
  points.length < 3
    ? 'polygon(0 0, 0 0, 0 0)'
    : `polygon(${points.map(([x, y]) => `${x.toFixed(1)}px ${y.toFixed(1)}px`).join(', ')})`;

// progress: 0 = page lies flat, 1 = page fully turned
export function curl(progress, width, height) {
  if (progress <= 0.0005) return null;

  const px = width - 2 * width * progress;
  const py = height - height * 0.16 * Math.sin(Math.PI * progress);
  const length = Math.hypot(width - px, height - py);
  const nx = (width - px) / length;
  const ny = (height - py) / length;
  const mx = (width + px) / 2;
  const my = (height + py) / 2;
  const side = ([x, y]) => (x - mx) * nx + (y - my) * ny;

  const rect = [
    [0, 0],
    [width, 0],
    [width, height],
    [0, height],
  ];
  const offset = 2 * (mx * nx + my * ny);

  return {
    flat: polygon(clip(rect, side)),
    folded: polygon(clip(rect, (p) => -side(p))),
    // reflection across the fold line, for the back of the paper
    mirror: `matrix(${1 - 2 * nx * nx}, ${-2 * nx * ny}, ${-2 * nx * ny}, ${1 - 2 * ny * ny}, ${offset * nx}, ${offset * ny})`,
    // CSS gradient angle pointing away from the fold, and where the fold sits on that gradient
    angle: `${(Math.atan2(nx, -ny) * 180) / Math.PI}deg`,
    fold:
      (mx - width / 2) * nx +
      (my - height / 2) * ny +
      (Math.abs(width * nx) + Math.abs(height * ny)) / 2,
  };
}
