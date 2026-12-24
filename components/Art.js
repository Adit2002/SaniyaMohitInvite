// Fills the page with an artwork. `crop` ([x, y, width, height] in image pixels)
// trims borders baked into the source file without editing the file itself.
export default function Art({ art, alt = '' }) {
  // pages without artwork get a plain paper background with an arch
  if (!art.src) return <div className="paper" />;

  const [width, height] = art.size;
  const [x, y, w, h] = art.crop || [0, 0, width, height];

  return (
    <div className={`art${art.soft ? ' is-soft' : ''}`} style={{ '--ratio': w / h }}>
      <img
        src={art.src}
        alt={alt}
        draggable="false"
        style={{ width: `${(width / w) * 100}%`, left: `${(-x / w) * 100}%`, top: `${(-y / h) * 100}%` }}
      />
    </div>
  );
}
