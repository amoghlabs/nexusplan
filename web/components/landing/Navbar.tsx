import React from "react";
import Link from "next/link";
import { ArrowUpRightIcon } from "../ui/Icons";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-line-1 bg-bg-0/90 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 md:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand */}
        <div className="flex items-center gap-3">
          <Link href="/" className="flex items-center gap-2">
            <span className="font-display font-extrabold text-lg text-text-1 tracking-tight">
              NexusPlan
            </span>
            <span className="text-text-4 text-xs font-mono">by Neural Nexus</span>
          </Link>
          <div className="hidden sm:inline-flex items-center px-2.5 py-0.5 rounded-pill border border-line-2 bg-bg-2 text-[10px] font-mono text-observe uppercase tracking-wider">
            TRACK 06 / EVENT PLANNING AGENT
          </div>
        </div>

        {/* Links */}
        <nav className="hidden lg:flex items-center gap-6 text-xs font-mono text-text-3 uppercase tracking-wider">
          <a href="#problem" className="hover:text-text-1 transition-colors">
            01 / Problem
          </a>
          <a href="#solution" className="hover:text-text-1 transition-colors">
            02 / Solution
          </a>
          <a href="#loop" className="hover:text-text-1 transition-colors">
            03 / Loop
          </a>
          <a href="#demo" className="hover:text-text-1 transition-colors">
            04 / Demo
          </a>
          <a href="#build" className="hover:text-text-1 transition-colors">
            05 / Build
          </a>
        </nav>

        {/* CTA */}
        <div className="flex items-center gap-3">
          <Link
            href="/app?judge=1"
            className="hidden sm:inline-flex items-center px-3 py-1.5 rounded-pill border border-line-2 bg-bg-2 text-xs font-mono text-text-2 hover:bg-bg-3 transition-colors"
          >
            Judge Mode (90s)
          </Link>
          <Link
            href="/app"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-pill bg-text-1 text-bg-0 text-xs font-medium hover:bg-white transition-all shadow-sm"
          >
            <span>Command Center</span>
            <ArrowUpRightIcon size={13} />
          </Link>
        </div>
      </div>
    </header>
  );
}

