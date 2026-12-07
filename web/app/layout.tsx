import type { Metadata } from "next";
import localFont from "next/font/local";
import { getAppBaseUrl } from "@/lib/env";
import "./globals.css";

const youngSerif = localFont({
  src: "./fonts/YoungSerif-Regular.woff2",
  weight: "400",
  variable: "--font-young-serif",
  display: "swap",
});

const carlito = localFont({
  src: [
    { path: "./fonts/Carlito-Regular.woff2", weight: "400", style: "normal" },
    { path: "./fonts/Carlito-Bold.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-carlito",
  display: "swap",
});

const courierPrime = localFont({
  src: [
    { path: "./fonts/CourierPrime-Regular.woff2", weight: "400", style: "normal" },
    { path: "./fonts/CourierPrime-Bold.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-courier-prime",
  display: "swap",
});

const caveat = localFont({
  src: "./fonts/Caveat-Bold.woff2",
  weight: "700",
  variable: "--font-caveat",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(getAppBaseUrl()),
  title: "NexusPlan — Plan the event. Then let the plan change.",
  description:
    "A closed-loop event operations agent that watches live RSVPs, checks constraints C1–C9, and updates the plan automatically.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${youngSerif.variable} ${carlito.variable} ${courierPrime.variable} ${caveat.variable}`}
    >
      <body className="graph-paper text-ink antialiased min-h-screen flex flex-col selection:bg-sun selection:text-ink">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <footer className="w-full border-t-2 border-ink bg-ink text-paper py-5 px-6 text-center text-[0.875rem] font-mono font-bold tracking-[0.06em] uppercase">
          NexusPlan · Amogh Mani Tripathi · Arnav Mukharji · Track 06 — AI Event Planning Agent
        </footer>
      </body>
    </html>
  );
}
