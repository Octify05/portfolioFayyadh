import Image from "next/image";
import type { CSSProperties } from "react";

export type Tone = "navy" | "slate" | "steel" | "sage" | "sand";

type Props = {
  src?: string;
  alt: string;
  /** Set large in the panel while no photograph exists. */
  word: string;
  sizes: string;
  className?: string;
  tone?: Tone;
  priority?: boolean;
};

/**
 * A photograph, or a designed typographic panel until one is added. The panel is
 * decorative and never imitates a photo or a product screen.
 */
export default function Plate({ src, alt, word, sizes, className = "", tone = "steel", priority }: Props) {
  if (!src) {
    return (
      <span aria-hidden="true" className={`plate plate-${tone} ${className}`}>
        <span className="plate-media plate-lines" />
        <span className="plate-word" style={{ "--n": Math.max(3, word.length) } as CSSProperties}>
          {word}
        </span>
      </span>
    );
  }
  return (
    <span className={`plate ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        className="plate-media object-cover"
        preload={priority}
        fetchPriority={priority ? "high" : undefined}
      />
    </span>
  );
}
