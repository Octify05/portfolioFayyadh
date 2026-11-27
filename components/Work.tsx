import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { base } from "@/lib/content";
import type { Content, Project } from "@/lib/content/types";
import { findImage } from "@/lib/images";
import Mix from "./Mix";
import Plate, { type Tone } from "./Plate";

const art: Record<Project["key"], { folder: string; word: string; tone: Tone }> = {
  pharmasis: { folder: "pharmasis", word: "Pharmasis", tone: "navy" },
  oma: { folder: "oma", word: "OMA", tone: "sage" },
  compsphere: { folder: "compsphere", word: "C26", tone: "steel" },
  compconnect: { folder: "compconnect", word: "Connect", tone: "sand" },
};

export default function Work({ c }: { c: Content }) {
  const project = (key: Project["key"]) => c.work.projects.find((item) => item.key === key)!;

  // Pharmasis leads at full width; OMA hangs off it; the two events sit offset.
  const story = (key: Project["key"], className: string) => {
    const item = project(key);
    const { folder, word, tone } = art[key];
    const href = `${base(c.locale)}${item.path}`;
    return (
      <article className={`story ${className}`}>
        <Link href={href} tabIndex={-1} aria-hidden="true" className="story-media">
          <div data-mask className="size-full">
            <div data-speed="0.08" className="story-zoom">
              <Plate src={findImage(folder)} alt="" word={word} tone={tone} sizes="(min-width: 1024px) 80vw, 100vw" className="size-full" />
            </div>
          </div>
        </Link>
        <div className="story-text">
          <p className="meta">
            {item.category} · {item.status}
          </p>
          <h3 className="story-name" data-lines>
            {item.name}
          </h3>
          {item.role && <p className="text-lg font-bold">{item.role}</p>}
          <p className="story-description">{item.description}</p>
          <Link href={href} className="text-link">
            {item.linkLabel}
            <ArrowUpRight aria-hidden="true" size={18} />
          </Link>
        </div>
      </article>
    );
  };

  return (
    <section id="work" aria-labelledby="work-heading" data-theme="light" className="section work bg-ivory text-navy">
      <div className="wrap">
        <h2 id="work-heading" className="h2 max-w-[16ch]" data-lines>
          <Mix text={c.work.heading} />
        </h2>
        {story("pharmasis", "story-flagship")}
        {story("oma", "story-related")}
        {story("compsphere", "story-split")}
        {story("compconnect", "story-offset")}
      </div>
    </section>
  );
}
