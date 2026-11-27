export type Locale = "en" | "id";

export type ProjectSlug = "pharmasis" | "compsphere" | "compconnect";

/*
 * Headings may mark accent words with *asterisks*. They render in the serif.
 * Empty lists are not rendered: fill them only when the facts exist.
 */

export type Experience = {
  organization: string;
  role: string;
  category: string;
  /** Empty when no date has been confirmed. */
  period: string;
  summary: string;
  description: string;
  responsibilities: string[];
  achievements: string[];
  results: { value: string; label: string }[];
  /** Folder under public/images. */
  folder: string;
  caseSlug?: ProjectSlug;
  related?: { name: string; description: string };
  /** Several positions in one organization; `role` repeats the primary one. */
  positions?: { role: string; category: string; primary?: boolean }[];
};

export type Project = {
  key: ProjectSlug | "oma";
  name: string;
  category: string;
  role?: string;
  description: string;
  status: string;
  /** Path without the locale prefix. */
  path: string;
  linkLabel: string;
};

export type CaseStudy = {
  slug: ProjectSlug;
  title: string;
  category: string;
  role: string;
  status: string;
  summary: string;
  /** A section with no paragraphs is not rendered. Fill it when the facts exist. */
  sections: { id: string; heading: string; body: string[] }[];
};

export type Content = {
  locale: Locale;
  meta: { title: string; description: string };
  ui: {
    skip: string;
    menu: string;
    close: string;
    openMenu: string;
    navLabel: string;
    otherLanguage: { label: string; name: string };
    pause: string;
    play: string;
    previous: string;
    next: string;
    openImage: string;
    photoOf: string;
    back: string;
    nextCase: string;
    role: string;
    status: string;
    documentation: string;
    scroll: string;
    details: string;
    responsibilities: string;
    achievements: string;
    results: string;
    related: string;
    caseStudy: string;
    pages: string;
    elsewhere: string;
  };
  nav: { id: string; label: string }[];
  connect: string;
  hero: {
    identity: string;
    education: string;
    headline: string;
    description: string;
    work: string;
    portraitAlt: string;
  };
  marquee: { label: string; items: string[] };
  about: {
    heading: string;
    body: string[];
    facts: { label: string; value: string }[];
    photoAlt: string;
  };
  focus: {
    heading: string;
    technology: { title: string; text: string; items: string[] };
    business: { title: string; text: string; items: string[] };
    meet: string;
  };
  experience: { heading: string; intro: string; hint: string; items: Experience[] };
  work: { heading: string; projects: Project[] };
  partnerships: {
    heading: string;
    description: string;
    results: { value: string; label: string; type: string }[];
    note: string;
    wallHeading: string;
    partners: string[];
    cta: string;
  };
  recognition: {
    heading: string;
    title: string;
    event: string;
    year: string;
    description: string;
    photoAlt: string;
    leadershipHeading: string;
    leadership: { role: string; where: string }[];
  };
  production: {
    heading: string;
    description: string;
    items: { name: string; role: string; folder: string }[];
  };
  contact: {
    heading: string;
    description: string;
    linkedin: string;
    instagram: string;
    copy: string;
    copied: string;
    copyFailed: string;
  };
  cases: CaseStudy[];
};
