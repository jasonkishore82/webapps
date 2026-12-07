// Shared frame for every illustration: a 240x130 canvas with a vertical gradient
// background that extends past the edges so the art can be cropped ("slice") in
// the popup banner without showing seams.
export default function Scene({ name, title, bg, slice, defs, children }) {
  const bgId = `bg-${name}`;
  return (
    <svg
      className="art"
      viewBox="0 0 240 130"
      preserveAspectRatio={slice ? "xMidYMid slice" : "xMidYMid meet"}
      role="img"
      aria-label={title}
      focusable="false"
    >
      <defs>
        <linearGradient id={bgId} x1="0" y1="0" x2="0" y2="1">
          {bg.map(([o, c]) => (
            <stop key={o} offset={o} stopColor={c} />
          ))}
        </linearGradient>
        {defs}
      </defs>
      <rect x="-200" y="-200" width="640" height="530" fill={`url(#${bgId})`} />
      {children}
    </svg>
  );
}

export const Sparkle = ({ x, y, s = 1, fill = "#fff" }) => (
  <path
    d="M0-10Q1.5-1.5 10 0Q1.5 1.5 0 10Q-1.5 1.5-10 0Q-1.5-1.5 0-10Z"
    transform={`translate(${x} ${y}) scale(${s})`}
    fill={fill}
  />
);

// Isometric cube: (cx, cy) is the centre vertex where the three faces meet.
export const Cube = ({ cx, cy, s, top, left, right }) => (
  <g>
    <path d={`M${cx - s},${cy - s / 2} L${cx},${cy} L${cx},${cy + s} L${cx - s},${cy + s / 2}Z`} fill={left} />
    <path d={`M${cx + s},${cy - s / 2} L${cx},${cy} L${cx},${cy + s} L${cx + s},${cy + s / 2}Z`} fill={right} />
    <path d={`M${cx},${cy - s} L${cx + s},${cy - s / 2} L${cx},${cy} L${cx - s},${cy - s / 2}Z`} fill={top} />
  </g>
);

// Pixel-art sprite from an array of strings; each character maps to a palette colour.
export function Sprite({ map, palette, x, y, px = 3, flip = false }) {
  const w = map[0].length;
  const rects = [];
  map.forEach((row, r) =>
    [...row].forEach((ch, c) => {
      if (ch === "." || !palette[ch]) return;
      rects.push(
        <rect key={`${r}-${c}`} x={(flip ? w - 1 - c : c) * px} y={r * px} width={px + 0.25} height={px + 0.25} fill={palette[ch]} />
      );
    })
  );
  return (
    <g transform={`translate(${x} ${y})`} shapeRendering="crispEdges">
      {rects}
    </g>
  );
}
