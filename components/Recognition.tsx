import type { Content } from "@/lib/content/types";
import { findImage } from "@/lib/images";
import Mix from "./Mix";
import Plate from "./Plate";

export default function Recognition({ c }: { c: Content }) {
  const r = c.recognition;
  return (
    <section id="recognition" aria-labelledby="recognition-heading" data-theme="light" className="section award bg-sand text-navy">
      <div className="wrap award-grid">
        <h2 id="recognition-heading" className="award-heading" data-lines>
          <Mix text={r.heading} />
        </h2>
        <p className="award-title">
          <span className="award-rank" data-lines>
            {r.title.split(" ")[0]}
          </span>
          <span data-lines>{r.title.split(" ").slice(1).join(" ")}</span>
        </p>
        <div className="award-photo" data-mask>
          <Plate src={findImage("mr-ms-president")} alt={r.photoAlt} word="PU 2026" tone="navy" sizes="(min-width: 1024px) 34vw, 100vw" className="size-full" />
        </div>
        <div className="award-text">
          <p className="text-2xl font-bold">
            {r.event}, {r.year}
          </p>
          <p className="mt-2 max-w-md">{r.description}</p>
        </div>
        <div className="award-roles">
          <h3 className="meta">{r.leadershipHeading}</h3>
          <dl>
            {r.leadership.map((item) => (
              <div key={item.where}>
                <dt className="display text-[clamp(1.5rem,2.6vw,2.25rem)]">{item.role}</dt>
                <dd>{item.where}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
