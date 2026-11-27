import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { base } from "@/lib/content";
import type { Content } from "@/lib/content/types";
import { findImage } from "@/lib/images";
import Mix from "./Mix";

const slug = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export default function Partnerships({ c }: { c: Content }) {
  const p = c.partnerships;
  const [inKind, cash] = p.results;

  return (
    <section id="partnerships" aria-labelledby="partnerships-heading" className="section partners bg-slate">
      <div className="wrap">
        <div className="grid items-end gap-6 lg:grid-cols-12">
          <h2 id="partnerships-heading" className="h2 lg:col-span-8" data-lines>
            <Mix text={p.heading} />
          </h2>
          <div className="lg:col-span-4">
            <p>{p.description}</p>
            <Link href={`${base(c.locale)}/work/compsphere`} className="text-link mt-2 text-sand">
              {p.cta}
              <ArrowUpRight aria-hidden="true" size={18} />
            </Link>
          </div>
        </div>

        {/* Two different surfaces so in-kind support is never read as cash. */}
        <dl className="figures">
          <div className="figure-in-kind">
            <dt>
              <span className="block text-lg font-bold">{inKind.type}</span>
              <span className="block">{inKind.label}</span>
            </dt>
            <dd data-lines>{inKind.value}</dd>
          </div>
          <div className="figure-cash">
            <dt>
              <span className="block text-lg font-bold">{cash.type}</span>
              <span className="block">{cash.label}</span>
            </dt>
            <dd data-lines>{cash.value}</dd>
          </div>
        </dl>
        <p className="mt-3 text-sm text-sand">{p.note}</p>

        <h3 className="meta mt-20 text-sand">{p.wallHeading}</h3>
        <ul className="lineup">
          {p.partners.map((partner) => {
            const logo = findImage("partners", slug(partner));
            return (
              <li key={partner}>
                {logo ? <Image src={logo} alt={partner} width={180} height={64} className="h-[1em] w-auto object-contain" /> : partner}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
