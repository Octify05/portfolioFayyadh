import { en } from "./en";
import { id } from "./id";
import type { Locale } from "./types";

export const content = { en, id };

/** URL prefix for a locale. English lives at the root. */
export const base = (locale: Locale) => (locale === "id" ? "/id" : "");
