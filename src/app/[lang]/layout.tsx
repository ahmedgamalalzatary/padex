import type { Metadata } from "next";
import { Chakra_Petch, Geist, IBM_Plex_Sans_Arabic, Reem_Kufi } from "next/font/google";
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

const chakra = Chakra_Petch({
  variable: "--font-chakra",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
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

const reemKufi = Reem_Kufi({
  variable: "--font-reem-kufi",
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
    metadataBase: new URL("https://gglounge.example"),
    title: {
      default: t("GG Lounge — PlayStation Lounge · El Sheikh Zayed"),
      template: "%s · GG Lounge",
    },
    description: t(
      "GG Lounge — the PlayStation lounge in El Sheikh Zayed. Solo pods, private rooms and an event arena. Book your hours online, join weekly tournaments.",
    ),
    keywords: [
      "PlayStation",
      "PS5",
      "gaming lounge",
      "Sheikh Zayed",
      "GG Lounge",
      "PlayStation booking",
      ...(locale === "ar" ? ["بلايستيشن", "بلايستيشن الشيخ زايد", "الشيخ زايد", "حجز بلايستيشن"] : []),
    ],
    openGraph: {
      title: t("GG Lounge — PlayStation Lounge"),
      description: t(
        "PS5 pods, private rooms and an event arena in El Sheikh Zayed. Book your hours.",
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
      className={`${geistSans.variable} ${chakra.variable} ${plexArabic.variable} ${reemKufi.variable} h-full antialiased`}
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
