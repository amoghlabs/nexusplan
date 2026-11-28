import type { Metadata } from "next";
import { Bricolage_Grotesque, Instrument_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--font-bricolage",
  display: "swap",
});

const instrument = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-instrument",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"),
  title: "NexusPlan — Plan the event. Then let the plan change.",
  description: "A closed-loop AI agent that watches live RSVPs, reasons over the event state, and takes the next operational action.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${instrument.variable} ${jetbrains.variable}`}
    >
      <body className="bg-bg-0 text-text-1 antialiased min-h-screen flex flex-col selection:bg-observe selection:text-bg-0">
        <a href="#main-content" className="skip-link">Skip to main content</a>
        <main id="main-content" className="flex-1">{children}</main>
        <footer className="w-full border-t border-line-1 bg-bg-1 py-3 px-6 text-center text-[11px] font-mono tracking-widest text-text-3 uppercase">
          NEURAL NEXUS / ASCENDANT AGENTS / TRACK 06
        </footer>
      </body>
    </html>
  );
}

