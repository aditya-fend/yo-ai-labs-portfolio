import type { Metadata, Viewport } from "next";
import {
  Bricolage_Grotesque,
  Instrument_Sans,
  Instrument_Serif,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";

const display = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  display: "swap",
});

const sans = Instrument_Sans({
  variable: "--font-instrument",
  subsets: ["latin"],
  display: "swap",
});

const serif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: "italic",
  display: "swap",
});

const mono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://yo-ai-labs-portfolio.vercel.app"),
  title: {
    default: "Aditya Fend — Frontend / UI Engineer",
    template: "%s — Aditya Fend",
  },
  description:
    "React + TypeScript engineer focused on complex UI, SVG/Canvas rendering, and translating visual specs into reproducible, tested builds.",
  keywords: [
    "Frontend Engineer",
    "UI Engineer",
    "React",
    "TypeScript",
    "Canvas",
    "SVG",
    "Next.js",
  ],
  authors: [{ name: "Aditya Fend", url: "https://github.com/aditya-fend" }],
  openGraph: {
    type: "website",
    title: "Aditya Fend — Frontend / UI Engineer",
    description:
      "Complex interfaces, precise code. React + TypeScript, SVG/Canvas rendering, visual specs translated into tested builds.",
    siteName: "Aditya Fend",
  },
  twitter: {
    card: "summary_large_image",
    title: "Aditya Fend — Frontend / UI Engineer",
    description:
      "Complex interfaces, precise code. React + TypeScript, SVG/Canvas rendering, visual specs translated into tested builds.",
  },
};

export const viewport: Viewport = {
  themeColor: "#07070a",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${sans.variable} ${serif.variable} ${mono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-signal focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:uppercase focus:tracking-widest focus:text-black"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
