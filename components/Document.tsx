import type { Metadata, Viewport } from "next";
import { Archivo, Gloock } from "next/font/google";
import type { ReactNode } from "react";
import "@/app/globals.css";
import { content } from "@/lib/content";
import type { Locale } from "@/lib/content/types";
import { findImage } from "@/lib/images";
import { siteName, siteUrl } from "@/lib/site";
import Motion from "./Motion";
import Nav from "./Nav";
import Plate, { type Tone } from "./Plate";
import Socials from "./Socials";

// One variable grotesque for display and reading, one serif for the accents.
const grotesque = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-grotesque", display: "swap" });
const serif = Gloock({ subsets: ["latin"], weight: "400", variable: "--font-gloock", display: "swap" });

export const viewport: Viewport = { themeColor: "#0d1b2a" };

export function pageMetadata(locale: Locale, path = "", title?: string, description?: string): Metadata {
  const c = content[locale];
  const url = `${locale === "id" ? "/id" : ""}${path}` || "/";
  return {
    metadataBase: new URL(siteUrl),
    title: title ?? c.meta.title,
    description: description ?? c.meta.description,
    alternates: {
      canonical: url,
      languages: { en: path || "/", id: `/id${path}` },
    },
    openGraph: {
      type: "website",
      siteName,
      title: title ?? c.meta.title,
      description: description ?? c.meta.description,
      url,
      locale: locale === "id" ? "id_ID" : "en_US",
    },
    twitter: { card: "summary_large_image" },
  };
}

const menuShots: { folder: string; name?: string; word: string; tone: Tone }[] = [
  { folder: "profile", name: "menu", word: "MFA", tone: "steel" },
  { folder: "pharmasis", word: "AI", tone: "sage" },
  { folder: "compsphere", word: "C26", tone: "slate" },
  { folder: "bahtera-inauguration", word: "Live", tone: "sand" },
];

// Plays the opening curtain once per visit; marks scripting for the motion styles.
const boot = `var d=document.documentElement;d.classList.add('js','m-enter');try{if(sessionStorage.getItem('seen'))d.classList.add('seen');sessionStorage.setItem('seen','1')}catch(e){}`;

export default function Document({ locale, children }: { locale: Locale; children: ReactNode }) {
  const c = content[locale];
  const gallery = menuShots.map((shot) => (
    <Plate
      key={shot.folder}
      src={findImage(shot.folder, shot.name) ?? (shot.name ? undefined : findImage(shot.folder))}
      alt=""
      word={shot.word}
      tone={shot.tone}
      sizes="25vw"
      className="menu-plate"
    />
  ));

  return (
    <html lang={locale} className={`${grotesque.variable} ${serif.variable}`} data-type="service" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <meta name="page-type" content="service" />
        <meta name="site-kind" content="other" />
        <script dangerouslySetInnerHTML={{ __html: boot }} />
      </head>
      <body>
        <a href="#content" className="skip">
          {c.ui.skip}
        </a>
        <div className="curtain" aria-hidden="true">
          <span>MFA</span>
        </div>
        <Nav locale={locale} nav={c.nav} connect={c.connect} ui={c.ui} gallery={gallery} socials={<Socials className="flex flex-wrap gap-x-6" />} />
        {children}
        <Motion />
      </body>
    </html>
  );
}
