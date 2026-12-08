"use client";

import NextLink from "next/link";
import { createContext, useContext, type ComponentProps, type ReactNode } from "react";
import { getI18n } from ".";
import { localePath, type Locale } from "./config";

const LocaleContext = createContext<Locale>("en");

export function LocaleProvider({ locale, children }: { locale: Locale; children: ReactNode }) {
  return <LocaleContext.Provider value={locale}>{children}</LocaleContext.Provider>;
}

export function useI18n() {
  return getI18n(useContext(LocaleContext));
}

/* next/link that stays in the current language. */
export function Link({ href, ...props }: ComponentProps<typeof NextLink> & { href: string }) {
  const locale = useContext(LocaleContext);
  return <NextLink href={localePath(locale, href)} {...props} />;
}
