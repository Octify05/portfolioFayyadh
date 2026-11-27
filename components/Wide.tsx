/**
 * A word set exactly as wide as its container, at every screen size. Decorative:
 * the heading or paragraph around it carries the text for screen readers.
 */
export default function Wide({ text, className = "", tall = 1 }: { text: string; className?: string; tall?: number }) {
  // Heavy condensed capitals average about 0.6em per letter.
  // "tall" squeezes bigger letters into the same width.
  const size = Math.round((1000 / (text.length * 0.6)) * tall);
  const height = Math.round(size * 0.74);
  return (
    <svg aria-hidden="true" viewBox={`0 0 1000 ${height}`} className={`wide ${className}`}>
      <text x="0" y={height - 1} textLength="1000" lengthAdjust="spacingAndGlyphs" style={{ fontSize: size }}>
        {text.toUpperCase()}
      </text>
    </svg>
  );
}
