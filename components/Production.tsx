"use client";

import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Image from "next/image";
import { useRef, useState, type KeyboardEvent, type MouseEvent } from "react";
import type { Content } from "@/lib/content/types";
import Mix from "./Mix";
import Plate, { type Tone } from "./Plate";

export type Reel = { name: string; role: string; images: string[] };

type Props = { items: Reel[]; heading: string; description: string; ui: Content["ui"] };

const tones: Tone[] = ["steel", "sand", "sage", "slate"];
const words = ["Live", "Camera", "Roll", "Crew"];

/**
 * A horizontal reel. On wide screens the page scroll drives it (see Motion);
 * elsewhere, and with reduced motion, it is an ordinary swipeable row.
 * Frames open a lightbox only when the event has photographs.
 */
export default function Production({ items, heading, description, ui }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [view, setView] = useState({ item: 0, image: 0 });
  const current = items[view.item];

  const open = (item: number) => {
    setView({ item, image: 0 });
    dialog.current?.showModal();
  };
  const step = (by: number) =>
    setView(({ item, image }) => {
      const total = items[item].images.length;
      return { item, image: (image + by + total) % total };
    });
  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === "ArrowRight") step(1);
    if (event.key === "ArrowLeft") step(-1);
  };
  const onBackdrop = (event: MouseEvent) => {
    if (event.target === dialog.current) dialog.current.close();
  };

  return (
    <>
      <div data-hscroll className="reel" tabIndex={0} role="group" aria-labelledby="production-heading">
        <div data-track className="reel-track">
          <div className="reel-intro">
            <h2 id="production-heading" className="h2">
              <Mix text={heading} />
            </h2>
            <p className="mt-6 max-w-sm">{description}</p>
          </div>
          {items.map((item, index) => {
            const cover = item.images[0];
            const frame = (
              <Plate src={cover} alt="" word={words[index % words.length]} tone={tones[index % tones.length]} sizes="(min-width: 1024px) 55vw, 85vw" className="reel-plate" />
            );
            return (
              <figure key={item.name} className="reel-item">
                {cover ? (
                  <button type="button" onClick={() => open(index)} aria-label={`${ui.openImage}: ${item.name}`} className="reel-open">
                    {frame}
                  </button>
                ) : (
                  frame
                )}
                <figcaption>
                  <h3 className="display text-[clamp(1.75rem,3vw,2.75rem)]">{item.name}</h3>
                  <p className="text-sand">{item.role}</p>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>

      <dialog ref={dialog} className="lightbox" aria-label={current?.name} onKeyDown={onKeyDown} onClick={onBackdrop}>
        <div className="flex items-center justify-between gap-4">
          <p className="font-semibold" aria-live="polite">
            {current?.name}, {current?.role} ({view.image + 1}/{current?.images.length || 1})
          </p>
          <button type="button" onClick={() => dialog.current?.close()} aria-label={ui.close} className="btn shrink-0">
            <X aria-hidden="true" />
          </button>
        </div>
        {current?.images[view.image] && (
          <div className="relative mt-3 h-[70svh]">
            <Image src={current.images[view.image]} alt={`${ui.photoOf} ${current.name}`} fill sizes="94vw" className="object-contain" />
          </div>
        )}
        {current && current.images.length > 1 && (
          <div className="mt-3 flex justify-center gap-3">
            <button type="button" onClick={() => step(-1)} aria-label={ui.previous} className="btn">
              <ChevronLeft aria-hidden="true" />
            </button>
            <button type="button" onClick={() => step(1)} aria-label={ui.next} className="btn">
              <ChevronRight aria-hidden="true" />
            </button>
          </div>
        )}
      </dialog>
    </>
  );
}
