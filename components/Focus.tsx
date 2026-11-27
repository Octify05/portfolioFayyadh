import type { Content } from "@/lib/content/types";
import Mix from "./Mix";
import Wide from "./Wide";

export default function Focus({ c }: { c: Content }) {
  const f = c.focus;
  const sides = [
    { ...f.technology, className: "focus-tech" },
    { ...f.business, className: "focus-biz" },
  ];

  return (
    <section id="focus" aria-labelledby="focus-heading" className="focus">
      <h2 id="focus-heading" className="focus-heading" data-lines>
        <Mix text={f.heading} />
      </h2>

      <div className="focus-split">
        {sides.map((side, index) => (
          <div key={side.title} className={`focus-side ${side.className}`}>
            <div data-slide={index === 0 ? -1 : 1} className="focus-inner">
              <h3>
                <span className="sr-only">{side.title}</span>
                <Wide text={side.title} />
              </h3>
              <p className="focus-question">{side.text}</p>
              <ul className="focus-list">
                {side.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
        <span aria-hidden="true" className="focus-cross">
          ×
        </span>
      </div>

      <p className="focus-meet wrap" data-lines>
        {f.meet}
      </p>
    </section>
  );
}
