import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getI18n } from ".";
import type { MessageKey } from "./ar";
import { isLocale, localePath } from "./config";

export type LangProps = { params: Promise<{ lang: string }> };

export async function pageI18n(params: LangProps["params"]) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return getI18n(lang);
}

export function pageMetadata(path: string, title?: MessageKey, description?: MessageKey) {
  return async function generateMetadata({ params }: LangProps): Promise<Metadata> {
    const { locale, t } = await pageI18n(params);
    return {
      ...(title && { title: t(title) }),
      ...(description && { description: t(description) }),
      alternates: {
        canonical: localePath(locale, path),
        languages: { en: path, ar: localePath("ar", path), "x-default": path },
      },
    };
  };
}
