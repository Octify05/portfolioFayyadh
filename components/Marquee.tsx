"use client";

import { Pause, Play } from "lucide-react";
import { useState } from "react";

type Props = { label: string; items: string[]; pause: string; play: string };

export default function Marquee({ label, items, pause, play }: Props) {
  const [paused, setPaused] = useState(false);

  return (
    <div className="marquee relative flex items-stretch bg-sage text-navy" data-paused={paused}>
      <div className="min-w-0 flex-1 overflow-hidden">
        <div className="marquee-track">
          {[0, 1].map((copy) => (
            <ul
              key={copy}
              aria-label={copy === 0 ? label : undefined}
              aria-hidden={copy === 1 ? "true" : undefined}
              className="marquee-copy flex shrink-0 items-center py-5 md:py-7"
            >
              {items.map((item) => (
                <li key={item} className="flex items-center whitespace-nowrap display text-4xl md:text-6xl">
                  <span className="px-6">{item}</span>
                  <span aria-hidden="true" className="size-3 rotate-45 bg-navy" />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
      <button
        type="button"
        onClick={() => setPaused((value) => !value)}
        aria-label={paused ? play : pause}
        className="marquee-control inline-flex min-h-12 w-14 shrink-0 items-center justify-center border-l border-navy hover:bg-navy hover:text-ivory"
      >
        {paused ? <Play aria-hidden="true" size={18} /> : <Pause aria-hidden="true" size={18} />}
      </button>
    </div>
  );
}
