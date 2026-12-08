import * as EN_CONTENT from "@/lib/data";
import { AR_CONTENT } from "@/lib/data.ar";
import { AR, type MessageKey } from "./ar";
import type { Locale } from "./config";

type Vars = Record<string, string | number>;

function build(locale: Locale) {
  function t(key: MessageKey, vars: Vars = {}): string {
    const text: string = locale === "ar" ? AR[key] : key;
    return text.replace(/\{(\w+)\}/g, (_, name: string) => String(vars[name]));
  }
  return { locale, t, ...EN_CONTENT, ...(locale === "ar" ? AR_CONTENT : {}) };
}

const I18N = { en: build("en"), ar: build("ar") };

/* Translator plus localized content. Same object every call, so it is safe in hook deps. */
export function getI18n(locale: Locale) {
  return I18N[locale];
}
