"use client";

import { ArrowUpRight, Plus, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState, type CSSProperties, type MouseEvent, type PointerEvent } from "react";
import type { Content, Experience as Item } from "@/lib/content/types";
import Plate, { type Tone } from "./Plate";
import Wide from "./Wide";

export type ExperienceCard = Item & { cover?: string; photos: string[] };

type Props = {
  items: ExperienceCard[];
  heading: string;
  intro: string;
  hint: string;
  ui: Content["ui"];
  /** Locale prefix for case study links. */
  prefix: string;
};

const tones: Tone[] = ["steel", "sand", "sage", "slate", "navy"];
const tone = (index: number) => tones[index % tones.length];
const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter((word) => /^[A-Z0-9]/.test(word) && !/^\d+$/.test(word))
    .slice(0, 3)
    .map((word) => word[0])
    .join("");

/**
 * A large preview beside a stack of cards. A mouse or keyboard focus previews a
 * card; selecting the previewed card opens its full detail. Touch screens use
 * the first tap to expand and the second to open.
 */
export default function Experience({ items, heading, intro, hint, ui, prefix }: Props) {
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const current = items[active];
  const detail = items[open];

  const show = (index: number) => {
    setOpen(index);
    dialog.current?.showModal();
  };

  const select = (index: number) => {
    if (index === active) show(index);
    else {
      setActive(index);
      // A mouse has already previewed the card on the way in.
      if (window.matchMedia("(hover: hover)").matches) show(index);
    }
  };

  // Move events, not enter events: cards resizing under a still pointer must not switch.
  const preview = (event: PointerEvent, index: number) => {
    if (event.pointerType === "mouse" && index !== active) setActive(index);
  };

  const onBackdrop = (event: MouseEvent) => {
    if (event.target === dialog.current) dialog.current.close();
  };

  return (
    <>
      <div className="wrap">
        <h2 id="experience-heading" className="xp-title">
          <span className="sr-only">{heading}</span>
          <span data-mask className="block">
            <Wide text={heading} />
          </span>
        </h2>
        <div className="xp-intro">
          <p className="accent-line">{intro}</p>
          <p className="text-sm text-sand">{hint}</p>
        </div>

        <div className="xp">
          <div className="xp-stage" aria-hidden="true">
            <div key={active} className="xp-stage-in">
              <Plate src={current.cover} alt="" word={initials(current.organization)} tone={tone(active)} sizes="(min-width: 1024px) 55vw, 100vw" className="size-full" />
              <div className="xp-caption">
                <p className="meta">
                  {current.category}
                  {current.period && ` · ${current.period}`}
                </p>
                <p className="xp-name">{current.organization}</p>
                <Roles item={current} />
                <p className="max-w-lg">{current.summary}</p>
              </div>
            </div>
          </div>

          <ol className="xp-stack">
            {items.map((item, index) => {
              const on = index === active;
              return (
                <li key={item.organization} style={{ "--i": index } as CSSProperties}>
                  <button
                    type="button"
                    className="xp-card"
                    data-active={on}
                    aria-haspopup="dialog"
                    aria-label={`${item.organization}, ${item.positions?.map((position) => position.role).join(", ") ?? item.role}. ${ui.details}`}
                    onClick={() => select(index)}
                    onPointerMove={(event) => preview(event, index)}
                    onFocus={(event) => {
                      if (event.target.matches(":focus-visible")) setActive(index);
                    }}
                  >
                    <span className="xp-card-head">
                      <span className="xp-card-name">{item.organization}</span>
                      <Plus aria-hidden="true" className="xp-card-plus" size={20} />
                    </span>
                    <span className="xp-card-body" aria-hidden={!on}>
                      <span className="xp-card-thumb">
                        <Plate src={item.cover} alt="" word={initials(item.organization)} tone={tone(index)} sizes="(min-width: 1024px) 10rem, 40vw" className="size-full" />
                      </span>
                      <span className="xp-card-text">
                        <Roles item={item} />
                        {!item.positions && <span className="xp-card-summary">{item.summary}</span>}
                        <span className="xp-card-more">
                          {ui.details}
                          <ArrowUpRight aria-hidden="true" size={16} />
                        </span>
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
      </div>

      <dialog ref={dialog} className="detail" aria-labelledby="detail-title" onClick={onBackdrop}>
        {/* First in order, and outside the keyed content, so it holds focus. */}
        <button type="button" onClick={() => dialog.current?.close()} className="detail-close" aria-label={ui.close}>
          <X aria-hidden="true" />
        </button>
        <div key={open} className="detail-grid">
          <div className="detail-media">
            <Plate src={detail.cover} alt={`${ui.photoOf} ${detail.organization}`} word={initials(detail.organization)} tone={tone(open)} sizes="(min-width: 1024px) 45vw, 100vw" className="detail-cover" />
            {detail.photos.length > 0 && (
              <ul className="grid grid-cols-3 gap-2 p-2">
                {detail.photos.slice(0, 6).map((src) => (
                  <li key={src} className="relative aspect-square">
                    <Image src={src} alt={`${ui.photoOf} ${detail.organization}`} fill sizes="12rem" className="object-cover" />
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="detail-body">
            <p className="meta text-steel">
              {detail.category}
              {detail.period && ` · ${detail.period}`}
            </p>
            <h3 id="detail-title" className="detail-title">
              {detail.organization}
            </h3>
            <Roles item={detail} categories />
            <p>{detail.description}</p>

            {detail.results.length > 0 && (
              <div>
                <h4 className="detail-label">{ui.results}</h4>
                <dl className="grid grid-cols-2 gap-3">
                  {detail.results.map((result) => (
                    <div key={result.label} className="flex flex-col border-t-2 border-navy pt-2">
                      <dt className="order-2 text-sm">{result.label}</dt>
                      <dd className="display order-1 text-[clamp(1.75rem,3.5vw,3rem)]">{result.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}
            <List title={ui.responsibilities} items={detail.responsibilities} />
            <List title={ui.achievements} items={detail.achievements} />
            {detail.related && (
              <div className="bg-navy p-5 text-ivory">
                <h4 className="detail-label text-sand">{ui.related}</h4>
                <p className="display text-2xl">{detail.related.name}</p>
                <p className="mt-2">{detail.related.description}</p>
              </div>
            )}
            {detail.caseSlug && (
              <Link href={`${prefix}/work/${detail.caseSlug}`} className="btn btn-navy self-start">
                {ui.caseStudy}
                <ArrowUpRight aria-hidden="true" size={18} />
              </Link>
            )}
          </div>
        </div>
      </dialog>
    </>
  );
}

/** One position, or several with the primary one set large. Spans, so it can sit in a button. */
function Roles({ item, categories = false }: { item: Item; categories?: boolean }) {
  if (!item.positions) return <span className="role">{item.role}</span>;
  return (
    <span className="roles">
      {item.positions.map((position) => (
        <span key={position.role} className="block" data-primary={position.primary || undefined}>
          <span className="role">{position.role}</span>
          {categories && <span className="role-category">{position.category}</span>}
        </span>
      ))}
    </span>
  );
}

function List({ title, items }: { title: string; items: string[] }) {
  if (items.length === 0) return null;
  return (
    <div>
      <h4 className="detail-label">{title}</h4>
      <ul className="detail-list">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
