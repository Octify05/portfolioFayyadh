import { ArrowLeft } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { base, content } from "@/lib/content";
import type { Locale } from "@/lib/content/types";
import { findImage, listImages } from "@/lib/images";
import Footer from "./Footer";
import Plate from "./Plate";
import Rings from "./Rings";
import Wide from "./Wide";

export default function CaseStudy({ locale, slug }: { locale: Locale; slug: string }) {
  const c = content[locale];
  const index = c.cases.findIndex((item) => item.slug === slug);
  if (index < 0) notFound();

  const study = c.cases[index];
  const next = c.cases[(index + 1) % c.cases.length];
  const sections = study.sections.filter((section) => section.body.length > 0);
  const cover = findImage(study.slug, "cover") ?? findImage(study.slug);
  const photos = [...listImages(study.slug), ...(study.slug === "pharmasis" ? listImages("oma") : [])].filter(
    (src) => src !== cover,
  );

  return (
    <>
      <main id="content">
        <header className="case-head">
          <Rings className="hero-rings" />
          <div className="wrap relative">
            <Link href={`${base(locale) || "/"}#work`} className="text-link text-sand">
              <ArrowLeft aria-hidden="true" size={18} />
              {c.ui.back}
            </Link>
            <p className="meta mt-8 text-sand">{study.category}</p>
            <h1 className="enter mt-3">
              <span className="sr-only">{study.title}</span>
              <Wide text={study.title} />
            </h1>
            <div className="mt-8 grid gap-6 border-t border-steel pt-6 lg:grid-cols-12">
              <p className="accent-line lg:col-span-6">{study.summary}</p>
              <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-6">
                <div>
                  <dt className="meta text-sand">{c.ui.role}</dt>
                  <dd>{study.role}</dd>
                </div>
                <div>
                  <dt className="meta text-sand">{c.ui.status}</dt>
                  <dd>{study.status}</dd>
                </div>
              </dl>
            </div>
          </div>
        </header>

        <div data-theme="light" className="section bg-ivory text-navy">
          <div className="wrap">
            <div data-mask className="case-cover">
              <Plate src={cover} alt={study.title} word={study.title.split(" ")[0]} tone="steel" sizes="(min-width: 1024px) 90vw, 100vw" priority className="size-full" />
            </div>
            {sections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                aria-labelledby={`${section.id}-heading`}
                className="grid gap-4 border-t border-steel py-10 lg:grid-cols-12"
              >
                <h2 id={`${section.id}-heading`} className="display text-[clamp(2rem,3.5vw,3rem)] lg:col-span-5">
                  {section.heading}
                </h2>
                <div className="space-y-4 text-lg lg:col-span-7">
                  {section.body.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </section>
            ))}

            {photos.length > 0 && (
              <section aria-labelledby="documentation-heading" className="border-t border-steel pt-10">
                <h2 id="documentation-heading" className="display text-4xl">
                  {c.ui.documentation}
                </h2>
                <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                  {photos.map((src) => (
                    <li key={src} className="relative aspect-[4/3] overflow-hidden">
                      <Image src={src} alt={`${c.ui.photoOf} ${study.title}`} fill sizes="(min-width: 640px) 50vw, 100vw" className="object-cover" />
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>
        </div>

        <nav aria-label={c.ui.nextCase} className="section bg-slate">
          <div className="wrap">
            <p className="meta text-sand">{c.ui.nextCase}</p>
            <Link href={`${base(locale)}/work/${next.slug}`} className="case-next">
              {next.title}
            </Link>
          </div>
        </nav>
      </main>
      <Footer c={c} />
    </>
  );
}
