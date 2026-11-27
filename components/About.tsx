import type { Content } from "@/lib/content/types";
import { findImage } from "@/lib/images";
import Mix from "./Mix";
import Plate, { type Tone } from "./Plate";
import Rings from "./Rings";

type Shot = { folder: string; name?: string; caption: string; word: string; tone: Tone; speed: number; slot: string };

// Captions name real places and initiatives. Each slot takes the folder's photo.
const shots: Shot[] = [
  { folder: "profile", name: "about", caption: "President University", word: "MFA", tone: "navy", speed: 0.05, slot: "shot-a" },
  { folder: "pharmasis", caption: "Pharmasis", word: "AI", tone: "steel", speed: 0.16, slot: "shot-b" },
  { folder: "compsphere", caption: "Compsphere 2026", word: "C26", tone: "sand", speed: 0.1, slot: "shot-c" },
  { folder: "compconnect", caption: "Indosat Experience Center", word: "PM", tone: "sage", speed: 0.2, slot: "shot-d" },
  { folder: "bahtera-inauguration", caption: "MNC Tower", word: "Live", tone: "slate", speed: 0.07, slot: "shot-e" },
];

export default function About({ c }: { c: Content }) {
  const plates = shots.map((shot) => (
    <figure key={shot.slot} className={`shot ${shot.slot}`} data-speed={shot.speed}>
      <figcaption>{shot.caption}</figcaption>
      <div data-mask>
        <Plate
          src={findImage(shot.folder, shot.name) ?? (shot.name ? undefined : findImage(shot.folder))}
          alt={`${c.ui.photoOf} ${shot.caption}`}
          word={shot.word}
          tone={shot.tone}
          sizes="(min-width: 1024px) 36vw, 70vw"
          className="shot-plate"
        />
      </div>
    </figure>
  ));

  return (
    <section id="about" aria-labelledby="about-heading" data-theme="light" className="about bg-ivory text-navy">
      <Rings className="about-rings" />
      <div className="wrap statement">
        <h2 id="about-heading" data-words className="statement-text">
          <Mix text={c.about.heading} words />
        </h2>
      </div>

      <div className="wrap collage">
        {plates[0]}
        <p className="quote quote-1" data-lines>
          {c.about.body[0]}
        </p>
        {plates[1]}
        {plates[2]}
        {plates[3]}
        <p className="quote quote-2" data-lines>
          {c.about.body[1]}
        </p>
        {plates[4]}
        <dl className="facts">
          {c.about.facts.map((fact) => (
            <div key={fact.label} data-lines>
              <dt className="meta text-steel">{fact.label}</dt>
              <dd className="display text-[clamp(1.5rem,2.4vw,2.25rem)]">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
