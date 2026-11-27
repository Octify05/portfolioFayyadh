"use client";

import { ArrowUpRight, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState, type CSSProperties, type MouseEvent, type ReactNode } from "react";
import type { Content, Locale } from "@/lib/content/types";

type Props = {
  locale: Locale;
  nav: Content["nav"];
  connect: string;
  ui: Content["ui"];
  /** Server-rendered picture wall and profile links for the open menu. */
  gallery: ReactNode;
  socials: ReactNode;
};

/** Wordmark and menu button, opening a fullscreen editorial menu. */
export default function Nav({ locale, nav, connect, ui, gallery, socials }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState("home");
  const pathname = usePathname();
  const home = locale === "id" ? "/id" : "/";
  const other = locale === "id" ? pathname.replace(/^\/id/, "") || "/" : `/id${pathname === "/" ? "" : pathname}`;

  const show = () => {
    // The section under the middle of the screen is where the visitor is.
    const seen = nav.filter(({ id }) => {
      const el = document.getElementById(id);
      return el && el.getBoundingClientRect().top < window.innerHeight / 2;
    });
    setCurrent(pathname === home ? (seen.at(-1)?.id ?? "home") : "work");
    dialog.current?.showModal();
    setOpen(true);
  };
  const close = () => dialog.current?.close();

  // Any link inside closes the menu; the navigation then proceeds.
  const onClick = (event: MouseEvent) => {
    if ((event.target as Element).closest("a")) close();
  };

  return (
    <header className="bar">
      <Link href={home} className="wordmark" aria-label="M. Fayyadh Abdurrahman">
        <span>M. Fayyadh</span>
        <span>Abdurrahman</span>
      </Link>
      <div className="flex gap-2">
        <Link href={`${home}#contact`} className="btn btn-sage max-sm:hidden">
          {connect}
          <ArrowUpRight aria-hidden="true" size={18} />
        </Link>
        <button type="button" className="burger" onClick={show} aria-haspopup="dialog" aria-expanded={open} aria-controls="menu" aria-label={ui.openMenu}>
          <span />
          <span />
        </button>
      </div>

      <dialog ref={dialog} id="menu" className="menu" aria-label={ui.menu} onClose={() => setOpen(false)} onClick={onClick}>
        <div className="menu-top">
          <Link href={home} className="wordmark">
            <span>M. Fayyadh</span>
            <span>Abdurrahman</span>
          </Link>
          <div className="flex gap-2">
            <Link href={other} hrefLang={locale === "id" ? "en" : "id"} aria-label={ui.otherLanguage.name} className="btn">
              {ui.otherLanguage.label}
            </Link>
            <button type="button" className="burger burger-close" onClick={close} aria-label={ui.close}>
              <X aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="menu-body">
          <div className="menu-gallery">{gallery}</div>
          <div className="menu-side">
            <nav aria-label={ui.navLabel}>
              <ul>
                {nav.map((item, index) => (
                  <li key={item.id} style={{ "--i": index } as CSSProperties}>
                    <Link href={`${home}#${item.id}`} aria-current={current === item.id ? "location" : undefined} className="menu-link">
                      {item.label}
                      <svg aria-hidden="true" viewBox="0 0 100 12" preserveAspectRatio="none">
                        <path d="M1 8 C 18 2, 30 11, 48 6 S 78 2, 99 7" />
                      </svg>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="menu-social">
              <p className="meta text-sand">{ui.elsewhere}</p>
              {socials}
            </div>
          </div>
        </div>
      </dialog>
    </header>
  );
}
