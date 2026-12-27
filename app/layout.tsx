import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Inter } from "next/font/google";
import type { ReactNode } from "react";
import { ChatWidget } from "@/components/ChatWidget";
import { Footer } from "@/components/Footer";
import { LoadingScreen } from "@/components/LoadingScreen";
import { MotionProvider } from "@/components/MotionProvider";
import { Navbar } from "@/components/Navbar";
import { personal } from "@/data/personal";
import { getSiteUrl } from "@/lib/site";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
});

const title = `${personal.name} | ${personal.title}`;

export const metadata: Metadata = {
  metadataBase: getSiteUrl(),
  title: { default: title, template: `%s | ${personal.name}` },
  description: personal.intro,
  authors: [{ name: personal.name }],
  openGraph: { type: "website", siteName: personal.name, title, description: personal.intro, locale: "en_US" },
  twitter: { card: "summary_large_image", title, description: personal.intro },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

/** Runs before the first paint, so the saved theme never flashes and the intro plays once per visit. */
const bootScript = `try{var d=document.documentElement;if(localStorage.getItem("theme")==="dark")d.dataset.theme="dark";if(sessionStorage.getItem("intro")||location.hash||matchMedia("(prefers-reduced-motion: reduce)").matches)d.dataset.intro="seen"}catch(e){}`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${inter.variable} ${instrument.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        <noscript>
          <style>{`.intro{display:none}[style*="opacity:0"]{opacity:1!important;transform:none!important;filter:none!important}`}</style>
        </noscript>
      </head>
      <body>
        <a
          href="#content"
          className="fixed left-4 top-4 z-[110] -translate-y-20 rounded-full bg-button px-5 py-3 text-sm text-button-text focus:translate-y-0"
        >
          Skip to content
        </a>
        <MotionProvider>
          <LoadingScreen />
          <Navbar />
          <main id="content">{children}</main>
          <Footer />
          {/* Hidden until the Gemini key is set, so visitors never meet a chat that cannot answer. */}
          {process.env.GEMINI_API_KEY?.trim() && <ChatWidget />}
        </MotionProvider>
      </body>
    </html>
  );
}
