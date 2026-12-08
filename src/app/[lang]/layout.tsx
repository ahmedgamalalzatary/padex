import type { Metadata } from "next";
import { El_Messiri, Fraunces, Geist, IBM_Plex_Sans_Arabic } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { LocaleProvider } from "@/i18n/client";
import { LOCALES } from "@/i18n/config";
import { pageI18n, type LangProps } from "@/i18n/server";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
  axes: ["SOFT", "WONK", "opsz"],
});

/* No metric-adjusted fallback: it would swallow the Latin text meant for the fonts above. */
const plexArabic = IBM_Plex_Sans_Arabic({
  variable: "--font-plex-arabic",
  subsets: ["arabic"],
  weight: ["400", "500", "600"],
  display: "swap",
  adjustFontFallback: false,
  preload: false,
});

const elMessiri = El_Messiri({
  variable: "--font-el-messiri",
  subsets: ["arabic"],
  display: "swap",
  adjustFontFallback: false,
  preload: false,
});

export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LangProps): Promise<Metadata> {
  const { locale, t } = await pageI18n(params);
  return {
    metadataBase: new URL("https://padexclub.example"),
    title: {
      default: t("PadeX Club — Newest Sports Community · El Sheikh Zayed"),
      template: "%s · PadeX Club",
    },
    description: t(
      "PadeX Club — the newest sports community in El Sheikh Zayed. Two premium padel courts and a football field. Coaching, leagues, lounge, and effortless online booking.",
    ),
    keywords: [
      "padel",
      "padel Egypt",
      "Sheikh Zayed",
      "football court",
      "PadeX Club",
      "padel booking",
      ...(locale === "ar" ? ["بادل", "بادل مصر", "الشيخ زايد", "حجز ملعب بادل"] : []),
    ],
    openGraph: {
      title: t("PadeX Club — Newest Sports Community"),
      description: t(
        "Two premium padel courts and a football field in El Sheikh Zayed. Book your game.",
      ),
      type: "website",
      locale: locale === "ar" ? "ar_EG" : "en_US",
    },
  };
}

export default async function RootLayout({
  children,
  params,
}: LangProps & { children: React.ReactNode }) {
  const { locale } = await pageI18n(params);

  return (
    <html
      lang={locale}
      dir={locale === "ar" ? "rtl" : "ltr"}
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${fraunces.variable} ${plexArabic.variable} ${elMessiri.variable} h-full antialiased`}
    >
      <body
        suppressHydrationWarning
        className="grain min-h-full flex flex-col bg-canvas text-ink"
      >
        <LocaleProvider locale={locale}>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </LocaleProvider>
      </body>
    </html>
  );
}
