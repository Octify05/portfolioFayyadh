/**
 * Contact details. A link renders only when its value is set, so nothing on the
 * site is ever dead or guessed.
 */
export const contact = {
  linkedin: "https://www.linkedin.com/in/muhammad-fayyadh-abdurrahman/",
  instagram: "https://www.instagram.com/mfayyadhabdurrahm/",
  instagramHandle: "@mfayyadhabdurrahm",
  github: "",
  email: "",
};

export const socials = [
  { label: "Instagram", detail: contact.instagramHandle, href: contact.instagram },
  { label: "LinkedIn", detail: "", href: contact.linkedin },
  { label: "GitHub", detail: "", href: contact.github },
].filter((social) => social.href);

export const siteName = "M. Fayyadh Abdurrahman";

/** Brand line, kept in English in both languages. */
export const tagline = "Technology meets *Business.* Ideas turn into *Impact.*";

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");
