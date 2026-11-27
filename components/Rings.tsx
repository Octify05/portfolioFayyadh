/*
 * Two fields of contour lines that cross each other: technology and business,
 * and the intersection between them. Generated here, so nothing is borrowed.
 */
function contour(cx: number, cy: number, radius: number, seed: number) {
  const steps = 72;
  let d = "";
  for (let i = 0; i <= steps; i++) {
    const a = (i / steps) * Math.PI * 2;
    const wobble = 1 + 0.09 * Math.sin(3 * a + seed) + 0.05 * Math.sin(5 * a - seed * 1.7);
    const x = (cx + Math.cos(a) * radius * wobble).toFixed(1);
    const y = (cy + Math.sin(a) * radius * wobble).toFixed(1);
    d += `${i ? "L" : "M"}${x} ${y}`;
  }
  return `${d}Z`;
}

const field = (cx: number, cy: number, seed: number) =>
  Array.from({ length: 11 }, (_, i) => contour(cx, cy, 70 + i * 62, seed + i * 0.22)).join("");

const left = field(380, 380, 0.6);
const right = field(1060, 560, 3.4);

export default function Rings({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMid slice"
      className={`rings ${className}`}
      fill="none"
      strokeWidth="1"
      vectorEffect="non-scaling-stroke"
    >
      <path className="rings-a" d={left} />
      <path className="rings-b" d={right} />
    </svg>
  );
}
