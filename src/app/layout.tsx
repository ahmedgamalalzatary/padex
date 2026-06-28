import type { Metadata } from "next";
import { Fraunces, Geist } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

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

export const metadata: Metadata = {
  metadataBase: new URL("https://padexclub.example"),
  title: {
    default: "PadeX Club — Newest Sports Community · El Sheikh Zayed",
    template: "%s · PadeX Club",
  },
  description:
    "PadeX Club — the newest sports community in El Sheikh Zayed. Two premium padel courts and a football field. Coaching, leagues, lounge, and effortless online booking.",
  keywords: [
    "padel",
    "padel Egypt",
    "Sheikh Zayed",
    "football court",
    "PadeX Club",
    "padel booking",
  ],
  openGraph: {
    title: "PadeX Club — Newest Sports Community",
    description:
      "Two premium padel courts and a football field in El Sheikh Zayed. Book your game.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${fraunces.variable} h-full antialiased`}
    >
      <body
        suppressHydrationWarning
        className="grain min-h-full flex flex-col bg-canvas text-ink"
      >
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
