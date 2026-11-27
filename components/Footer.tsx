import Link from "next/link";
import { base } from "@/lib/content";
import type { Content } from "@/lib/content/types";
import { findImage } from "@/lib/images";
import { tagline } from "@/lib/site";
import Mix from "./Mix";
import Plate from "./Plate";
import Rings from "./Rings";
import Socials from "./Socials";
import Wide from "./Wide";

/** The closing panel: a notched navy card with the portrait between the links. */
export default function Footer({ c }: { c: Content }) {
  const home = base(c.locale) || "/";
  return (
    <footer className="footer">
      <div className="footer-panel">
        <Rings className="footer-rings" />
        <p className="footer-tagline" data-lines>
          <Mix text={tagline} />
        </p>

        <div className="wrap footer-grid">
          <nav aria-label={c.ui.pages} className="footer-pages">
            <p className="meta text-sand">{c.ui.pages}</p>
            <ul>
              {c.nav.map((item) => (
                <li key={item.id}>
                  <Link href={`${home}#${item.id}`} className="footer-link">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="footer-portrait">
            <Plate src={findImage("profile", "footer") ?? findImage("profile", "portrait")} alt={c.hero.portraitAlt} word="MFA" tone="slate" sizes="20rem" className="size-full" />
          </div>
          <div className="footer-social">
            <p className="meta text-sand">{c.ui.elsewhere}</p>
            <Socials linkClassName="footer-link" />
          </div>
        </div>

        <div className="wrap">
          <p className="sr-only">M. Fayyadh Abdurrahman</p>
          <Wide text="Abdurrahman" className="footer-name" />
          <div className="flex flex-wrap justify-between gap-2 py-5 text-sm">
            <p>M. Fayyadh Abdurrahman, 2026</p>
            <p>
              {c.hero.identity} · {c.hero.education}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
