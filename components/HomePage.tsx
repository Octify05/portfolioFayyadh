import { base, content } from "@/lib/content";
import type { Locale } from "@/lib/content/types";
import { findImage, listImages } from "@/lib/images";
import About from "./About";
import Contact from "./Contact";
import Experience from "./Experience";
import Focus from "./Focus";
import Footer from "./Footer";
import Hero from "./Hero";
import Marquee from "./Marquee";
import Partnerships from "./Partnerships";
import Production from "./Production";
import Recognition from "./Recognition";
import Work from "./Work";

export default function HomePage({ locale }: { locale: Locale }) {
  const c = content[locale];

  const experiences = c.experience.items.map((item) => {
    const cover = findImage(item.folder, "cover") ?? findImage(item.folder);
    return { ...item, cover, photos: listImages(item.folder).filter((src) => src !== cover) };
  });

  return (
    <>
      <main id="content">
        <Hero c={c} />
        <Marquee label={c.marquee.label} items={c.marquee.items} pause={c.ui.pause} play={c.ui.play} />
        <About c={c} />
        <Focus c={c} />
        <section id="experience" aria-labelledby="experience-heading" className="section bg-navy">
          <Experience
            items={experiences}
            heading={c.experience.heading}
            intro={c.experience.intro}
            hint={c.experience.hint}
            ui={c.ui}
            prefix={base(locale)}
          />
        </section>
        <Work c={c} />
        <Partnerships c={c} />
        <Recognition c={c} />
        <section id="production" aria-labelledby="production-heading" className="production bg-navy">
          <Production
            heading={c.production.heading}
            description={c.production.description}
            ui={c.ui}
            items={c.production.items.map((item) => ({ name: item.name, role: item.role, images: listImages(item.folder) }))}
          />
        </section>
        <Contact c={c} />
      </main>
      <Footer c={c} />
    </>
  );
}
