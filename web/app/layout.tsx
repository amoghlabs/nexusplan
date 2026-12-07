import type { Metadata } from "next";
import { Young_Serif, Carlito, Courier_Prime, Caveat } from "next/font/google";
import "./globals.css";

const youngSerif = Young_Serif({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-young-serif",
  display: "swap",
});

const carlito = Carlito({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-carlito",
  display: "swap",
});

const courierPrime = Courier_Prime({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-courier-prime",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["700"],
  variable: "--font-caveat",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"),
  title: "NexusPlan — Plan the event. Then let the plan change.",
  description:
    "A closed-loop event operations agent that watches live RSVPs, reasons over constraints C1–C9, and updates the plan automatically.",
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
