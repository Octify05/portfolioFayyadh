import { ArrowDown, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import type { Content } from "@/lib/content/types";
import { findImage } from "@/lib/images";
import { tagline } from "@/lib/site";
import Mix from "./Mix";
import Plate from "./Plate";
import Rings from "./Rings";
import Wide from "./Wide";

export default function Hero({ c }: { c: Content }) {
  const cutout = findImage("profile", "portrait-cutout");
  const portrait = findImage("profile", "portrait");

  return (
    <section id="home" aria-labelledby="hero-heading" data-hero className="hero">
      <Rings className="hero-rings" />

      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="enter meta" style={{ "--delay": "500ms" } as React.CSSProperties}>
            {c.hero.identity}
          </p>
          <h1 id="hero-heading" className="enter hero-headline" style={{ "--delay": "580ms" } as React.CSSProperties}>
            {c.hero.headline}
          </h1>
          <div className="enter hero-actions" style={{ "--delay": "700ms" } as React.CSSProperties}>
            <a href="#work" className="btn btn-solid">
              {c.hero.work}
            </a>
            <a href="#contact" className="btn">
              {c.connect}
              <ArrowUpRight aria-hidden="true" size={18} />
            </a>
          </div>
        </div>

        <div className="hero-figure">
          <div data-speed="0.12" className="hero-figure-inner">
            {cutout ? (
              <Image src={cutout} alt={c.hero.portraitAlt} fill sizes="(min-width: 1024px) 36vw, 90vw" className="enter-portrait object-contain object-bottom" preload fetchPriority="high" />
            ) : (
              <Plate
                src={portrait}
                alt={c.hero.portraitAlt}
                word="MFA"
                tone="steel"
                sizes="(min-width: 1024px) 34vw, 90vw"
                priority
                className="enter-portrait hero-arch"
              />
            )}
          </div>
        </div>

        <div className="hero-side">
          <p className="enter hero-tagline" style={{ "--delay": "820ms" } as React.CSSProperties}>
            <Mix text={tagline} />
          </p>
          <p className="enter hero-description" style={{ "--delay": "900ms" } as React.CSSProperties}>
            {c.hero.description}
          </p>
          <p className="enter meta hero-education" style={{ "--delay": "960ms" } as React.CSSProperties}>
            {c.hero.education}
          </p>
        </div>
      </div>

      <div className="wrap hero-name">
        <p className="hero-first enter" style={{ "--delay": "300ms" } as React.CSSProperties}>
          M. Fayyadh
        </p>
        <p className="sr-only">Abdurrahman</p>
        <div data-speed="-0.08" className="enter-name">
          <Wide text="Abdurrahman" tall={1.4} />
        </div>
      </div>

      <a href="#about" className="scroll-cue">
        {c.ui.scroll}
        <ArrowDown aria-hidden="true" size={16} />
      </a>
    </section>
  );
}
