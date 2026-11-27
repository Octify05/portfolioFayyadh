/** Renders a heading, with *marked* words set in the serif accent. */
export default function Mix({ text, words = false }: { text: string; words?: boolean }) {
  // Splitting on the asterisks leaves the accent runs at the odd positions.
  return text.split("*").map((part, index) => {
    const accent = index % 2 === 1;
    if (!words) {
      return accent ? (
        <em key={index} className="accent">
          {part}
        </em>
      ) : (
        part
      );
    }
    // Word by word, so the statement can light up as it is scrolled through.
    return part.split(/(\s+)/).map((word, i) =>
      word.trim() ? (
        <span key={`${index}-${i}`} data-word className={accent ? "accent" : undefined}>
          {word}
        </span>
      ) : (
        word
      ),
    );
  });
}
