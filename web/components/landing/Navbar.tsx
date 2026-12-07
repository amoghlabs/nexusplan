"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ButtonLink, Marker } from "../kit";

const NAV_SECTIONS = [
  { id: "problem", label: "01 Problem" },
  { id: "solution", label: "02 Solution" },
  { id: "demo", label: "03 Demo" },
  { id: "build", label: "04 Build" },
  { id: "differentiation", label: "05 Compare" },
  { id: "impact", label: "06 Impact" },
] as const;

export function Navbar() {
  const [activeId, setActiveId] = useState<string>("problem");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || typeof IntersectionObserver === "undefined") return;

    const elements = NAV_SECTIONS.map((s) => document.getElementById(s.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-20% 0px -55% 0px", threshold: [0.1, 0.35] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full border-b-2 border-ink bg-paper">
      <div className="max-w-7xl mx-auto px-4 md:px-8 h-16 flex items-center justify-between gap-3">
        {/* Left: Logo */}
        <Link href="/" className="inline-flex items-center gap-1.5 group shrink-0">
          <span className="font-display text-[1.25rem] text-ink tracking-tight">Nexus</span>
          <span className="font-display text-[1.25rem] bg-violet text-paper px-2 py-0.5 border-2 border-ink shadow-[2px_2px_0_var(--ink)] -rotate-1 group-hover:rotate-0 transition-transform">
            Plan
          </span>
        </Link>

        {/* Center: Single-row Section Nav */}
        <nav aria-label="Landing sections" className="hidden lg:flex items-center gap-1">
          {NAV_SECTIONS.map((sec) => {
            const isActive = activeId === sec.id;
            return (
              <a
                key={sec.id}
                href={`#${sec.id}`}
                aria-current={isActive ? "true" : undefined}
                className={`px-2.5 py-1.5 min-h-[44px] inline-flex items-center border-2 rounded-sm font-mono font-bold text-[0.9375rem] whitespace-nowrap transition-colors ${
                  isActive
                    ? "border-ink bg-paper text-ink shadow-[2px_2px_0_var(--ink)]"
                    : "border-transparent text-ink hover:border-ink hover:bg-tint-butter"
                }`}
              >
                {isActive ? <Marker color="sun">{sec.label}</Marker> : sec.label}
              </a>
            );
          })}
        </nav>

        {/* Right: Single Primary Button + Mobile Menu Button */}
        <div className="flex items-center gap-2 shrink-0">
          <ButtonLink href="/app" variant="primary" size="sm" className="hidden sm:inline-flex">
            Open the command center
          </ButtonLink>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="lg:hidden pressable-btn bg-paper text-ink px-3 py-2 min-h-[44px] min-w-[44px] rounded-sm font-mono font-bold text-[0.875rem] inline-flex items-center justify-center"
          >
            {mobileOpen ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileOpen && (
        <nav
          id="mobile-nav-menu"
          aria-label="Mobile sections"
          className="lg:hidden border-t-2 border-ink bg-paper px-4 py-4 space-y-2 shadow-card"
        >
          <div className="grid grid-cols-2 gap-2">
            {NAV_SECTIONS.map((sec) => (
              <a
                key={sec.id}
                href={`#${sec.id}`}
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2.5 min-h-[44px] border-2 border-ink rounded-sm bg-paper hover:bg-tint-butter font-mono font-bold text-[0.875rem] text-ink flex items-center"
              >
                {sec.label}
              </a>
            ))}
          </div>
          <ButtonLink href="/app" variant="primary" size="md" className="w-full mt-2">
            Open the command center
          </ButtonLink>
        </nav>
      )}
    </header>
  );
}
